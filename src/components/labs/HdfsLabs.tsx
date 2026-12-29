import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDownToLine,
  ArrowUpFromLine,
  ChevronLeft,
  ChevronRight,
  HardDrive,
  PowerOff,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { SourceBadge } from '../SourceBadge';

const SNN_STEPS = [
  {
    title: '1. 正常运行阶段',
    detail: 'NameNode 内存维护最新元数据，所有增删改操作先顺序追加到本地 EditLog（避免随机改树），FsImage 保持旧快照。',
    nnState: 'FsImage(旧) + EditLog(不断膨胀)',
    snnState: '空闲等待检查点阈值（时间 1h / 日志大小）',
  },
  {
    title: '2. 触发 Checkpoint 请求',
    detail: '达到检查点周期或 EditLog 超过阈值，SNN 通知 NN 准备合并。',
    nnState: '滚动切换：旧 EditLog 冻结，新建 edits.new 接收新写入',
    snnState: '发起 HTTP GET 请求拉取文件',
  },
  {
    title: '3. 拉取 FsImage 与旧 EditLog',
    detail: 'SNN 把 NN 上旧的 FsImage 和已冻结的 EditLog 完整拷贝到 SNN 本地磁盘。',
    nnState: '继续用 edits.new 正常对外服务，不阻塞读写',
    snnState: '收到 FsImage + 旧 EditLog',
  },
  {
    title: '4. SNN 内存合并生成新快照',
    detail: 'SNN 把 FsImage 加载进内存，逐条回放 EditLog 中的操作，生成全新 FsImage.ckpt（消耗大量内存与 CPU，所以不能在 NN 本地做！）。',
    nnState: 'edits.new 持续记录新操作',
    snnState: '合并完成 → 产出 FsImage.ckpt',
  },
  {
    title: '5. 回传新镜像覆盖旧文件',
    detail: 'SNN 将 FsImage.ckpt 发回给 NN，NN 用它替换掉旧 FsImage，并把 edits.new 重命名为新的 EditLog。',
    nnState: 'FsImage 已刷新，EditLog 瘦身完成',
    snnState: '回到空闲状态，等待下一次 Checkpoint',
  },
];

const READ_STEPS = [
  '1. Client 调用 FileSystem.open() 请求读取文件。',
  '2. DistributedFileSystem 通过 RPC 询问 NameNode，获取文件前几个 Block 的 DataNode 位置列表。',
  '3. NameNode 按「网络拓扑距离」从小到大排序返回副本列表（同节点=0 → 同机架=2 → 同数据中心异机架=4 → 跨数据中心=6）。',
  '4. Client 创建 FSDataInputStream，就近直连距离最近的健康 DataNode 读取数据流。',
  '5. 读取同时做校验和检查（教材表述 MD5/SHA-1，现代默认 CRC32C）；若损坏则上报 NN 并自动切换读取下一健康副本。',
  '6. 当前块读完后关闭连接，继续读取下一块，全部读完调用 close() 关闭流。',
];

const WRITE_STEPS = [
  '1. Client 调用 FileSystem.create()，向 NameNode 发起创建文件 RPC 请求（检查权限与同名文件）。',
  '2. NameNode 在命名空间写入新文件元数据，并根据 3 副本策略返回目标 DataNode 列表（如 DN1 → DN2 → DN3）。',
  '3. Client 创建 FSDataOutputStream，将块按 64KB 切成数据包（Packet），先建立 DN1 → DN2 → DN3 的流水线（Pipeline）。',
  '4. 流水线复制：Client 只把 Packet 发给 DN1，DN1 边存本地边转发给 DN2，DN2 边存边转发给 DN3（大幅节省客户端出口带宽）。',
  '5. 反向确认队列：DN3 落盘成功给 DN2 回 ACK → DN2 回 DN1 → DN1 回 Client；若某节点宕机则重建健康 Pipeline。',
  '6. 所有块写完后关闭流并通知 NameNode 标记文件写入完成（FsImage/EditLog 持久化）。',
];

const FAULTS = [
  {
    key: 'nn',
    title: 'NameNode 故障',
    severity: '最严重（单点故障 SPOF）',
    icon: AlertTriangle,
    desc: '经典教材 HDFS 中 NameNode 是整个集群的大脑和单点故障。一旦宕机，客户端无法查找元数据，整个文件系统暂时不可用。',
    recovery: '将元数据同步写多份目录（含 NFS）并从 SNN 拷贝最近的 FsImage + EditLog 冷恢复；现代 Hadoop 2.x/3.x 通过 HA 双 NameNode（Active/Standby + JournalNode + ZooKeeper）秒级自动切换。',
  },
  {
    key: 'dn',
    title: 'DataNode 故障',
    severity: '常见 · 自动补齐副本',
    icon: Server,
    desc: 'DataNode 定期向 NameNode 发送心跳（Heartbeat，默认每 3 秒）。超时未收到心跳（默认 10 分钟）时，NN 判定该节点宕机。',
    recovery: 'NN 查找该宕机节点存储的所有数据块列表，立即指令其他健康 DataNode 跨节点复制，把副本数重新补齐到设定的复制因子（如 3）。',
  },
  {
    key: 'block',
    title: '数据块损坏（位翻转/磁盘坏道）',
    severity: '局部 · 校验和自动修复',
    icon: HardDrive,
    desc: '写入时为每个块生成校验和（教材口径 MD5 / SHA-1，工业默认 CRC32C）。客户端读取时重新校验若不匹配，说明该副本损坏。',
    recovery: '客户端向 NN 报告损坏块，改从另一健康副本 DataNode 读取；NN 标记该损坏副本无效，并从健康副本重新复制一份替换。',
  },
];

export const HdfsLabs: React.FC = () => {
  const [fileSize, setFileSize] = useState(320);
  const [blockSize, setBlockSize] = useState(128);
  const [rack2Down, setRack2Down] = useState(false);
  const [ioMode, setIoMode] = useState<'read' | 'write'>('write');
  const [ioStep, setIoStep] = useState(0);
  const [snnStep, setSnnStep] = useState(0);
  const [faultKey, setFaultKey] = useState('nn');

  const blockCount = Math.ceil(fileSize / blockSize);
  const blocks = Array.from({ length: blockCount }, (_, i) => {
    const start = i * blockSize;
    const size = Math.min(blockSize, fileSize - start);
    return { id: `B${i}`, size };
  });

  const activeFault = FAULTS.find((f) => f.key === faultKey) ?? FAULTS[0];
  const curSnn = SNN_STEPS[snnStep];
  const ioList = ioMode === 'read' ? READ_STEPS : WRITE_STEPS;

  return (
    <div className="space-y-6">
      {/* 实验 1：块切分 + 3 副本机架放置 + 整机架断电模拟 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              真·交互实验 1 · HDFS 块切分、3 副本机架感知 & 断电容错模拟
            </h4>
            <SourceBadge source="PPT S2 · 教材 Ch3 P8/P24" />
          </div>
          <button
            type="button"
            onClick={() => setRack2Down((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-semibold transition ${
              rack2Down
                ? 'border-rose-400 bg-rose-50 text-rose-800 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <PowerOff className="h-3.5 w-3.5" />
            {rack2Down ? 'Rack 2 已整架断电（点此恢复）' : '模拟 Rack 2 整机架断电'}
          </button>
        </div>

        <div className="grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2 dark:bg-slate-950/60">
          <label className="block">
            <div className="mb-1 flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
              <span>文件大小（共切 {blockCount} 块 × 3 副本 = {blockCount * 3} 份）</span>
              <span className="font-mono font-bold text-sky-700 dark:text-sky-300">{fileSize} MB</span>
            </div>
            <input
              type="range"
              min={64}
              max={640}
              step={16}
              value={fileSize}
              onChange={(e) => setFileSize(Number(e.target.value))}
              className="lab-slider w-full"
            />
          </label>
          <div className="flex flex-col justify-center">
            <div className="mb-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
              块大小（注意教材与工业默认区别）
            </div>
            <div className="flex flex-wrap gap-2">
              {([
                [64, '64 MB (教材第3版)'],
                [128, '128 MB (Hadoop 2/3)'],
                [256, '256 MB (超大集群)'],
              ] as const).map(([sz, lbl]) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setBlockSize(sz)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                    blockSize === sz
                      ? 'bg-sky-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {blocks.map((b) => (
            <div
              key={b.id}
              className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs dark:border-sky-800 dark:bg-sky-950/60"
            >
              <span className="font-mono font-bold text-sky-800 dark:text-sky-300">{b.id}</span>
              <span className="ml-1.5 text-slate-600 dark:text-slate-400">{b.size} MB</span>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
            <div className="mb-2 text-xs font-bold text-slate-800 dark:text-slate-200">
              机架 Rack 1（写入客户端所在机架 · 健康 ✓）
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2 dark:border-emerald-800 dark:bg-emerald-950/40">
                <div className="font-semibold text-emerald-800 dark:text-emerald-300">节点 A（本地）</div>
                <div className="mt-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                  副本 1：{blocks[0].id}
                </div>
              </div>
              <div
                className={`rounded-lg border p-2 ${
                  rack2Down
                    ? 'border-amber-400 bg-amber-50 dark:border-amber-700 dark:bg-amber-950/40'
                    : 'border-dashed border-slate-300 text-slate-400 dark:border-slate-700'
                }`}
              >
                <div className="font-semibold">节点 B（同机架）</div>
                <div className="mt-1 font-mono text-[11px]">
                  {rack2Down ? `NN 正在补副本 → ${blocks[0].id}` : '备用空间'}
                </div>
              </div>
            </div>
          </div>

          <div
            className={`rounded-xl border p-3.5 transition ${
              rack2Down
                ? 'border-rose-400 bg-rose-50/50 opacity-75 dark:border-rose-800 dark:bg-rose-950/30'
                : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/50'
            }`}
          >
            <div className="mb-2 text-xs font-bold text-slate-800 dark:text-slate-200">
              机架 Rack 2（跨机架容灾 {rack2Down ? '· ❌ 整架断电！' : '· 健康 ✓'}）
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg border border-indigo-300 bg-indigo-50 p-2 dark:border-indigo-800 dark:bg-indigo-950/40">
                <div className="font-semibold text-indigo-800 dark:text-indigo-300">节点 C（异机架）</div>
                <div className="mt-1 font-mono text-[11px] text-indigo-700 dark:text-indigo-400">
                  {rack2Down ? '心跳超时（离线）' : `副本 2：${blocks[0].id}`}
                </div>
              </div>
              <div className="rounded-lg border border-sky-300 bg-sky-50 p-2 dark:border-sky-800 dark:bg-sky-950/40">
                <div className="font-semibold text-sky-800 dark:text-sky-300">节点 D（同 C 架）</div>
                <div className="mt-1 font-mono text-[11px] text-sky-700 dark:text-sky-400">
                  {rack2Down ? '心跳超时（离线）' : `副本 3：${blocks[0].id}`}
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-2.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          {rack2Down ? (
            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
              容灾生效！即使 Rack 2 整架断电丢掉副本 2 和 3，Rack 1 节点 A 依然保留完整副本 1，数据零丢失，且 NameNode 会检测到心跳超时并自动在健康节点补齐副本！
            </span>
          ) : (
            <>
              双口径说明：<strong>Hadoop 官方策略</strong>为“第 1 份本地 → 第 2 份异机架 → 第 3 份与第 2 份同机架（第 4+ 份随机）”；部分教材印刷版写“第 3 份与第 1 份同机架”，本质都是<strong>跨 2 个机架兼顾容灾与写带宽</strong>。
            </>
          )}
        </p>
      </div>

      {/* 实验 2：补齐缺失考点 —— 6 步读流程（拓扑距离）& 6 步写入 Pipeline 复制策略 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              核心流程 2 · HDFS 数据读取策略 & 写入 Pipeline 复制（6 步）
            </h4>
            <SourceBadge source="PPT S2 · 教材 Ch3 P25-P33" />
          </div>
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs dark:bg-slate-800">
            <button
              type="button"
              onClick={() => {
                setIoMode('write');
                setIoStep(0);
              }}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition ${
                ioMode === 'write'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <ArrowUpFromLine className="h-3.5 w-3.5" />
              写入 Pipeline 复制
            </button>
            <button
              type="button"
              onClick={() => {
                setIoMode('read');
                setIoStep(0);
              }}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition ${
                ioMode === 'read'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <ArrowDownToLine className="h-3.5 w-3.5" />
              就近读取策略
            </button>
          </div>
        </div>

        {/* 直观图解条 */}
        <div className="mb-3 rounded-xl border border-sky-200/70 bg-sky-50/40 p-3 font-mono text-xs text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-200">
          {ioMode === 'write' ? (
            <div>
              Pipeline 写流水线：Client ──(64KB Packet)──▶ DN1 ──▶ DN2 ──▶ DN3
              <span className="ml-3 text-emerald-700 dark:text-emerald-400">◀── 反向 ACK 确认 ──</span>
            </div>
          ) : (
            <div>
              网络拓扑距离排序：同节点 (0) &lt; 同机架不同节点 (2) &lt; 同数据中心不同机架 (4) &lt; 跨数据中心 (6)
            </div>
          )}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {ioList.map((txt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setIoStep(idx)}
              className={`rounded-xl border p-3 text-left text-xs leading-relaxed transition ${
                ioStep === idx
                  ? 'border-sky-400 bg-sky-50 text-slate-900 dark:border-sky-600 dark:bg-sky-950/60 dark:text-white'
                  : 'border-slate-100 bg-slate-50/70 text-slate-600 hover:bg-white dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300'
              }`}
            >
              {txt}
            </button>
          ))}
        </div>
      </div>

      {/* 实验 3：SNN 检查点合并 & 三种故障 */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              SNN 检查点（Checkpoint）5 步合并
            </h4>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSnnStep((s) => Math.max(0, s - 1))}
                disabled={snnStep === 0}
                className="rounded-lg border border-slate-200 p-1 text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono text-xs font-semibold">
                {snnStep + 1} / {SNN_STEPS.length}
              </span>
              <button
                type="button"
                onClick={() => setSnnStep((s) => Math.min(SNN_STEPS.length - 1, s + 1))}
                disabled={snnStep === SNN_STEPS.length - 1}
                className="rounded-lg border border-slate-200 p-1 text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3 dark:border-sky-800 dark:bg-sky-950/40">
              <div className="text-xs font-bold text-sky-800 dark:text-sky-300">NameNode</div>
              <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{curSnn.nnState}</p>
            </div>
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-800 dark:bg-indigo-950/40">
              <div className="text-xs font-bold text-indigo-800 dark:text-indigo-300">SecondaryNameNode</div>
              <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{curSnn.snnState}</p>
            </div>
          </div>

          <div className="mt-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-950/60">
            <div className="text-xs font-bold text-slate-900 dark:text-white">{curSnn.title}</div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {curSnn.detail}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <h4 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
            HDFS 三种常见故障与恢复方法
          </h4>
          <div className="flex flex-wrap gap-2">
            {FAULTS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFaultKey(f.key)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  faultKey === f.key
                    ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-200'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300'
                }`}
              >
                {f.title}
              </button>
            ))}
          </div>
          <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                <activeFault.icon className="h-4 w-4 text-amber-500" />
                {activeFault.title}
              </span>
              <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                {activeFault.severity}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <strong>故障现象：</strong>
              {activeFault.desc}
            </p>
            <p className="mt-2 flex items-start gap-1.5 text-xs leading-relaxed text-emerald-800 dark:text-emerald-300">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                <strong>恢复方法：</strong>
                {activeFault.recovery}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
