import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  HardDrive,
  Layers,
  Network,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const Box: React.FC<{
  badge: string;
  title: string;
  tone?: 'sky' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'purple';
  children: React.ReactNode;
}> = ({ badge, title, tone = 'sky', children }) => {
  const styles = {
    sky: 'border-sky-200/90 bg-sky-50/45 dark:border-sky-900/60 dark:bg-sky-950/20',
    indigo: 'border-indigo-200/90 bg-indigo-50/45 dark:border-indigo-900/60 dark:bg-indigo-950/20',
    emerald: 'border-emerald-200/90 bg-emerald-50/45 dark:border-emerald-900/60 dark:bg-emerald-950/20',
    amber: 'border-amber-200/90 bg-amber-50/45 dark:border-amber-900/60 dark:bg-amber-950/20',
    rose: 'border-rose-200/90 bg-rose-50/40 dark:border-rose-900/60 dark:bg-rose-950/20',
    purple: 'border-purple-200/90 bg-purple-50/45 dark:border-purple-900/60 dark:bg-purple-950/20',
  }[tone];
  const pill = {
    sky: 'bg-sky-600',
    indigo: 'bg-indigo-600',
    emerald: 'bg-emerald-600',
    amber: 'bg-amber-600',
    rose: 'bg-rose-600',
    purple: 'bg-purple-600',
  }[tone];
  return (
    <div className={`no-print space-y-2.5 rounded-2xl border p-4 ${styles}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold text-white ${pill}`}>
          <Sparkles className="h-3 w-3" />
          {badge}
        </span>
        <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">{title}</span>
      </div>
      {children}
    </div>
  );
};

/* =========================== 第 1 章（Q1–Q5） =========================== */

export const Ch01Q1Diagram: React.FC = () => (
  <Box badge="Q1 图解" title="三次信息化浪潮 & 数据产生三阶段时间轴" tone="sky">
    <div className="grid gap-2 sm:grid-cols-3 text-[11px]">
      {[
        { yr: '1980 前后 · 第 1 次', tag: '个人计算机', goal: '信息处理', stage: '运营式系统', ex: '例：超市收银/银行记账' },
        { yr: '1995 前后 · 第 2 次', tag: '互联网', goal: '信息传输', stage: '用户原创内容 UGC', ex: '例：UP主传视频/发微博' },
        { yr: '2010 前后 · 第 3 次', tag: 'IoT/云/大数据', goal: '信息爆炸!', stage: '感知式系统', ex: '例：摄像头/VR头显 24h 自动上报' },
      ].map((it, idx) => (
        <div
          key={it.yr}
          className={`rounded-xl border p-2.5 ${
            idx === 2
              ? 'border-sky-400 bg-white shadow-xs dark:border-sky-700 dark:bg-slate-950/70'
              : 'border-white bg-white/85 dark:border-slate-800 dark:bg-slate-950/55'
          }`}
        >
          <div className="font-mono text-[10px] font-bold text-sky-600 dark:text-sky-400">{it.yr}</div>
          <div className="mt-0.5 font-bold text-slate-900 dark:text-white">{it.tag} → {it.goal}</div>
          <div className="mt-1 rounded bg-sky-100/80 px-1.5 py-0.5 text-[10px] font-semibold text-sky-800 dark:bg-sky-950 dark:text-sky-300">
            产生方式：{it.stage}
          </div>
          <div className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">{it.ex}</div>
        </div>
      ))}
    </div>
    <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-white/90 px-3 py-2 text-[11px] dark:bg-slate-950/60">
      <Cpu className="h-3.5 w-3.5 text-indigo-600" />
      <strong>三大技术支撑：</strong>
      <span className="rounded bg-indigo-100 px-2 py-0.5 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">① 存储设备容量增加</span>
      <span className="rounded bg-indigo-100 px-2 py-0.5 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">② CPU 处理能力提升</span>
      <span className="rounded bg-indigo-100 px-2 py-0.5 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">③ 网络带宽增加</span>
    </div>
  </Box>
);

export const Ch01Q2Diagram: React.FC = () => (
  <Box badge="Q2 图解" title="拿「B站 / 监控录像」一眼看懂大数据 4V 特征" tone="indigo">
    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 text-[11px]">
      {[
        { v: 'V1 · Volume', zh: '数据量大', ex: 'PB/EB/ZB 级：全站 1 天新增数百 TB 4K 原片' },
        { v: 'V2 · Variety', zh: '类型繁多', ex: '结构化账单 + 半结构化弹幕 JSON + 非结构化视频' },
        { v: 'V3 · Velocity', zh: '处理速度快', ex: '“1 秒定律”：划走视频 1 秒内换新推荐' },
        { v: 'V4 · Value', zh: '价值密度低!', ex: '3 小时直播里高能切片仅 20 秒，但总价值巨大' },
      ].map((it) => (
        <div key={it.v} className="rounded-xl border border-white bg-white/90 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="font-mono text-[11px] font-bold text-indigo-700 dark:text-indigo-300">{it.v}</div>
          <div className="mt-0.5 font-bold text-slate-900 dark:text-white">{it.zh}</div>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-600 dark:text-slate-400">{it.ex}</p>
        </div>
      ))}
    </div>
  </Box>
);

export const Ch01Q3Diagram: React.FC = () => (
  <Box badge="Q3 流程图" title="大数据应用四大层面技术（像开大餐馆 4 道工序）" tone="emerald">
    <div className="grid items-center gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] text-[11px]">
      {[
        { n: '① 采集与预处理', tool: 'Flume / Sqoop / Kafka', ex: '收菜洗菜：抓日志去重' },
        { n: '② 存储与管理', tool: 'HDFS / HBase / NoSQL', ex: '冷库分类：多副本存稳' },
        { n: '③ 分析/挖掘/可视化', tool: 'MR / Spark / Storm / BI', ex: '炒菜摆盘：算规律画大屏' },
        { n: '④ 安全与隐私保护', tool: '加密 / 脱敏 / 访问控制', ex: '卫生防盗：别漏答这层!' },
      ].map((s, i) => (
        <React.Fragment key={s.n}>
          <div
            className={`rounded-xl border p-2.5 ${
              i === 3
                ? 'border-amber-400 bg-amber-50/80 dark:border-amber-700 dark:bg-amber-950/40'
                : 'border-white bg-white/90 dark:border-slate-800 dark:bg-slate-950/60'
            }`}
          >
            <div className="font-bold text-slate-900 dark:text-white">{s.n}</div>
            <div className="mt-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">{s.tool}</div>
            <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">{s.ex}</div>
          </div>
          {i < 3 && <ArrowRight className="mx-auto h-3.5 w-3.5 rotate-90 text-emerald-500 md:rotate-0" />}
        </React.Fragment>
      ))}
    </div>
  </Box>
);

export const Ch01Q4Diagram: React.FC = () => (
  <Box badge="Q4 速记图" title="四大计算模式分工（用「视频平台」举 4 个例子）" tone="amber">
    <div className="grid gap-2 sm:grid-cols-2 text-[11px]">
      {[
        { name: '批处理计算', rep: 'MapReduce / Spark', mode: '静态历史 · 先存后算', ex: '例：凌晨结算昨天所有 UP 主的创作激励分成' },
        { name: '流计算', rep: 'Storm / Spark Streaming / Flink', mode: '无界实时 · 边来边算', ex: '例：1 分钟内转发暴涨立刻推热搜、违规直播秒掐' },
        { name: '图计算', rep: 'Pregel / GraphX', mode: '节点 + 边关系遍历', ex: '例：顺着关注/互粉关系网挖出刷量水军团伙' },
        { name: '查询分析计算', rep: 'Dremel / Hive / Impala', mode: '海量交互 SQL / OLAP', ex: '例：运营敲一句 SQL 秒查“科技区 4K 视频完播率”' },
      ].map((m) => (
        <div key={m.name} className="rounded-xl border border-white bg-white/90 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <span className="font-bold text-slate-900 dark:text-white">{m.name}</span>
            <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] text-amber-800 dark:bg-amber-950 dark:text-amber-300">{m.rep}</span>
          </div>
          <div className="mt-1 text-[10px] font-semibold text-sky-700 dark:text-sky-300">{m.mode}</div>
          <div className="mt-0.5 text-[10px] text-slate-600 dark:text-slate-400">{m.ex}</div>
        </div>
      ))}
    </div>
  </Box>
);

export const Ch01Q5Diagram: React.FC = () => (
  <Box badge="Q5 关系图" title="云计算（骨架）+ 物联网（感官）+ 大数据（大脑）" tone="purple">
    <div className="grid items-center gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr] text-center text-[11px]">
      <div className="rounded-xl border border-emerald-300 bg-white/90 p-3 dark:border-emerald-800 dark:bg-slate-950/60">
        <Network className="mx-auto h-5 w-5 text-emerald-600" />
        <div className="mt-1 font-bold text-emerald-800 dark:text-emerald-300">物联网（IoT · 感官）</div>
        <div className="mt-1 text-[10px] text-slate-600 dark:text-slate-400">感知→网络→处理→应用层</div>
        <div className="mt-1 text-[10px] text-slate-500">例：VR 头显/传感器持续产数据</div>
      </div>
      <div className="text-center text-[10px] font-semibold text-purple-700 dark:text-purple-300">
        <div>源源不断供数据 →</div>
        <div>← 提供算力与存储</div>
      </div>
      <div className="rounded-xl border border-sky-300 bg-white/90 p-3 dark:border-sky-800 dark:bg-slate-950/60">
        <Cloud className="mx-auto h-5 w-5 text-sky-600" />
        <div className="mt-1 font-bold text-sky-800 dark:text-sky-300">云计算（骨架仓库）</div>
        <div className="mt-1 text-[10px] text-slate-600 dark:text-slate-400">IaaS / PaaS / SaaS · 公/私/混合</div>
        <div className="mt-1 text-[10px] text-slate-500">例：晚会 500 万人在线秒级扩容</div>
      </div>
      <ArrowRight className="mx-auto h-4 w-4 rotate-90 text-purple-500 md:rotate-0" />
      <div className="rounded-xl border border-purple-300 bg-white/90 p-3 dark:border-purple-800 dark:bg-slate-950/60">
        <Database className="mx-auto h-5 w-5 text-purple-600" />
        <div className="mt-1 font-bold text-purple-800 dark:text-purple-300">大数据（大脑挖掘）</div>
        <div className="mt-1 text-[10px] text-slate-600 dark:text-slate-400">提纯 4V 信息资产</div>
        <div className="mt-1 text-[10px] text-slate-500">例：精准预测爆款与防外挂</div>
      </div>
    </div>
  </Box>
);

/* =========================== 第 3 章（Q1–Q8） =========================== */

export const Ch03Q1Diagram: React.FC = () => (
  <Box badge="Q1 图解" title="HDFS 擅长什么 vs 三大局限（拿「大视频 vs 碎小头像」秒懂）" tone="sky">
    <div className="grid gap-2 sm:grid-cols-2 text-[11px]">
      <div className="rounded-xl border border-emerald-300 bg-white/90 p-3 dark:border-emerald-800 dark:bg-slate-950/60">
        <div className="font-bold text-emerald-700 dark:text-emerald-300">✅ 最擅长（WORM 流式大文件）</div>
        <p className="mt-1 text-[10px] leading-relaxed text-slate-600 dark:text-slate-300">
          10GB 4K 视频原片、500TB MC 历史世界快照——<strong>一次写入、多次顺序读</strong>，廉价硬盘照样跑出超高吞吐！
        </p>
      </div>
      <div className="rounded-xl border border-rose-300 bg-white/90 p-3 dark:border-rose-800 dark:bg-slate-950/60">
        <div className="font-bold text-rose-700 dark:text-rose-300">❌ 三大局限性（必考！）</div>
        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[10px] text-slate-600 dark:text-slate-300">
          <li>不适合<strong>低延迟</strong>（毫秒级交互去用 HBase/Redis）</li>
          <li>无法高效存<strong>大量小文件</strong>（50 亿张头像撑爆 NN 内存）</li>
          <li>不支持<strong>多用户并发写与任意位置修改</strong>（仅能末尾追加）</li>
        </ul>
      </div>
    </div>
  </Box>
);

export const Ch03Q2Diagram: React.FC = () => (
  <Box badge="Q2 图解" title="一个 300MB 文件怎么切 Block（默认 128MB · 最后一块不浪费！）" tone="indigo">
    <div className="grid gap-2 sm:grid-cols-3 text-center font-mono text-[11px]">
      {[
        { name: 'Block 0', size: '128 MB（满）', host: '存在 DataNode 1/2/3' },
        { name: 'Block 1', size: '128 MB（满）', host: '存在 DataNode 2/4/5' },
        { name: 'Block 2（末块）', size: '仅占 44 MB！', host: '不浪费剩余 84MB 空间' },
      ].map((b, i) => (
        <div
          key={b.name}
          className={`rounded-xl border-2 p-2.5 ${
            i === 2
              ? 'border-emerald-400 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/35'
              : 'border-indigo-300 bg-white/90 dark:border-indigo-800 dark:bg-slate-950/60'
          }`}
        >
          <div className="font-bold text-slate-900 dark:text-white">{b.name}</div>
          <div className="mt-1 text-indigo-700 dark:text-indigo-300">{b.size}</div>
          <div className="mt-0.5 font-sans text-[10px] text-slate-500">{b.host}</div>
        </div>
      ))}
    </div>
    <p className="text-[11px] text-slate-600 dark:text-slate-400">
      💡 为什么块做 64MB/128MB 这么大？就像搬家装箱——箱子大才能<strong>最小化寻址开销</strong>（搬货时间远大于找箱子时间）！
    </p>
  </Box>
);

export const Ch03Q3Diagram: React.FC = () => (
  <Box badge="Q3 架构图" title="NameNode（总馆长）与 DataNode（平房仓管）分工图" tone="emerald">
    <div className="grid items-center gap-2 md:grid-cols-[1fr_auto_1.3fr] text-[11px]">
      <div className="rounded-xl border-2 border-sky-400 bg-white/90 p-3 dark:border-sky-700 dark:bg-slate-950/60">
        <div className="font-bold text-sky-800 dark:text-sky-300">NameNode（Master）</div>
        <div className="mt-1 space-y-0.5 text-[10px] text-slate-600 dark:text-slate-300">
          <div>• 内存存目录树 + 文件→块映射</div>
          <div>• 硬盘存 <code>FsImage</code> + <code>EditLog</code></div>
          <div className="font-semibold text-amber-700 dark:text-amber-300">• 块→DN 位置启动时动态重建!</div>
        </div>
      </div>
      <div className="text-center font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
        <div>← 心跳 (3s)</div>
        <div>← 块报告</div>
        <div>指令 →</div>
      </div>
      <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
        {['DN1', 'DN2', 'DN3'].map((d) => (
          <div key={d} className="rounded-xl border border-emerald-300 bg-white/90 p-2 dark:border-emerald-800 dark:bg-slate-950/60">
            <HardDrive className="mx-auto h-4 w-4 text-emerald-600" />
            <div className="mt-1 font-mono font-bold text-slate-900 dark:text-white">{d}</div>
            <div className="text-slate-500">存真数据块</div>
          </div>
        ))}
      </div>
    </div>
  </Box>
);

export const Ch03Q4Diagram: React.FC = () => (
  <Box badge="Q4 流程图" title="SecondaryNameNode Checkpoint 5 步合并（绝不是热备!）" tone="amber">
    <div className="grid items-center gap-1.5 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] text-center text-[10px]">
      {[
        '① 触发检查点\n(时间/大小阈值)',
        '② NN 滚动新建\nedits.new',
        '③ SNN 拉取\nFsImage+旧日志',
        '④ SNN 内存合并\nFsImage.ckpt',
        '⑤ 回传覆盖 NN\nedits.new 改名',
      ].map((t, i) => (
        <React.Fragment key={t}>
          <div className="whitespace-pre-line rounded-xl border border-amber-300 bg-white/90 px-2 py-2 font-medium text-slate-800 dark:border-amber-800 dark:bg-slate-950/60 dark:text-slate-200">
            {t}
          </div>
          {i < 4 && <ArrowRight className="mx-auto h-3 w-3 rotate-90 text-amber-500 md:rotate-0" />}
        </React.Fragment>
      ))}
    </div>
  </Box>
);

export const Ch03Q5Diagram: React.FC = () => (
  <Box badge="Q5 图解" title="每块复印 3 份放 3 台平房，直接带来 3 大好处" tone="emerald">
    <div className="grid gap-2 sm:grid-cols-3 text-[11px]">
      {[
        { t: '① 加快传输速度', d: '3 个观众同时看同部视频，分别去 DN1/DN2/DN3 并行拉取不排队。' },
        { t: '② 容易检查错误', d: '哪份受潮位翻转损坏，校验和 + 其余两份对照一眼抓出来。' },
        { t: '③ 保证数据可靠', d: '即使 1 台甚至 2 台硬盘报废，文件依然完好无损不丢档。' },
      ].map((it) => (
        <div key={it.t} className="rounded-xl border border-white bg-white/90 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="font-bold text-emerald-700 dark:text-emerald-300">{it.t}</div>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-600 dark:text-slate-300">{it.d}</p>
        </div>
      ))}
    </div>
  </Box>
);

export const Ch03Q6Diagram: React.FC = () => (
  <Box badge="Q6 机架图" title="复制因子 = 3 机架感知摆放：跨 2 栋楼放 3 份（容灾 + 省带宽）" tone="purple">
    <div className="grid gap-3 sm:grid-cols-2 text-[11px]">
      <div className="rounded-xl border-2 border-sky-300 bg-white/90 p-3 dark:border-sky-800 dark:bg-slate-950/60">
        <div className="mb-2 font-bold text-sky-800 dark:text-sky-300">机架 1（本地楼）</div>
        <div className="flex items-center justify-center rounded-lg bg-sky-600 py-2 font-mono font-bold text-white">
          副本 ① · 本地写入节点
        </div>
      </div>
      <div className="rounded-xl border-2 border-purple-300 bg-white/90 p-3 dark:border-purple-800 dark:bg-slate-950/60">
        <div className="mb-2 font-bold text-purple-800 dark:text-purple-300">机架 2（另一栋楼 · 仅跨机架 1 次!）</div>
        <div className="grid grid-cols-2 gap-2 font-mono font-bold text-white">
          <div className="rounded-lg bg-purple-600 py-2 text-center">副本 ②</div>
          <div className="rounded-lg bg-purple-500 py-2 text-center">副本 ③</div>
        </div>
      </div>
    </div>
    <p className="text-[11px] text-slate-600 dark:text-slate-400">
      💡 口诀：<strong>全放 1 栋楼怕断电，全放 3 栋楼太费路费，跨 2 栋楼放 3 份刚刚好！</strong>
    </p>
  </Box>
);

export const Ch03Q7Diagram: React.FC = () => {
  const [mode, setMode] = useState<'write' | 'read'>('write');
  return (
    <Box badge="Q7 交互图" title="切换看懂：64KB Pipeline 流水线写入 vs 拓扑距离就近读取" tone="indigo">
      <div className="inline-flex rounded-lg bg-white/85 p-0.5 text-[11px] ring-1 ring-indigo-200 dark:bg-slate-900 dark:ring-indigo-900">
        <button
          type="button"
          onClick={() => setMode('write')}
          className={`rounded-md px-2.5 py-1 font-semibold ${mode === 'write' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'}`}
        >
          写入复制（Pipeline）
        </button>
        <button
          type="button"
          onClick={() => setMode('read')}
          className={`rounded-md px-2.5 py-1 font-semibold ${mode === 'read' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-300'}`}
        >
          就近读取（拓扑距离）
        </button>
      </div>
      {mode === 'write' ? (
        <div className="space-y-1.5 rounded-xl bg-white/90 p-3 font-mono text-[10px] dark:bg-slate-950/60">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded bg-slate-800 px-2 py-1 text-white">Client</span>
            <span className="text-indigo-600">64KB Packet →</span>
            <span className="rounded bg-indigo-600 px-2 py-1 text-white">DN1</span>
            <span className="text-indigo-600">→</span>
            <span className="rounded bg-indigo-500 px-2 py-1 text-white">DN2</span>
            <span className="text-indigo-600">→</span>
            <span className="rounded bg-indigo-400 px-2 py-1 text-white">DN3</span>
          </div>
          <div className="text-emerald-700 dark:text-emerald-300">
            ← 反向 ACK 确认：DN3 → DN2 → DN1 → Client（客户端只需发 1 遍！）
          </div>
        </div>
      ) : (
        <div className="grid gap-1.5 sm:grid-cols-4 text-center font-mono text-[10px]">
          {[
            { d: '距离 = 0', w: '同一节点（首选）' },
            { d: '距离 = 2', w: '同机架另一节点' },
            { d: '距离 = 4', w: '同数据中心异机架' },
            { d: '距离 = 6', w: '跨数据中心' },
          ].map((x, i) => (
            <div key={x.d} className={`rounded-lg border p-2 ${i === 0 ? 'border-emerald-400 bg-emerald-50/80 dark:bg-emerald-950/40' : 'border-slate-200 bg-white/90 dark:border-slate-800 dark:bg-slate-950/60'}`}>
              <div className="font-bold text-sky-700 dark:text-sky-300">{x.d}</div>
              <div className="mt-0.5 font-sans text-slate-600 dark:text-slate-300">{x.w}</div>
            </div>
          ))}
        </div>
      )}
    </Box>
  );
};

export const Ch03Q8Diagram: React.FC = () => (
  <Box badge="Q8 故障卡" title="HDFS 三种常见错误 → 检测方式 → 自动自愈策略" tone="rose">
    <div className="grid gap-2 sm:grid-cols-3 text-[11px]">
      {[
        { icon: AlertTriangle, t: '① NameNode 故障', d: '多目录/NFS 同步备份 + SNN 冷恢复；Hadoop 2/3 用 HA 双 NN 秒切。' },
        { icon: RefreshCw, t: '② DataNode 宕机', d: '心跳超时判死 → NN 查出少于 3 份的块 → 自动指令其他 DN 补副本。' },
        { icon: ShieldCheck, t: '③ 数据块损坏', d: '读时校验和报错 → 立刻改读健康副本 → 上报 NN 重复制替换坏块。' },
      ].map((it) => {
        const Icon = it.icon;
        return (
          <div key={it.t} className="rounded-xl border border-white bg-white/90 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center gap-1.5 font-bold text-rose-700 dark:text-rose-300">
              <Icon className="h-3.5 w-3.5 shrink-0" />
              {it.t}
            </div>
            <p className="mt-1 text-[10px] leading-relaxed text-slate-600 dark:text-slate-300">{it.d}</p>
          </div>
        );
      })}
    </div>
  </Box>
);

export { CheckCircle2, Layers };
