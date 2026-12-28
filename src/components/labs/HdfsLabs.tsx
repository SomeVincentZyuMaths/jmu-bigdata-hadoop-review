import React, { useState } from 'react';
import { AlertTriangle, ChevronLeft, ChevronRight, HardDrive, Server, ShieldCheck } from 'lucide-react';

const SNN_STEPS = [
  {
    title: '1. 正常运行阶段',
    detail: 'NameNode 内存维护最新元数据，所有增删改操作先追加写入本地 EditLog，FsImage 保持旧快照。',
    nnState: 'FsImage(旧) + EditLog(不断变大)',
    snnState: '空闲等待触发阈值（时间 / 大小）',
  },
  {
    title: '2. 触发 Checkpoint 请求',
    detail: '当达到检查点周期（如 1 小时）或 EditLog 超过阈值，SNN 通知 NN 准备合并。',
    nnState: '滚动切换：旧 EditLog 冻结，新建 edits.new 接收新写入',
    snnState: '发起 HTTP GET 请求准备拉取文件',
  },
  {
    title: '3. 拉取 FsImage 与 EditLog',
    detail: 'SNN 把 NN 上旧的 FsImage 和已冻结的 EditLog 完整拷贝到 SNN 本地磁盘。',
    nnState: '继续用 edits.new 正常对外服务，不阻塞读写',
    snnState: '收到 FsImage + 旧 EditLog',
  },
  {
    title: '4. SNN 内存合并生成新快照',
    detail: 'SNN 把 FsImage 加载进内存，逐条回放 EditLog 中的操作，生成全新的 FsImage.ckpt。',
    nnState: 'edits.new 持续记录新操作',
    snnState: '合并完成 → 产出 FsImage.ckpt',
  },
  {
    title: '5. 回传新镜像覆盖旧文件',
    detail: 'SNN 将 FsImage.ckpt 发回给 NN，NN 用它替换掉旧的 FsImage。',
    nnState: 'FsImage 已更新，edits.new 改名为新的 EditLog',
    snnState: '回到空闲状态，等待下一次 Checkpoint',
  },
];

const FAULTS = [
  {
    key: 'nn',
    title: 'NameNode 故障',
    severity: '最严重（单点故障 SPOF）',
    icon: AlertTriangle,
    desc: '经典教材 HDFS 中 NameNode 是整个集群的“大脑”和单点故障。一旦宕机，客户端无法查找元数据，整个文件系统暂时不可用。',
    recovery: '从 SNN（或备份位置）拷贝最近的 FsImage + EditLog 恢复元数据；现代 Hadoop 2.x/3.x 通过 HA 双 NameNode（Active/Standby + JournalNode + ZooKeeper）秒级自动切换。',
  },
  {
    key: 'dn',
    title: 'DataNode 故障',
    severity: '常见 · 可自动恢复',
    icon: Server,
    desc: 'DataNode 定期向 NameNode 发送心跳（Heartbeat，默认每 3 秒）。若超过超时时间（如 10 分钟）未收到心跳，NN 判定该节点宕机。',
    recovery: 'NN 查找该宕机节点上存储的所有数据块列表，指令其他健康 DataNode 跨节点复制，把副本数重新补齐到设定的复制因子（如 3）。',
  },
  {
    key: 'block',
    title: '数据块损坏（位翻转/磁盘坏道）',
    severity: '局部 · 可自动修复',
    icon: HardDrive,
    desc: '数据写入和读取时会计算校验和（Checksum）。客户端读块时若发现校验和不匹配，说明该副本已损坏。',
    recovery: '客户端向 NN 报告损坏块，改从另一个健康副本 DataNode 读取；NN 随后将该损坏副本标记无效，并从健康副本重新复制一份替换。',
  },
];

export const HdfsLabs: React.FC = () => {
  const [fileSize, setFileSize] = useState(320); // MB
  const [blockSize, setBlockSize] = useState(128); // MB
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

  return (
    <div className="space-y-6">
      {/* 实验 1：块切分与 3 副本机架放置 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            交互实验 1 · HDFS 块切分与「复制因子 = 3」机架存放策略
          </h4>
          <span className="font-mono text-xs text-sky-600 dark:text-sky-400">
            共切出 {blockCount} 个块 × 3 副本 = {blockCount * 3} 份存储
          </span>
        </div>

        <div className="grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2 dark:bg-slate-950/60">
          <label className="block">
            <div className="mb-1 flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
              <span>文件大小</span>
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
              块大小（Block Size）
            </div>
            <div className="flex gap-2">
              {[64, 128, 256].map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setBlockSize(sz)}
                  className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold transition ${
                    blockSize === sz
                      ? 'bg-sky-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {sz} MB
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 切块结果 */}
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

        {/* 经典 3 副本机架示意（以 B0 为例） */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
            <div className="mb-2 text-xs font-bold text-slate-800 dark:text-slate-200">
              机架 Rack 1（写入客户端所在机架）
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2 dark:border-emerald-800 dark:bg-emerald-950/40">
                <div className="font-semibold text-emerald-800 dark:text-emerald-300">节点 A（本地）</div>
                <div className="mt-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                  副本 1：{blocks[0].id}
                </div>
              </div>
              <div className="rounded-lg border border-dashed border-slate-300 p-2 text-slate-400 dark:border-slate-700">
                <div>节点 B（同机架）</div>
                <div className="mt-1 text-[11px]">备用空间</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
            <div className="mb-2 text-xs font-bold text-slate-800 dark:text-slate-200">
              机架 Rack 2（跨机架容灾）
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg border border-indigo-300 bg-indigo-50 p-2 dark:border-indigo-800 dark:bg-indigo-950/40">
                <div className="font-semibold text-indigo-800 dark:text-indigo-300">节点 C（异机架）</div>
                <div className="mt-1 font-mono text-[11px] text-indigo-700 dark:text-indigo-400">
                  副本 2：{blocks[0].id}
                </div>
              </div>
              <div className="rounded-lg border border-sky-300 bg-sky-50 p-2 dark:border-sky-800 dark:bg-sky-950/40">
                <div className="font-semibold text-sky-800 dark:text-sky-300">节点 D（与 C 同机架）</div>
                <div className="mt-1 font-mono text-[11px] text-sky-700 dark:text-sky-400">
                  副本 3：{blocks[0].id}
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
          注：最后一小块（如 {blocks[blocks.length - 1].size} MB）不会白白占满 {blockSize} MB 实际磁盘空间！
          机架策略（Hadoop 默认）：<strong>第 1 份放本地节点 → 第 2 份放不同机架 → 第 3 份放与第 2 份同机架的另一节点</strong>（既防整架断电，又少跨机架带宽）。
        </p>
      </div>

      {/* 实验 2：SecondaryNameNode 检查点合并播放器 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            交互实验 2 · SecondaryNameNode 检查点（Checkpoint）合并演示
          </h4>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSnnStep((s) => Math.max(0, s - 1))}
              disabled={snnStep === 0}
              className="rounded-lg border border-slate-200 p-1 text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
              {snnStep + 1} / {SNN_STEPS.length}
            </span>
            <button
              type="button"
              onClick={() => setSnnStep((s) => Math.min(SNN_STEPS.length - 1, s + 1))}
              disabled={snnStep === SNN_STEPS.length - 1}
              className="rounded-lg border border-slate-200 p-1 text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3.5 dark:border-sky-800 dark:bg-sky-950/40">
            <div className="text-xs font-bold text-sky-800 dark:text-sky-300">NameNode (NN)</div>
            <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">{curSnn.nnState}</p>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 dark:border-indigo-800 dark:bg-indigo-950/40">
            <div className="text-xs font-bold text-indigo-800 dark:text-indigo-300">
              SecondaryNameNode (SNN)
            </div>
            <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">{curSnn.snnState}</p>
          </div>
        </div>

        <div className="mt-3 rounded-xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
          <div className="text-xs font-bold text-slate-900 dark:text-white">{curSnn.title}</div>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {curSnn.detail}
          </p>
        </div>
      </div>

      {/* 实验 3：三种故障与恢复情景切换 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <h4 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
          交互实验 3 · HDFS 三种常见故障与恢复方式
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
        <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
              <activeFault.icon className="h-4 w-4 text-amber-500" />
              {activeFault.title}
            </span>
            <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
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
  );
};
