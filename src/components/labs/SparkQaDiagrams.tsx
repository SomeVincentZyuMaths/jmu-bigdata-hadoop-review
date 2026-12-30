import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Cpu,
  Flame,
  HardDrive,
  Layers,
  RotateCcw,
  Scissors,
  Sparkles,
  Zap,
} from 'lucide-react';

/* =========================================================================
 * Q1 讲解图：Hadoop MapReduce vs Spark 三轮迭代对比（磁盘 I/O vs 内存 RDD + JVM 复用）
 * ========================================================================= */
export const SparkQ1CompareDiagram: React.FC = () => (
  <div className="no-print space-y-2.5 rounded-2xl border border-sky-200/90 bg-sky-50/45 p-4 dark:border-sky-900/60 dark:bg-sky-950/20">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1 rounded-md bg-sky-600 px-2 py-0.5 text-[10px] font-bold text-white">
          <Zap className="h-3 w-3" />
          Q1 图解
        </span>
        <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
          同样跑 3 轮迭代：为什么 Spark 比 Hadoop MapReduce 快 10～100 倍？
        </span>
      </div>
    </div>

    <div className="space-y-2 text-[11px]">
      {/* Hadoop MR 行 */}
      <div className="rounded-xl border border-rose-200/80 bg-white/90 p-3 dark:border-rose-900/50 dark:bg-slate-950/60">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 font-bold text-rose-700 dark:text-rose-300">
            <HardDrive className="h-3.5 w-3.5" />
            Hadoop MapReduce（每轮落盘 HDFS + 每 Task 重启独立 JVM）
          </span>
          <span className="rounded bg-rose-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
            写盘读盘 6 次 · 启动慢
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1 font-mono text-[10px]">
          <span className="rounded bg-slate-200 px-1.5 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-300">HDFS</span>
          <ArrowRight className="h-3 w-3 text-rose-400" />
          <span className="rounded bg-rose-100 px-1.5 py-1 text-rose-800 dark:bg-rose-950 dark:text-rose-200">JVM1: 迭代1</span>
          <ArrowRight className="h-3 w-3 text-rose-400" />
          <span className="rounded bg-rose-200 px-1.5 py-1 font-bold text-rose-900 dark:bg-rose-900/70 dark:text-rose-100">写 HDFS</span>
          <ArrowRight className="h-3 w-3 text-rose-400" />
          <span className="rounded bg-rose-100 px-1.5 py-1 text-rose-800 dark:bg-rose-950 dark:text-rose-200">JVM2: 迭代2</span>
          <ArrowRight className="h-3 w-3 text-rose-400" />
          <span className="rounded bg-rose-200 px-1.5 py-1 font-bold text-rose-900 dark:bg-rose-900/70 dark:text-rose-100">写 HDFS</span>
          <ArrowRight className="h-3 w-3 text-rose-400" />
          <span className="rounded bg-rose-100 px-1.5 py-1 text-rose-800 dark:bg-rose-950 dark:text-rose-200">JVM3: 迭代3</span>
          <ArrowRight className="h-3 w-3 text-rose-400" />
          <span className="rounded bg-slate-200 px-1.5 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-300">写 HDFS</span>
        </div>
      </div>

      {/* Spark 行 */}
      <div className="rounded-xl border border-emerald-200/80 bg-white/90 p-3 dark:border-emerald-900/50 dark:bg-slate-950/60">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-300">
            <Cpu className="h-3.5 w-3.5" />
            Spark（内存 RDD + DAG 流水线 + Executor 多线程复用同一个 JVM）
          </span>
          <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            仅读 1 次写 1 次 · 内存飞奔
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1 font-mono text-[10px]">
          <span className="rounded bg-slate-200 px-1.5 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-300">HDFS</span>
          <ArrowRight className="h-3 w-3 text-emerald-500" />
          <span className="inline-flex flex-wrap items-center gap-1 rounded-lg border-2 border-emerald-400 bg-emerald-50 px-2 py-1 dark:bg-emerald-950/50">
            <span className="font-bold text-emerald-800 dark:text-emerald-200">同一常驻 Executor (JVM) · 内存 RDD</span>
            <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-white">迭代1</span>
            <ArrowRight className="h-3 w-3 text-emerald-600" />
            <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-white">迭代2</span>
            <ArrowRight className="h-3 w-3 text-emerald-600" />
            <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-white">迭代3</span>
          </span>
          <ArrowRight className="h-3 w-3 text-emerald-500" />
          <span className="rounded bg-slate-200 px-1.5 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-300">结果输出</span>
        </div>
      </div>
    </div>
  </div>
);

/* =========================================================================
 * Q2 讲解图：Spark 五大生态系统分层架构图
 * ========================================================================= */
export const SparkQ2EcosystemDiagram: React.FC = () => (
  <div className="no-print space-y-2 rounded-2xl border border-indigo-200/90 bg-indigo-50/45 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/20">
    <div className="flex items-center gap-2">
      <span className="inline-flex items-center gap-1 rounded-md bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white">
        <Layers className="h-3 w-3" />
        Q2 架构图
      </span>
      <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
        Spark 生态系统（BDAS）三层积木图：1 个通用底座 + 4 大专业插件
      </span>
    </div>

    <div className="space-y-2 text-center text-[11px]">
      {/* 顶层 4 插件 */}
      <div className="grid gap-2 sm:grid-cols-4">
        {[
          { name: 'Spark SQL', role: '查结构化表 / Hive', cls: 'border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-200' },
          { name: 'Spark Streaming', role: '微批流计算 (DStream)', cls: 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200' },
          { name: 'MLlib', role: '机器学习 / 推荐算法', cls: 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200' },
          { name: 'GraphX', role: '图计算 / PageRank', cls: 'border-purple-300 bg-purple-50 text-purple-900 dark:border-purple-800 dark:bg-purple-950/50 dark:text-purple-200' },
        ].map((c) => (
          <div key={c.name} className={`rounded-xl border-2 px-2 py-2.5 ${c.cls}`}>
            <div className="font-mono text-xs font-bold">{c.name}</div>
            <div className="mt-0.5 text-[10px] opacity-85">{c.role}</div>
          </div>
        ))}
      </div>

      {/* 中层底座 */}
      <div className="rounded-xl border-2 border-indigo-400 bg-indigo-600 px-4 py-2.5 text-white shadow-xs">
        <div className="font-mono text-xs font-bold">Spark Core（核心底座）</div>
        <div className="mt-0.5 text-[10px] text-indigo-100">
          RDD 内存抽象 · DAG 任务调度 · 内存管理 · Lineage 血缘容错 · 底层 API
        </div>
      </div>

      {/* 底层调度与存储 */}
      <div className="grid gap-2 sm:grid-cols-2 text-[10px]">
        <div className="rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
          <strong>集群资源调度：</strong>Standalone / Hadoop YARN / Mesos / K8s
        </div>
        <div className="rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
          <strong>底层数据源兼容：</strong>HDFS / HBase / Hive / Kafka / S3
        </div>
      </div>
    </div>
  </div>
);

/* =========================================================================
 * Q3 讲解图：RDD 分区分布 + 血缘 Lineage 容错重算（可点击模拟丢分区！）
 * ========================================================================= */
export const SparkQ3RddDagDiagram: React.FC = () => {
  const [lost, setLost] = useState(false);

  return (
    <div className="no-print space-y-2.5 rounded-2xl border border-emerald-200/90 bg-emerald-50/45 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <Sparkles className="h-3 w-3" />
            Q3 交互图解
          </span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
            RDD 分区 + 血缘（Lineage）容错：丢 1 块只重算 1 块，不用存 3 副本！
          </span>
        </div>

        <button
          type="button"
          onClick={() => setLost((v) => !v)}
          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
            lost
              ? 'bg-slate-700 text-white hover:bg-slate-800'
              : 'border border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200'
          }`}
        >
          {lost ? <RotateCcw className="h-3 w-3" /> : <Flame className="h-3 w-3" />}
          {lost ? '恢复分区' : '模拟 Node 2 分区丢失'}
        </button>
      </div>

      {/* DAG 横向血缘图 */}
      <div className="overflow-x-auto rounded-xl border border-white bg-white/95 p-3 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="grid min-w-[460px] grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 text-center font-mono text-[10px]">
          {[
            { name: 'RDD 0 (textFile)', tag: '父', parts: ['P0', 'P1', 'P2'] },
            { name: 'RDD 1 (filter)', tag: '中', parts: ['P0', 'P1', 'P2'] },
            { name: 'RDD 2 (map)', tag: '子', parts: ['P0', 'P1', 'P2'] },
          ].map((rdd, colIdx) => (
            <React.Fragment key={rdd.name}>
              <div className="space-y-1.5">
                <div className="font-sans text-[11px] font-bold text-slate-700 dark:text-slate-200">
                  {rdd.name}
                </div>
                {rdd.parts.map((p, rowIdx) => {
                  const isFault = lost && colIdx === 2 && rowIdx === 1;
                  const isRecompute = lost && rowIdx === 1 && colIdx < 2;
                  return (
                    <div
                      key={p}
                      className={`rounded-lg border-2 py-1.5 font-bold transition-all ${
                        isFault
                          ? 'border-rose-500 bg-rose-100 text-rose-800 ring-2 ring-rose-300 dark:bg-rose-950 dark:text-rose-200'
                          : isRecompute
                            ? 'border-amber-500 bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-200'
                            : 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-200'
                      }`}
                    >
                      {isFault ? `${p} 丢失→重算!` : isRecompute ? `${p} (血缘源)` : `${p} (Node ${rowIdx + 1})`}
                    </div>
                  );
                })}
              </div>
              {colIdx < 2 && (
                <div className="flex flex-col items-center gap-3 pt-4 text-slate-400">
                  <ArrowRight className="h-3.5 w-3.5" />
                  <ArrowRight className={`h-3.5 w-3.5 ${lost ? 'text-amber-500' : ''}`} />
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <p className="text-[11px] text-slate-600 dark:text-slate-400">
        {lost
          ? '⚡ 仅沿着黄色“血缘 Lineage”重新计算 P1 这一条链（Node 1 与 Node 3 的 P0/P2 丝毫不受影响），无需像 HDFS 那样浪费 3 倍空间！'
          : '💡 这张“顶点 = RDD、有向边 = 转换算子、且绝不绕回成环”的拓扑图，就是 DAG（有向无环图）。'}
      </p>
    </div>
  );
};

/* =========================================================================
 * Q4 讲解图：Transformation（惰性写菜谱） vs Action（喊开火触发）
 * ========================================================================= */
export const SparkQ4TransActionDiagram: React.FC = () => (
  <div className="no-print space-y-2 rounded-2xl border border-amber-200/90 bg-amber-50/45 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
    <div className="flex items-center gap-2">
      <span className="inline-flex items-center gap-1 rounded-md bg-amber-600 px-2 py-0.5 text-[10px] font-bold text-white">
        <Sparkles className="h-3 w-3" />
        Q4 对比图
      </span>
      <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
        Transformation（只写菜谱不开火） vs Action（喊“上菜”立刻点火执行！）
      </span>
    </div>

    <div className="grid gap-2.5 md:grid-cols-[1.5fr_auto_1fr] items-center text-[11px]">
      <div className="rounded-xl border-2 border-dashed border-sky-400 bg-white/90 p-3 dark:border-sky-700 dark:bg-slate-950/60">
        <div className="mb-1.5 font-bold text-sky-800 dark:text-sky-300">
          Transformation 转换操作（惰性 · 返回新 RDD）
        </div>
        <div className="flex flex-wrap items-center gap-1 font-mono text-[10px]">
          <span className="rounded bg-sky-100 px-1.5 py-1 text-sky-900 dark:bg-sky-950 dark:text-sky-200">textFile()</span>
          <ArrowRight className="h-3 w-3 text-sky-400" />
          <span className="rounded bg-sky-100 px-1.5 py-1 text-sky-900 dark:bg-sky-950 dark:text-sky-200">filter()</span>
          <ArrowRight className="h-3 w-3 text-sky-400" />
          <span className="rounded bg-sky-100 px-1.5 py-1 text-sky-900 dark:bg-sky-950 dark:text-sky-200">map()</span>
        </div>
        <div className="mt-1.5 text-[10px] text-slate-500">
          ⏸ 此时 CPU 占用 0%！只在内存里记依赖关系（构建 DAG）
        </div>
      </div>

      <ArrowRight className="mx-auto h-5 w-5 rotate-90 text-amber-500 md:rotate-0" />

      <div className="rounded-xl border-2 border-emerald-500 bg-emerald-50/90 p-3 shadow-xs dark:bg-emerald-950/40">
        <div className="mb-1.5 font-bold text-emerald-800 dark:text-emerald-300">
          Action 行动操作（点火开关 · 触发 Job）
        </div>
        <div className="flex flex-wrap gap-1 font-mono text-[10px]">
          <span className="rounded bg-emerald-600 px-1.5 py-1 font-bold text-white">count()</span>
          <span className="rounded bg-emerald-600 px-1.5 py-1 font-bold text-white">collect()</span>
          <span className="rounded bg-emerald-600 px-1.5 py-1 font-bold text-white">saveAsTextFile()</span>
        </div>
        <div className="mt-1.5 text-[10px] text-emerald-800 dark:text-emerald-300">
          🚀 立刻返回结果给 Driver 或写回 HDFS！
        </div>
      </div>
    </div>
  </div>
);

/* =========================================================================
 * Q5 讲解图：常用转换 vs 行动 API 速查矩阵 + 点击看 22 个 API 的输入/输出真实例子
 * ========================================================================= */

type ApiGroup = 'narrow' | 'wide' | 'action';

interface SparkApiDoc {
  name: string;
  group: ApiGroup;
  label: string;
  meaning: string;
  analogy: string;
  input: string;
  code: string;
  output: string;
  returns: string;
}

const SPARK_API_DOCS: SparkApiDoc[] = [
  // 窄依赖转换（7 个）
  {
    name: 'map()',
    group: 'narrow',
    label: '转换 · 窄依赖',
    meaning: '一对一加工：把 RDD 里的每个元素单独拿出来变一次形，元素总数不变。',
    analogy: '就像 JS/Python 里的 list.map()，或给班里每个人成绩都加 5 分。',
    input: '[1, 2, 3]',
    code: 'rdd.map(x => x * 10)',
    output: '[10, 20, 30]（新 RDD）',
    returns: '新 RDD（惰性不执行）',
  },
  {
    name: 'flatMap()',
    group: 'narrow',
    label: '转换 · 窄依赖',
    meaning: '一对多拆开再拍扁：先把每个元素映射成一组元素，再把嵌套数组压平。',
    analogy: 'WordCount 拆词神器！对比 map 会返回 [["hi","ok"]]，flatMap 直接拍扁！',
    input: '["hi spark", "go ok"]',
    code: 'rdd.flatMap(s => s.split(" "))',
    output: '["hi", "spark", "go", "ok"]',
    returns: '新 RDD（惰性不执行）',
  },
  {
    name: 'filter()',
    group: 'narrow',
    label: '转换 · 窄依赖',
    meaning: '按条件筛人：只保留返回 true 的元素，不满足的直接丢掉。',
    analogy: '等价于 SQL 里的 WHERE，或 Python 里的 filter()。',
    input: '[55, 82, 49, 91]',
    code: 'rdd.filter(score => score >= 60)',
    output: '[82, 91]（新 RDD）',
    returns: '新 RDD（惰性不执行）',
  },
  {
    name: 'union()',
    group: 'narrow',
    label: '转换 · 窄依赖',
    meaning: '直接拼起来（不去重）：把两个同类型 RDD 的分区首尾连成一个大 RDD。',
    analogy: '等价于 SQL 的 UNION ALL（注意它不去重，所以不用 Shuffle！）。',
    input: '[1, 2] 和 [2, 3]',
    code: 'rdd1.union(rdd2)',
    output: '[1, 2, 2, 3]',
    returns: '新 RDD（惰性不执行）',
  },
  {
    name: 'sample()',
    group: 'narrow',
    label: '转换 · 窄依赖',
    meaning: '随机抽样：从海量数据里按比例（如 10%）抽一小份出来做探索或测试。',
    analogy: '就像质检员从每个箱子里各抽 10% 检查，不用跨机器搬数据。',
    input: '[1..1000]（1000 条）',
    code: 'rdd.sample(false, 0.1)',
    output: '约 100 条随机元素',
    returns: '新 RDD（惰性不执行）',
  },
  {
    name: 'mapValues()',
    group: 'narrow',
    label: '转换 · 窄依赖',
    meaning: '只改 Value 不动 Key：专门给 (K, V) 键值对用，Key 原封不动保留原有分区！',
    analogy: '因为 Key 没变，不用重新 Shuffle，所以是窄依赖！',
    input: '[("cat", 2), ("dog", 5)]',
    code: 'rdd.mapValues(v => v * 10)',
    output: '[("cat", 20), ("dog", 50)]',
    returns: '新 PairRDD（惰性不执行）',
  },
  {
    name: 'coalesce()',
    group: 'narrow',
    label: '转换 · 窄依赖',
    meaning: '合并减少分区数（默认不 Shuffle）：适合 filter 过滤掉大半数据后缩减空分区。',
    analogy: '4 个半空的抽屉直接合进 2 个抽屉，不用打乱全部重洗（对比 repartition）。',
    input: '4 个分区（大多半空）',
    code: 'rdd.coalesce(2)',
    output: '2 个分区（无 Shuffle!）',
    returns: '新 RDD（惰性不执行）',
  },

  // 宽依赖转换（7 个）
  {
    name: 'groupByKey()',
    group: 'wide',
    label: '转换 · 宽依赖 (Shuffle)',
    meaning: '按 Key 全量分组：把相同的 Key 凑到一起，Value 打包成集合列表。',
    analogy: '等价于 Shuffle 完不做局部合并——网络开销很大，统计求和时优先用 reduceByKey！',
    input: '[("a",1), ("b",1), ("a",2)]',
    code: 'rdd.groupByKey()',
    output: '[("a",[1,2]), ("b",[1])]',
    returns: '新 PairRDD（触发 Shuffle 边界）',
  },
  {
    name: 'reduceByKey()',
    group: 'wide',
    label: '转换 · 宽依赖 (Shuffle)',
    meaning: '按键预合并再归约：先在各节点本地合并同 Key（类似 Combiner），再 Shuffle 汇总。',
    analogy: '双胞胎必考：带 ByKey 返回新 RDD，是 Transformation！比 groupByKey 省网络！',
    input: '[("a",1), ("b",1), ("a",2)]',
    code: 'rdd.reduceByKey((x, y) => x + y)',
    output: '[("a", 3), ("b", 1)]',
    returns: '新 PairRDD（触发 Shuffle 边界）',
  },
  {
    name: 'sortByKey()',
    group: 'wide',
    label: '转换 · 宽依赖 (Shuffle)',
    meaning: '按键全局排序：把键值对 RDD 按 Key 升序（默认）或降序排列。',
    analogy: '等价于 SQL 的 ORDER BY key，需跨分区抽样边界后重分区（触发 Shuffle）。',
    input: '[("c",1), ("a",2), ("b",3)]',
    code: 'rdd.sortByKey(true)',
    output: '[("a",2), ("b",3), ("c",1)]',
    returns: '新 PairRDD（触发 Shuffle 边界）',
  },
  {
    name: 'distinct()',
    group: 'wide',
    label: '转换 · 宽依赖 (Shuffle)',
    meaning: '全局去重：去掉 RDD 中所有重复元素（底层其实就是 map + reduceByKey 触发 Shuffle）。',
    analogy: '等价于 SQL 的 SELECT DISTINCT，对比 union() 它一定要去重所以是宽依赖！',
    input: '[1, 2, 1, 3, 2]',
    code: 'rdd.distinct()',
    output: '[1, 2, 3]',
    returns: '新 RDD（触发 Shuffle 边界）',
  },
  {
    name: 'repartition()',
    group: 'wide',
    label: '转换 · 宽依赖 (Shuffle)',
    meaning: '打乱重分区（可多可少）：强制触发全量 Shuffle，把数据重新均匀摊到指定分区数。',
    analogy: '底层就是 coalesce(n, shuffle=true)；解决数据倾斜或增加并行度时用。',
    input: '2 个分区（数据不均）',
    code: 'rdd.repartition(4)',
    output: '4 个均匀分区（有 Shuffle!）',
    returns: '新 RDD（触发 Shuffle 边界）',
  },
  {
    name: 'intersection()',
    group: 'wide',
    label: '转换 · 宽依赖 (Shuffle)',
    meaning: '求两 RDD 交集并去重：找出同时出现在两个 RDD 里的元素。',
    analogy: '源码内部会 map(v=>(v,null)) 丢掉原分区器再 cogroup，所以恒为宽依赖！',
    input: '[1, 2, 3] 和 [2, 3, 4]',
    code: 'rdd1.intersection(rdd2)',
    output: '[2, 3]',
    returns: '新 RDD（触发 Shuffle 边界）',
  },
  {
    name: 'join()',
    group: 'wide',
    label: '转换 · 条件宽依赖',
    meaning: '按键连接两张 PairRDD：把相同 Key 的两边 Value 拼成元组 (V, W)。',
    analogy: '等价于 SQL INNER JOIN！彩蛋：两父 RDD 同 Partitioner 时无需 Shuffle 为窄依赖！',
    input: '[("u1","张三")] & [("u1",95)]',
    code: 'rdd1.join(rdd2)',
    output: '[("u1", ("张三", 95))]',
    returns: '新 PairRDD（同分区器为窄，否则宽）',
  },

  // 行动 Action（8 个）
  {
    name: 'count()',
    group: 'action',
    label: '行动 · Action',
    meaning: '数总数：统计 RDD 一共有多少条元素，直接返回一个整数给 Driver。',
    analogy: '等价于 SQL 的 SELECT COUNT(*)，一调用立刻触发整张 DAG 执行！',
    input: '["cat", "dog", "cat"]',
    code: 'rdd.count()',
    output: '3L（Long 整数）',
    returns: '标量 Long（触发执行!）',
  },
  {
    name: 'collect()',
    group: 'action',
    label: '行动 · Action',
    meaning: '全拉回 Driver 内存：把分布在不同机器上的所有数据打包成一个本地数组。',
    analogy: '危险提示：百 GB 大表千万别 collect()，Driver 内存当场 OOM 崩溃！',
    input: '分布式 3 个分区共 4 条',
    code: 'rdd.collect()',
    output: 'Array("a","b","c","d")',
    returns: 'Driver 本地数组（触发执行!）',
  },
  {
    name: 'first()',
    group: 'action',
    label: '行动 · Action',
    meaning: '取第 1 条元素：只从第 1 个分区捞出第一条，速度极快不用扫全表！',
    analogy: '等价于 take(1)，惰性优化的受益者（常用来瞄一眼数据长啥样）。',
    input: '["cat", "dog", "fox"]',
    code: 'rdd.first()',
    output: '"cat"',
    returns: '单个元素（触发执行!）',
  },
  {
    name: 'take(n)',
    group: 'action',
    label: '行动 · Action',
    meaning: '安全取前 n 条：只拿前 n 个元素回 Driver（比 collect 安全得多）。',
    analogy: '等价于 SQL 里的 LIMIT n，调试时查看样本数据首选。',
    input: '[10, 20, 30, 40]',
    code: 'rdd.take(2)',
    output: 'Array(10, 20)',
    returns: '长度 n 数组（触发执行!）',
  },
  {
    name: 'reduce()',
    group: 'action',
    label: '行动 · Action',
    meaning: '全局两两归约出一个单值：把所有元素合并成一个最终标量返回 Driver。',
    analogy: '双胞胎必考：没有 ByKey！直接返回单值，所以是 Action（不是转换）！',
    input: '[1, 2, 3, 4]',
    code: 'rdd.reduce((a, b) => a + b)',
    output: '10（单个整数）',
    returns: '单个标量值（触发执行!）',
  },
  {
    name: 'foreach()',
    group: 'action',
    label: '行动 · Action',
    meaning: '逐元素执行副作用：在各 Executor 分区上遍历执行自定义操作（如写 MySQL）。',
    analogy: '和 map 不同：map 收集新 RDD 返回，foreach 无返回值只干活（打印/入库）。',
    input: '[1, 2, 3]',
    code: 'rdd.foreach(println)',
    output: '无返回值（各节点直接打印）',
    returns: 'Unit/void（触发执行!）',
  },
  {
    name: 'countByKey()',
    group: 'action',
    label: '行动 · Action',
    meaning: '按键计数返回字典：统计 PairRDD 中每个 Key 分别出现了几次。',
    analogy: '注意它直接返回本地 Map 给 Driver，适合 Key 种类不多时使用。',
    input: '[("a",1), ("b",2), ("a",9)]',
    code: 'rdd.countByKey()',
    output: 'Map("a" -> 2, "b" -> 1)',
    returns: 'Driver 本地 Map（触发执行!）',
  },
  {
    name: 'saveAsTextFile()',
    group: 'action',
    label: '行动 · Action',
    meaning: '持久化写出到磁盘/HDFS：每个分区写出一个 part-0000x 文件。',
    analogy: '作业的正式收尾动作！不写盘数据算完就随内存回收消失了。',
    input: '结果 RDD（2 个分区）',
    code: 'rdd.saveAsTextFile("/out")',
    output: '/out/part-00000, part-00001',
    returns: '写出 HDFS 文件（触发执行!）',
  },
];

export const SparkQ5ApiMapDiagram: React.FC = () => {
  const [selectedName, setSelectedName] = useState<string>('flatMap()');
  const [showAll, setShowAll] = useState(false);

  const narrowList = SPARK_API_DOCS.filter((a) => a.group === 'narrow');
  const wideList = SPARK_API_DOCS.filter((a) => a.group === 'wide');
  const actionList = SPARK_API_DOCS.filter((a) => a.group === 'action');
  const active = SPARK_API_DOCS.find((a) => a.name === selectedName) ?? SPARK_API_DOCS[0];

  const renderGroupButtons = (list: SparkApiDoc[], activeCls: string, idleCls: string) =>
    list.map((api) => {
      const isActive = api.name === active.name;
      return (
        <button
          key={api.name}
          type="button"
          onClick={() => setSelectedName(api.name)}
          className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold transition ${
            isActive ? `${activeCls} shadow-xs ring-2 ring-white/80` : idleCls
          }`}
        >
          {api.name}
        </button>
      );
    });

  return (
    <div className="no-print space-y-2.5 rounded-2xl border border-purple-200/90 bg-purple-50/45 p-4 dark:border-purple-900/60 dark:bg-purple-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-purple-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <Sparkles className="h-3 w-3" />
            Q5 互动 API 图典
          </span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
            点击任意 API 按钮，立刻看输入 → 代码 → 输出真实例子！
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="rounded-lg border border-purple-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-purple-800 transition hover:bg-purple-100 dark:border-purple-800 dark:bg-slate-900 dark:text-purple-200 dark:hover:bg-purple-950/70"
        >
          {showAll ? '收起全部 22 个速览表' : '展开全部 22 个 API 例子表'}
        </button>
      </div>

      {/* 三栏按钮矩阵 */}
      <div className="grid gap-2 sm:grid-cols-3 text-[11px]">
        <div className="rounded-xl border border-sky-300 bg-white/90 p-2.5 dark:border-sky-800 dark:bg-slate-950/60">
          <div className="font-bold text-sky-800 dark:text-sky-300">转换 · 窄依赖（无 Shuffle）</div>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {renderGroupButtons(
              narrowList,
              'bg-sky-600 text-white',
              'bg-sky-100 text-sky-900 hover:bg-sky-200 dark:bg-sky-950 dark:text-sky-200 dark:hover:bg-sky-900'
            )}
          </div>
        </div>

        <div className="rounded-xl border border-rose-300 bg-white/90 p-2.5 dark:border-rose-800 dark:bg-slate-950/60">
          <div className="font-bold text-rose-800 dark:text-rose-300">转换 · 宽依赖（Shuffle!）</div>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {renderGroupButtons(
              wideList,
              'bg-rose-600 text-white',
              'bg-rose-100 text-rose-900 hover:bg-rose-200 dark:bg-rose-950 dark:text-rose-200 dark:hover:bg-rose-900'
            )}
          </div>
        </div>

        <div className="rounded-xl border border-emerald-300 bg-white/90 p-2.5 dark:border-emerald-800 dark:bg-slate-950/60">
          <div className="font-bold text-emerald-800 dark:text-emerald-300">行动 · Action（立即触发）</div>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {renderGroupButtons(
              actionList,
              'bg-emerald-600 text-white',
              'bg-emerald-100 text-emerald-900 hover:bg-emerald-200 dark:bg-emerald-950 dark:text-emerald-200 dark:hover:bg-emerald-900'
            )}
          </div>
        </div>
      </div>

      {/* 当前选中 API 的真实例子详情卡 */}
      <div
        className={`rounded-xl border-2 bg-white/95 p-3.5 shadow-2xs transition-colors dark:bg-slate-950/80 ${
          active.group === 'narrow'
            ? 'border-sky-400 dark:border-sky-700'
            : active.group === 'wide'
              ? 'border-rose-400 dark:border-rose-700'
              : 'border-emerald-400 dark:border-emerald-700'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
              {active.name}
            </span>
            <span
              className={`rounded-md px-2 py-0.5 text-[10px] font-bold text-white ${
                active.group === 'narrow'
                  ? 'bg-sky-600'
                  : active.group === 'wide'
                    ? 'bg-rose-600'
                    : 'bg-emerald-600'
              }`}
            >
              {active.label}
            </span>
          </div>
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            返回：{active.returns}
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
          {active.meaning}
        </p>

        {/* 输入 → 代码 → 输出 3 格示范 */}
        <div className="mt-2.5 grid gap-2 sm:grid-cols-3 font-mono text-[11px]">
          <div className="rounded-lg bg-slate-100 px-2.5 py-2 dark:bg-slate-900">
            <div className="mb-0.5 font-sans text-[10px] font-semibold text-slate-500">输入例子</div>
            <div className="text-slate-800 dark:text-slate-200">{active.input}</div>
          </div>
          <div className="rounded-lg bg-slate-900 px-2.5 py-2 text-emerald-300">
            <div className="mb-0.5 font-sans text-[10px] font-semibold text-slate-400">调用代码</div>
            <div>{active.code}</div>
          </div>
          <div className="rounded-lg bg-indigo-50 px-2.5 py-2 dark:bg-indigo-950/50">
            <div className="mb-0.5 font-sans text-[10px] font-semibold text-indigo-700 dark:text-indigo-300">输出结果</div>
            <div className="font-bold text-indigo-900 dark:text-indigo-100">{active.output}</div>
          </div>
        </div>

        <p className="mt-2 text-[11px] text-amber-800 dark:text-amber-300">
          <strong>类比记忆：</strong>
          {active.analogy}
        </p>
      </div>

      {/* 双胞胎避坑条 */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-amber-300/80 bg-amber-50/80 px-3 py-2 text-[11px] text-amber-950 dark:border-amber-800 dark:bg-amber-950/35 dark:text-amber-200">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600" />
        <span>
          <strong>双胞胎必考：</strong>
          <button
            type="button"
            onClick={() => setSelectedName('reduceByKey()')}
            className="rounded bg-white px-1 font-mono font-bold underline decoration-amber-500 dark:bg-slate-900"
          >
            reduceByKey()
          </button>{' '}
          返回新 RDD → <strong>Transformation</strong>；
          <button
            type="button"
            onClick={() => setSelectedName('reduce()')}
            className="ml-1 rounded bg-white px-1 font-mono font-bold underline decoration-amber-500 dark:bg-slate-900"
          >
            reduce()
          </button>{' '}
          返回单个值 → <strong>Action</strong>！
        </span>
      </div>

      {/* 可选展开全部 22 个 API 例子速览表 */}
      {showAll && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/80">
          <table className="w-full min-w-[680px] border-collapse text-left text-[11px]">
            <thead className="bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th className="px-3 py-2 font-semibold">API</th>
                <th className="px-3 py-2 font-semibold">类型</th>
                <th className="px-3 py-2 font-semibold">大白话含义</th>
                <th className="px-3 py-2 font-semibold">输入 → 输出例子</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {SPARK_API_DOCS.map((api) => (
                <tr
                  key={api.name}
                  onClick={() => setSelectedName(api.name)}
                  className="cursor-pointer transition hover:bg-purple-50/50 dark:hover:bg-slate-900/60"
                >
                  <td className="px-3 py-2 font-mono font-bold text-slate-900 dark:text-white">
                    {api.name}
                  </td>
                  <td className="px-3 py-2">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                        api.group === 'narrow'
                          ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                          : api.group === 'wide'
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}
                    >
                      {api.label}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{api.meaning}</td>
                  <td className="px-3 py-2 font-mono text-[10px] text-slate-600 dark:text-slate-400">
                    {api.input} → <span className="font-bold text-indigo-700 dark:text-indigo-300">{api.output}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

/* =========================================================================
 * Q6 讲解图：惰性调用 → DAG 构建 → 优化切分下发 3 步流程
 * ========================================================================= */
export const SparkQ6LazyDagDiagram: React.FC = () => (
  <div className="no-print space-y-2 rounded-2xl border border-teal-200/90 bg-teal-50/45 p-4 dark:border-teal-900/60 dark:bg-teal-950/20">
    <div className="flex items-center gap-2">
      <span className="inline-flex items-center gap-1 rounded-md bg-teal-600 px-2 py-0.5 text-[10px] font-bold text-white">
        <Sparkles className="h-3 w-3" />
        Q6 流程图
      </span>
      <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
        惰性调用到集群执行的完整 3 站流水线
      </span>
    </div>

    <div className="grid gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-center text-[11px]">
      <div className="rounded-xl border border-teal-300 bg-white/90 p-3 dark:border-teal-800 dark:bg-slate-950/60">
        <div className="font-bold text-teal-800 dark:text-teal-300">① 写转换算子（构图期）</div>
        <p className="mt-1 text-[10px] leading-relaxed text-slate-600 dark:text-slate-300">
          连续调用 <code>map → filter → reduceByKey</code>，Driver <strong>只记录血缘对象、构建 DAG</strong>，集群完全不动！
        </p>
      </div>
      <ArrowRight className="mx-auto h-4 w-4 rotate-90 text-teal-500 md:rotate-0" />
      <div className="rounded-xl border border-sky-300 bg-white/90 p-3 dark:border-sky-800 dark:bg-slate-950/60">
        <div className="font-bold text-sky-800 dark:text-sky-300">② 遇 Action（提交调度）</div>
        <p className="mt-1 text-[10px] leading-relaxed text-slate-600 dark:text-slate-300">
          调用 <code>collect() / take(1)</code> 后，提交整张 DAG 给 <strong>DAGScheduler</strong>，全局合并窄依赖、遇宽切 Stage！
        </p>
      </div>
      <ArrowRight className="mx-auto h-4 w-4 rotate-90 text-teal-500 md:rotate-0" />
      <div className="rounded-xl border border-emerald-300 bg-white/90 p-3 dark:border-emerald-800 dark:bg-slate-950/60">
        <div className="font-bold text-emerald-800 dark:text-emerald-300">③ 下发执行（TaskScheduler）</div>
        <p className="mt-1 text-[10px] leading-relaxed text-slate-600 dark:text-slate-300">
          把 Stage 内 Task 批量分发给各 Worker 的 <strong>Executor 多线程并发执行</strong>（<code>take(1)</code> 甚至不用扫完整个文件！）。
        </p>
      </div>
    </div>
  </div>
);

/* =========================================================================
 * Q7 讲解图：宽窄依赖 SVG 分区连线 + 点击演示“从后往前倒推切 Stage”
 * ========================================================================= */
export const SparkQ7StageSplitDiagram: React.FC = () => {
  const [cut, setCut] = useState(true);

  return (
    <div className="no-print space-y-2.5 rounded-2xl border border-rose-200/90 bg-rose-50/40 p-4 dark:border-rose-900/60 dark:bg-rose-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <Scissors className="h-3 w-3" />
            Q7 SVG 图解
          </span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
            宽依赖 vs 窄依赖分区连线 &amp; 口诀“从后往前倒推，遇宽切一刀”
          </span>
        </div>

        <button
          type="button"
          onClick={() => setCut((v) => !v)}
          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
            cut
              ? 'bg-rose-600 text-white'
              : 'border border-rose-300 bg-white text-rose-700 dark:border-rose-800 dark:bg-slate-900 dark:text-rose-300'
          }`}
        >
          <Scissors className="h-3 w-3" />
          {cut ? '隐藏 Stage 切分刀线' : '演示：从后往前切 Stage'}
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white bg-white/95 p-3 dark:border-slate-800 dark:bg-slate-950/75">
        <svg viewBox="0 0 640 176" className="w-full min-w-[520px] select-none">
          {/* Stage 背景框 */}
          {cut && (
            <>
              <rect
                x="14"
                y="12"
                width="260"
                height="152"
                rx="14"
                fill="rgba(14,165,233,0.08)"
                stroke="rgb(14,165,233)"
                strokeWidth="1.8"
                strokeDasharray="6 4"
              />
              <text x="144" y="30" textAnchor="middle" className="fill-sky-600 text-[11px] font-bold">
                Stage 1（窄依赖流水线合并）
              </text>

              <rect
                x="362"
                y="12"
                width="264"
                height="152"
                rx="14"
                fill="rgba(16,185,129,0.08)"
                stroke="rgb(16,185,129)"
                strokeWidth="1.8"
                strokeDasharray="6 4"
              />
              <text x="494" y="30" textAnchor="middle" className="fill-emerald-600 text-[11px] font-bold">
                Stage 2（遇宽依赖断开）
              </text>

              {/* 红色剪刀切分线 */}
              <line x1="318" y1="6" x2="318" y2="168" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="6 4" />
              <rect x="278" y="146" width="80" height="19" rx="6" fill="#e11d48" />
              <text x="318" y="159" textAnchor="middle" fill="#fff" className="text-[10px] font-bold">
                切开! Shuffle
              </text>
            </>
          )}

          {/* 窄依赖连线 A -> B (1:1 平行) */}
          {[62, 92, 122].map((y) => (
            <line key={`n1-${y}`} x1="94" y1={y} x2="188" y2={y} stroke="#0ea5e9" strokeWidth="2" />
          ))}
          <text x="141" y="49" textAnchor="middle" className="fill-sky-600 text-[10px] font-bold">
            map (窄 1:1)
          </text>

          {/* 宽依赖连线 B -> C (全交叉 Shuffle!) */}
          {[62, 92, 122].map((y1) =>
            [62, 92, 122].map((y2) => (
              <line
                key={`w-${y1}-${y2}`}
                x1="254"
                y1={y1}
                x2="386"
                y2={y2}
                stroke="#f43f5e"
                strokeWidth="1.6"
                strokeOpacity="0.65"
              />
            ))
          )}
          <text x="320" y="49" textAnchor="middle" className="fill-rose-600 text-[10px] font-bold">
            reduceByKey (宽 Shuffle)
          </text>

          {/* 窄依赖连线 C -> D (1:1 平行) */}
          {[62, 92, 122].map((y) => (
            <line key={`n2-${y}`} x1="452" y1={y} x2="544" y2={y} stroke="#10b981" strokeWidth="2" />
          ))}
          <text x="498" y="49" textAnchor="middle" className="fill-emerald-600 text-[10px] font-bold">
            filter (窄 1:1)
          </text>

          {/* 4 个 RDD 列 */}
          {[
            { x: 28, label: 'RDD A', short: 'A', fill: '#0284c7' },
            { x: 188, label: 'RDD B', short: 'B', fill: '#0284c7' },
            { x: 386, label: 'RDD C', short: 'C', fill: '#059669' },
            { x: 544, label: 'RDD D (起点)', short: 'D', fill: '#059669' },
          ].map((col) => (
            <g key={col.label}>
              <text
                x={col.x + 33}
                y={154}
                textAnchor="middle"
                className="fill-slate-600 text-[10px] font-bold dark:fill-slate-300"
              >
                {col.label}
              </text>
              {[0, 1, 2].map((i) => (
                <g key={i}>
                  <rect
                    x={col.x}
                    y={51 + i * 30}
                    width="66"
                    height="22"
                    rx="6"
                    fill={col.fill}
                  />
                  <text
                    x={col.x + 33}
                    y={66 + i * 30}
                    textAnchor="middle"
                    fill="#fff"
                    className="font-mono text-[10px] font-bold"
                  >
                    {col.short}·P{i}
                  </text>
                </g>
              ))}
            </g>
          ))}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-400">
        <span>
          <ArrowDown className="mr-1 inline h-3 w-3 rotate-90 text-rose-500" />
          <strong>公式：Stage 总数 = 宽依赖次数 + 1</strong>（图中 1 次宽依赖 → 切出 2 个 Stage）。
        </span>
        <span className="rounded bg-amber-100/90 px-2 py-0.5 text-[10px] font-semibold text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
          边界彩蛋：两父 RDD 同 Partitioner 的 join() 属于窄依赖！
        </span>
      </div>
    </div>
  );
};
