import React, { useState } from 'react';
import { AlertTriangle, ArrowRight, Layers, Play, RotateCcw, Sparkles, Zap } from 'lucide-react';
import { SourceBadge } from '../SourceBadge';

const OPS = [
  { name: 'map(func)', type: 'Transformation', dep: '窄', desc: '对每个元素 1:1 映射，返回新 RDD（惰性）' },
  { name: 'filter(func)', type: 'Transformation', dep: '窄', desc: '按条件过滤元素，返回新 RDD（惰性）' },
  { name: 'flatMap(func)', type: 'Transformation', dep: '窄', desc: '一对多展开拆词，返回新 RDD（惰性）' },
  { name: 'union(other)', type: 'Transformation', dep: '窄', desc: '合并两个 RDD 分区，无需 Shuffle' },
  { name: 'groupByKey()', type: 'Transformation', dep: '宽', desc: '按 Key 全量 Shuffle 分组（网络开销大）' },
  { name: 'reduceByKey()', type: 'Transformation', dep: '宽', desc: '先在 Map 端本地预聚合再 Shuffle（比 groupByKey 快）' },
  { name: 'join()', type: 'Transformation', dep: '条件宽', desc: '默认宽依赖；若两父 RDD 同 Partitioner 则为窄依赖！' },
  { name: 'count()', type: 'Action', dep: '-', desc: '返回元素总数（标量），立刻触发 DAG 执行！' },
  { name: 'collect()', type: 'Action', dep: '-', desc: '拉回全部结果到 Driver 数组，触发执行！' },
  { name: 'reduce(func)', type: 'Action', dep: '-', desc: '易混！直接聚合出标量值返回 Driver，是 Action！' },
  { name: 'first() / take(n)', type: 'Action', dep: '-', desc: '取前 1 或 n 个元素返回，触发执行！' },
  { name: 'saveAsTextFile()', type: 'Action', dep: '-', desc: '写入 HDFS/本地磁盘，触发执行！' },
] as const;

const FULL_API_TABLE = {
  transform: [
    ['map / flatMap / filter', '窄依赖', '逐元素映射 / 展开 / 过滤'],
    ['mapPartitions / mapValues', '窄依赖', '按分区批量处理 / 仅对 KV 的 Value 变换'],
    ['union / sample / coalesce', '窄依赖', '合并分区 / 抽样 / 减少分区数（不 Shuffle）'],
    ['groupByKey / reduceByKey', '宽依赖', '按键分组 / 先本地聚合再按键归约'],
    ['distinct / sortByKey / repartition / intersection', '宽依赖', '去重 / 排序 / 重分区 / 交集（源码 map 后丢弃分区器恒为宽）'],
    ['join / cogroup', '条件宽', '若父 RDD 已用相同 Partitioner 则为窄依赖，否则宽依赖'],
  ],
  action: [
    ['count() / countByKey()', '标量 / Map', '统计总元素数 / 按键统计个数'],
    ['collect() / first() / take(n)', 'Driver 数组', '拉取全部 / 第 1 个 / 前 n 个元素'],
    ['reduce(func)', '标量（易混!）', '全局两两归约出单值（注意区别于 reduceByKey）'],
    ['takeOrdered(n)', 'Driver 数组', '按排序取前 n 个元素'],
    ['foreach(func)', '无返回', '在每个分区遍历执行副作用（如写数据库）'],
    ['saveAsTextFile(path)', '写外存', '将 RDD 结果持久化写出到 HDFS / 文件系统'],
  ],
};

export const SparkLabs: React.FC = () => {
  const [pipeline, setPipeline] = useState<{ name: string; type: string; dep: string }[]>([
    { name: 'textFile()', type: 'Source', dep: '-' },
  ]);
  const [executed, setExecuted] = useState(false);
  const [depMode, setDepMode] = useState<'narrow' | 'wide'>('narrow');
  const [failedChild, setFailedChild] = useState<boolean>(false);

  const handleClickOp = (name: string, type: 'Transformation' | 'Action', dep: string) => {
    if (executed) return; // 修复语义 Bug：Action 后返回标量，不可再拼接 RDD 算子
    setPipeline((prev) => [...prev, { name, type, dep }]);
    if (type === 'Action') {
      setExecuted(true);
    }
  };

  const resetPipeline = () => {
    setPipeline([{ name: 'textFile()', type: 'Source', dep: '-' }]);
    setExecuted(false);
  };

  const wideCount = pipeline.filter((p) => p.dep === '宽' || p.dep === '条件宽').length;
  const stageCount = wideCount + 1;

  return (
    <div className="space-y-6">
      {/* 实验 1：修复后的 RDD 惰性求值 + 自动计算 Stage 数量 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              真·交互实验 1 · RDD 惰性求值与 DAG 阶段数实时计算器
            </h4>
            <SourceBadge source="PPT S6 · 教材 Ch10 P24-P35" />
          </div>
          <button
            type="button"
            onClick={resetPipeline}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            新建作业
          </button>
        </div>

        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {OPS.map((op) => {
            const isAction = op.type === 'Action';
            return (
              <button
                key={op.name}
                type="button"
                disabled={executed}
                onClick={() => handleClickOp(op.name, op.type, op.dep)}
                className={`rounded-xl border p-2.5 text-left transition disabled:cursor-not-allowed disabled:opacity-45 ${
                  isAction
                    ? 'border-emerald-200 bg-emerald-50/70 hover:border-emerald-400 dark:border-emerald-900 dark:bg-emerald-950/30'
                    : 'border-sky-200 bg-sky-50/60 hover:border-sky-400 dark:border-sky-900 dark:bg-sky-950/30'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[11px] font-bold text-slate-900 dark:text-white">
                    {op.name}
                  </span>
                  <span
                    className={`rounded px-1 py-0.5 text-[9px] font-semibold ${
                      isAction
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                        : op.dep === '宽' || op.dep === '条件宽'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300'
                    }`}
                  >
                    {isAction ? 'Action' : `转换·${op.dep}`}
                  </span>
                </div>
                <div className="mt-1 text-[10px] leading-snug text-slate-500 dark:text-slate-400">
                  {op.desc}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
            {pipeline.map((step, i) => (
              <React.Fragment key={`${step.name}-${i}`}>
                {i > 0 && (
                  <span className="inline-flex items-center gap-0.5">
                    {(step.dep === '宽' || step.dep === '条件宽') && (
                      <span className="rounded bg-rose-100 px-1 text-[9px] font-bold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                        Shuffle切Stage
                      </span>
                    )}
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                  </span>
                )}
                <span className="rounded-md bg-white px-2 py-0.5 font-semibold text-slate-800 shadow-xs dark:bg-slate-800 dark:text-slate-100">
                  {step.name}
                </span>
              </React.Fragment>
            ))}
          </div>

          <div
            className={`mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold ${
              executed ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'
            }`}
          >
            <span className="flex items-center gap-1.5">
              {executed ? <Play className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
              {executed
                ? `已触发 Action！DAGScheduler 倒推切出 ${stageCount} 个 Stage（含 ${wideCount} 处宽依赖 Shuffle）。Action 返回结果而非 RDD，点「新建作业」可重拼。`
                : '惰性状态：目前仅记录了 RDD 血缘（Lineage），尚未分配资源或启动计算。'}
            </span>
          </div>
        </div>
      </div>

      {/* 真·交互实验 2：宽窄依赖 SVG 分区连线 & 分区宕机重算模拟 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-indigo-600" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              真·交互实验 2 · 宽依赖 vs 窄依赖 SVG 分区连线 & 节点宕机重算模拟
            </h4>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs dark:bg-slate-800">
              <button
                type="button"
                onClick={() => {
                  setDepMode('narrow');
                  setFailedChild(false);
                }}
                className={`rounded-md px-2.5 py-1 font-semibold transition ${
                  depMode === 'narrow'
                    ? 'bg-white text-emerald-700 shadow-xs dark:bg-emerald-700 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                窄依赖（1:1 平行）
              </button>
              <button
                type="button"
                onClick={() => {
                  setDepMode('wide');
                  setFailedChild(false);
                }}
                className={`rounded-md px-2.5 py-1 font-semibold transition ${
                  depMode === 'wide'
                    ? 'bg-white text-rose-700 shadow-xs dark:bg-rose-700 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                宽依赖（Shuffle 交叉网）
              </button>
            </div>
            <button
              type="button"
              onClick={() => setFailedChild((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1 text-xs font-semibold transition ${
                failedChild
                  ? 'border-rose-400 bg-rose-50 text-rose-800 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200'
                  : 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200'
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              {failedChild ? '已模拟子分区 C1 丢失（点此恢复）' : '模拟子分区 C1 节点宕机'}
            </button>
          </div>
        </div>

        {/* SVG 分区连线图 */}
        <div className="rounded-xl border border-slate-200 bg-slate-950 p-4 text-white dark:border-slate-800">
          <svg viewBox="0 0 600 180" className="mx-auto h-40 w-full max-w-xl">
            <text x="85" y="20" fill="#94a3b8" fontSize="12" textAnchor="middle">父 RDD 分区</text>
            <text x="515" y="20" fill="#94a3b8" fontSize="12" textAnchor="middle">子 RDD 分区</text>

            {/* 连线 */}
            {[0, 1, 2].map((p) => {
              const py = 50 + p * 48;
              if (depMode === 'narrow') {
                const highlight = failedChild && p === 1;
                return (
                  <line
                    key={p}
                    x1="150"
                    y1={py}
                    x2="450"
                    y2={py}
                    stroke={highlight ? '#f59e0b' : '#10b981'}
                    strokeWidth={highlight ? 4 : 2.5}
                  />
                );
              }
              return [0, 1, 2].map((c) => {
                const cy = 50 + c * 48;
                const highlight = failedChild && c === 1;
                return (
                  <line
                    key={`${p}-${c}`}
                    x1="150"
                    y1={py}
                    x2="450"
                    y2={cy}
                    stroke={highlight ? '#f43f5e' : '#64748b'}
                    strokeWidth={highlight ? 3 : 1.4}
                    strokeDasharray={highlight ? undefined : '4 3'}
                  />
                );
              });
            })}

            {/* 父分区节点 */}
            {[0, 1, 2].map((p) => {
              const py = 50 + p * 48;
              const mustRecompute = failedChild && (depMode === 'wide' || p === 1);
              return (
                <g key={`p-${p}`}>
                  <rect
                    x="30"
                    y={py - 16}
                    width="120"
                    height="32"
                    rx="8"
                    fill={mustRecompute ? '#78350f' : '#1e293b'}
                    stroke={mustRecompute ? '#f59e0b' : '#38bdf8'}
                    strokeWidth="2"
                  />
                  <text x="90" y={py + 4} fill="#f8fafc" fontSize="12" textAnchor="middle">
                    {mustRecompute ? `P${p} (需重算!)` : `父分区 P${p}`}
                  </text>
                </g>
              );
            })}

            {/* 子分区节点 */}
            {[0, 1, 2].map((c) => {
              const cy = 50 + c * 48;
              const isDead = failedChild && c === 1;
              return (
                <g key={`c-${c}`}>
                  <rect
                    x="450"
                    y={cy - 16}
                    width="120"
                    height="32"
                    rx="8"
                    fill={isDead ? '#881337' : '#1e293b'}
                    stroke={isDead ? '#f43f5e' : '#a78bfa'}
                    strokeWidth="2"
                  />
                  <text x="510" y={cy + 4} fill="#f8fafc" fontSize="12" textAnchor="middle">
                    {isDead ? 'C1 宕机丢失!' : `子分区 C${c}`}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="mt-2 text-center text-xs text-slate-300">
            {failedChild
              ? depMode === 'narrow'
                ? '✅ 窄依赖容错极快：C1 丢失只需要根据血缘重算它对应的 1 个父分区 P1，其他分区毫发无损！'
                : '⚠️ 宽依赖容错代价极高：因为 C1 依赖全部父分区的 Shuffle 结果，丢失 C1 被迫重算所有 3 个父分区（P0/P1/P2）！'
              : depMode === 'narrow'
                ? '窄依赖（map / filter）：每个父分区最多只被 1 个子分区使用 → 无 Shuffle，可合并在同一 Stage 内存流水线跑完。'
                : '宽依赖（groupByKey / reduceByKey）：一个父分区被多个子分区依赖 → 必须落盘 Shuffle，DAGScheduler 在此一刀切分新 Stage！'}
          </p>
        </div>
      </div>

      {/* 补齐林子雨表 9-1 / 9-2 完整常用 API 分类表 */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3 dark:border-slate-800">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            RDD 常用转换（Transformation）与行动（Action）完整 API 速查表
          </h4>
          <SourceBadge source="PPT S6 · 第 3 版课件 Ch10 P24-P25" />
        </div>
        <div className="grid divide-y divide-slate-100 text-xs lg:grid-cols-2 lg:divide-x lg:divide-y-0 dark:divide-slate-800">
          <div className="p-4">
            <div className="mb-2 font-bold text-sky-700 dark:text-sky-300">转换操作 Transformation（惰性，返回新 RDD）</div>
            <div className="space-y-1.5">
              {FULL_API_TABLE.transform.map(([api, dep, desc]) => (
                <div key={api} className="flex items-start justify-between gap-2 rounded-lg bg-slate-50 px-2.5 py-1.5 dark:bg-slate-950/60">
                  <span className="font-mono font-semibold text-slate-900 dark:text-white">{api}</span>
                  <span className="text-right text-[11px] text-slate-600 dark:text-slate-400">
                    <span className="mr-1 font-semibold text-indigo-600 dark:text-indigo-400">[{dep}]</span>
                    {desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="p-4">
            <div className="mb-2 font-bold text-emerald-700 dark:text-emerald-300">行动操作 Action（立即触发 DAG 执行）</div>
            <div className="space-y-1.5">
              {FULL_API_TABLE.action.map(([api, ret, desc]) => (
                <div key={api} className="flex items-start justify-between gap-2 rounded-lg bg-slate-50 px-2.5 py-1.5 dark:bg-slate-950/60">
                  <span className="font-mono font-semibold text-slate-900 dark:text-white">{api}</span>
                  <span className="text-right text-[11px] text-slate-600 dark:text-slate-400">
                    <span className="mr-1 font-semibold text-emerald-600 dark:text-emerald-400">[{ret}]</span>
                    {desc}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-2 flex items-center gap-1 text-[11px] text-amber-700 dark:text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              必考易混：<code>reduce()</code> 是 Action，<code>reduceByKey()</code> 是 Transformation！
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
