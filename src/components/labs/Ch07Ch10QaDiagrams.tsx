import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Clock,
  Cpu,
  Database,
  HardDrive,
  Layers,
  Sparkles,
  Zap,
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

/* =========================== 第 7 章补齐（Q1, Q4, Q5） =========================== */

export const Ch07Q1Diagram: React.FC = () => (
  <Box badge="Q1 架构图" title="Hadoop 三大核心组件分工（一整座大数据工厂）" tone="sky">
    <div className="grid gap-2 sm:grid-cols-3 text-center text-[11px]">
      {[
        { icon: HardDrive, n: 'HDFS（仓库）', d: '可靠存 TB/PB 大文件，输入源 + 输出落盘' },
        { icon: Cpu, n: 'YARN（总调度）', d: '把各机 CPU/内存打包成 Container 分发任务' },
        { icon: Layers, n: 'MapReduce（流水线）', d: '运行在 YARN 上的并行批处理计算框架' },
      ].map((c) => {
        const Icon = c.icon;
        return (
          <div key={c.n} className="rounded-xl border border-white bg-white/90 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <Icon className="mx-auto h-5 w-5 text-sky-600" />
            <div className="mt-1 font-bold text-slate-900 dark:text-white">{c.n}</div>
            <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">{c.d}</div>
          </div>
        );
      })}
    </div>
  </Box>
);

export const Ch07Q4Diagram: React.FC = () => (
  <Box badge="Q4 对比图" title="移动 10KB 代码 vs 搬运 10TB 数据（高下立判！）" tone="emerald">
    <div className="grid gap-2 sm:grid-cols-2 text-[11px]">
      <div className="rounded-xl border border-rose-300 bg-white/90 p-3 dark:border-rose-800 dark:bg-slate-950/60">
        <div className="font-bold text-rose-700 dark:text-rose-300">❌ 数据向计算靠拢（传统 HPC）</div>
        <div className="mt-1 font-mono text-[10px] text-slate-600 dark:text-slate-300">
          [10TB 数据] ═══ 堵死交换机 ═══▶ [计算节点]
        </div>
        <p className="mt-1 text-[10px] text-slate-500">像把十万吨粮仓搬到厨师家里做饭，慢且贵！</p>
      </div>
      <div className="rounded-xl border border-emerald-300 bg-white/90 p-3 dark:border-emerald-800 dark:bg-slate-950/60">
        <div className="font-bold text-emerald-700 dark:text-emerald-300">✅ 计算向数据靠拢（MapReduce）</div>
        <div className="mt-1 font-mono text-[10px] text-slate-600 dark:text-slate-300">
          [10KB 代码] ── 几毫秒 ──▶ [存有数据的节点本地算!]
        </div>
        <p className="mt-1 text-[10px] text-slate-500">派厨师背锅去粮仓现场做饭，本地磁盘远快于网络！</p>
      </div>
    </div>
  </Box>
);

export const Ch07Q5Diagram: React.FC = () => {
  const [fixed, setFixed] = useState(false);
  return (
    <Box badge="Q5 反例交互" title="Combiner 均值陷阱：为什么不能直接求平均？怎么改就对了？" tone="amber">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span>数据：<code>Split1 = [2, 4]</code>，<code>Split2 = [6]</code>（真实均值 = <strong>(2+4+6)/3 = 4.0</strong>）</span>
        <button
          type="button"
          onClick={() => setFixed((v) => !v)}
          className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${fixed ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'}`}
        >
          {fixed ? '切回错误做法' : '看正确做法：传 (sum, count)'}
        </button>
      </div>
      {!fixed ? (
        <div className="rounded-xl border border-rose-300 bg-white/90 p-3 font-mono text-[10px] text-rose-800 dark:border-rose-800 dark:bg-slate-950/60 dark:text-rose-200">
          ❌ 错误 Combiner（直接求 avg，只满足交换律、不满足结合律！）：<br />
          Split1(2,4) → 3 &nbsp;&nbsp;|&nbsp;&nbsp; Split2(6) → 6 &nbsp;&nbsp;⇒&nbsp;&nbsp; Reduce: (3 + 6) / 2 = <strong>4.5 ≠ 4.0!</strong>
        </div>
      ) : (
        <div className="rounded-xl border border-emerald-300 bg-white/90 p-3 font-mono text-[10px] text-emerald-800 dark:border-emerald-800 dark:bg-slate-950/60 dark:text-emerald-200">
          ✅ 正确 Combiner（传二元组 (sum, count)，交换律 + 结合律都满足！）：<br />
          Split1(2,4) → (6, 2) &nbsp;|&nbsp; Split2(6) → (6, 1) &nbsp;⇒&nbsp; Reduce: (12, 3) → 12 / 3 = <strong>4.0!</strong>
        </div>
      )}
    </Box>
  );
};

/* =========================== 第 10 章（Q1–Q5） =========================== */

export const Ch10Q1Diagram: React.FC = () => (
  <Box badge="Q1 图解" title="把流数据想成「奔腾不息的江水」：5 大完整特点" tone="sky">
    <div className="grid gap-1.5 sm:grid-cols-5 text-center text-[10px]">
      {[
        { t: '① 持续无界', d: '7×24 涌入没有尽头' },
        { t: '② 多源乱序', d: '网络抖动可能颠倒缺失' },
        { t: '③ 价值速衰', d: '几秒过后就失效贬值' },
        { t: '④ 重整体', d: '看窗口趋势不盯单滴水' },
        { t: '⑤ 轻存储', d: '内存流过即丢或只存汇总' },
      ].map((x) => (
        <div key={x.t} className="rounded-xl border border-white bg-white/90 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="font-bold text-sky-700 dark:text-sky-300">{x.t}</div>
          <div className="mt-1 text-slate-600 dark:text-slate-400">{x.d}</div>
        </div>
      ))}
    </div>
  </Box>
);

export const Ch10Q2Diagram: React.FC = () => (
  <Box badge="Q2 对比图" title="月底算总账（批处理） vs 门口安检机（流计算）" tone="indigo">
    <div className="grid gap-2 sm:grid-cols-2 text-[11px]">
      <div className="rounded-xl border border-slate-300 bg-white/90 p-3 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
          <Clock className="h-3.5 w-3.5" /> 批处理（MapReduce / Spark）
        </div>
        <p className="mt-1 text-[10px] leading-relaxed text-slate-600 dark:text-slate-300">
          静态有界数据集 → <strong>先落盘再计算</strong> → 高吞吐、高延迟（分~小时）→ 例：年度账单、月报。
        </p>
      </div>
      <div className="rounded-xl border border-emerald-300 bg-white/90 p-3 dark:border-emerald-800 dark:bg-slate-950/60">
        <div className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
          <Activity className="h-3.5 w-3.5" /> 流计算（Storm / Spark Streaming）
        </div>
        <p className="mt-1 text-[10px] leading-relaxed text-slate-600 dark:text-slate-300">
          动态无界数据流 → <strong>内存边来边算</strong> → 低延迟（毫秒~秒）→ 例：信用卡防盗刷、瞬移外挂封禁。
        </p>
      </div>
    </div>
  </Box>
);

export const Ch10Q3Diagram: React.FC = () => (
  <Box badge="Q3 场景图" title="拿「信用卡盗刷 / 瞬移外挂」秒懂 MapReduce 为啥不行" tone="rose">
    <div className="space-y-1.5 rounded-xl bg-white/90 p-3 text-[11px] dark:bg-slate-950/60">
      <div className="font-mono text-[10px] text-rose-700 dark:text-rose-300">
        12:00:00 盗刷发生 → 攒日志落盘 HDFS → 等调度启动 JVM → 跑半小时 Map/Shuffle/Reduce → 12:35 报警（钱早转空了!）
      </div>
      <div className="grid gap-1.5 sm:grid-cols-3 text-[10px] text-slate-600 dark:text-slate-300">
        <span className="rounded bg-rose-50 px-2 py-1 dark:bg-rose-950/40">① 先存 HDFS 延迟太高</span>
        <span className="rounded bg-rose-50 px-2 py-1 dark:bg-rose-950/40">② 面向静态有界、算完即退出不常驻</span>
        <span className="rounded bg-rose-50 px-2 py-1 dark:bg-rose-950/40">③ 调度与磁盘 Shuffle 开销极大</span>
      </div>
    </div>
  </Box>
);

export const Ch10Q4Diagram: React.FC = () => (
  <Box badge="Q4 流程图" title="流计算一般处理流程（教材 3 阶段 + 工程 Kafka 缓冲）" tone="emerald">
    <div className="grid items-center gap-1.5 md:grid-cols-[1fr_auto_0.9fr_auto_1fr_auto_1fr] text-center text-[10px]">
      {[
        { t: '① 数据实时采集', sub: 'Flume / 日志埋点', cls: 'border-sky-300 bg-white dark:bg-slate-950/60' },
        { t: '缓冲削峰（工程）', sub: 'Kafka 消息队列', cls: 'border-dashed border-amber-400 bg-amber-50/70 dark:bg-amber-950/35' },
        { t: '② 数据实时计算', sub: 'Storm / Spark Streaming', cls: 'border-emerald-300 bg-white dark:bg-slate-950/60' },
        { t: '③ 实时查询服务', sub: 'Redis / 大屏 / 风控拦截', cls: 'border-purple-300 bg-white dark:bg-slate-950/60' },
      ].map((s, i) => (
        <React.Fragment key={s.t}>
          <div className={`rounded-xl border-2 px-2 py-2.5 ${s.cls}`}>
            <div className="font-bold text-slate-900 dark:text-white">{s.t}</div>
            <div className="mt-0.5 font-mono text-[9px] text-slate-500 dark:text-slate-400">{s.sub}</div>
          </div>
          {i < 3 && <ArrowRight className="mx-auto h-3.5 w-3.5 rotate-90 text-emerald-500 md:rotate-0" />}
        </React.Fragment>
      ))}
    </div>
  </Box>
);

export const Ch10Q5Diagram: React.FC = () => (
  <Box badge="Q5 对比图" title="两大框架：Storm（逐条纯流） vs Spark Streaming（微批 + 滑动窗口）" tone="purple">
    <div className="grid gap-2 md:grid-cols-2 text-[11px]">
      <div className="rounded-xl border-2 border-amber-300 bg-white/90 p-3 dark:border-amber-800 dark:bg-slate-950/60">
        <div className="flex items-center justify-between gap-2 font-bold text-amber-800 dark:text-amber-300">
          <span className="inline-flex items-center gap-1"><Zap className="h-3.5 w-3.5" /> Apache Storm（纯流）</span>
          <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] dark:bg-amber-950">毫秒级</span>
        </div>
        <div className="mt-1.5 font-mono text-[10px] text-slate-700 dark:text-slate-300">
          Tuple → [Spout] → [Bolt] → [Bolt]（常驻 Topology）
        </div>
        <div className="mt-1 text-[10px] text-slate-500">架构：Nimbus（主）+ Supervisor（从）+ ZooKeeper</div>
      </div>

      <div className="rounded-xl border-2 border-sky-300 bg-white/90 p-3 dark:border-sky-800 dark:bg-slate-950/60">
        <div className="flex items-center justify-between gap-2 font-bold text-sky-800 dark:text-sky-300">
          <span className="inline-flex items-center gap-1"><Database className="h-3.5 w-3.5" /> Spark Streaming（微批）</span>
          <span className="rounded bg-sky-100 px-1.5 py-0.5 font-mono text-[10px] dark:bg-sky-950">百ms~秒级</span>
        </div>
        <div className="mt-1.5 font-mono text-[10px] text-slate-700 dark:text-slate-300">
          DStream = [RDD t1] [RDD t2] [RDD t3] …（切微批 + 滑动窗口）
        </div>
        <div className="mt-1 text-[10px] text-slate-500">吞吐超高，无缝融合 Spark SQL / MLlib / GraphX</div>
      </div>
    </div>
  </Box>
);
