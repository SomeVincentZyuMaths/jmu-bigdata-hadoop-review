import React, { useState } from 'react';
import { ArrowRight, Layers, Play, Sparkles } from 'lucide-react';

const OPS = [
  { name: 'map(func)', type: 'Transformation', desc: '对每个元素执行映射，生成新 RDD（惰性）' },
  { name: 'filter(func)', type: 'Transformation', desc: '按条件过滤元素，生成新 RDD（惰性）' },
  { name: 'flatMap(func)', type: 'Transformation', desc: '一对多展开（如拆词），生成新 RDD（惰性）' },
  { name: 'groupByKey()', type: 'Transformation', desc: '按 Key 分组（宽依赖/Shuffle，惰性）' },
  { name: 'reduceByKey()', type: 'Transformation', desc: '按 Key 本地预聚合再分组（宽依赖，比 groupByKey 更省带宽）' },
  { name: 'join()', type: 'Transformation', desc: '两个 KV RDD 按 Key 连接（宽依赖，惰性）' },
  { name: 'count()', type: 'Action', desc: '统计元素个数，立刻触发整个 DAG 执行！' },
  { name: 'collect()', type: 'Action', desc: '把所有分区数据拉回 Driver 端数组，触发执行！' },
  { name: 'take(n)', type: 'Action', desc: '取前 n 个元素返回 Driver，触发执行！' },
  { name: 'saveAsTextFile()', type: 'Action', desc: '把 RDD 结果写入 HDFS/磁盘，触发执行！' },
] as const;

export const SparkLabs: React.FC = () => {
  const [pipeline, setPipeline] = useState<string[]>(['textFile()']);
  const [executed, setExecuted] = useState(false);
  const [filterOp, setFilterOp] = useState<'all' | 'Transformation' | 'Action'>('all');

  const handleClickOp = (name: string, type: 'Transformation' | 'Action') => {
    setPipeline((prev) => [...prev.slice(-4), name]);
    if (type === 'Action') {
      setExecuted(true);
    } else {
      setExecuted(false);
    }
  };

  const resetPipeline = () => {
    setPipeline(['textFile()']);
    setExecuted(false);
  };

  const shownOps = filterOp === 'all' ? OPS : OPS.filter((o) => o.type === filterOp);

  return (
    <div className="space-y-6">
      {/* 实验 1：惰性求值 + Transformation vs Action 模拟器 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              交互实验 1 · RDD 惰性求值（Transformation vs Action）模拟器
            </h4>
            <p className="mt-0.5 text-[11px] text-slate-500">
              连续点击转换算子只记录 DAG 不干活，直到点到 Action 才真正触发执行！
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {(['all', 'Transformation', 'Action'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setFilterOp(k)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                  filterOp === k
                    ? 'bg-slate-900 text-white dark:bg-sky-600'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {k === 'all' ? '全部' : k === 'Transformation' ? '转换' : '行动'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {shownOps.map((op) => {
            const isAction = op.type === 'Action';
            return (
              <button
                key={op.name}
                type="button"
                onClick={() => handleClickOp(op.name, op.type)}
                className={`rounded-xl border p-2.5 text-left transition ${
                  isAction
                    ? 'border-emerald-200 bg-emerald-50/70 hover:border-emerald-400 dark:border-emerald-900 dark:bg-emerald-950/30'
                    : 'border-sky-200 bg-sky-50/60 hover:border-sky-400 dark:border-sky-900 dark:bg-sky-950/30'
                }`}
              >
                <div className="font-mono text-[11px] font-bold text-slate-900 dark:text-white">
                  {op.name}
                </div>
                <div
                  className={`mt-0.5 text-[10px] font-semibold ${
                    isAction ? 'text-emerald-700 dark:text-emerald-400' : 'text-sky-700 dark:text-sky-400'
                  }`}
                >
                  {isAction ? '行动 Action' : '转换 Transform'}
                </div>
                <div className="mt-1 text-[10px] leading-snug text-slate-500 dark:text-slate-400">
                  {op.desc}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
              {pipeline.map((step, i) => (
                <React.Fragment key={`${step}-${i}`}>
                  {i > 0 && <ArrowRight className="h-3.5 w-3.5 text-slate-400" />}
                  <span className="rounded-md bg-white px-2 py-0.5 font-semibold text-slate-800 shadow-xs dark:bg-slate-800 dark:text-slate-100">
                    {step}
                  </span>
                </React.Fragment>
              ))}
            </div>
            <button
              type="button"
              onClick={resetPipeline}
              className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              清空重来
            </button>
          </div>
          <div
            className={`mt-2.5 flex items-center gap-1.5 text-xs font-semibold ${
              executed ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'
            }`}
          >
            {executed ? <Play className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
            {executed
              ? '已触发 Action！Spark 正式构建 DAG、划分 Stage 并提交 Task 到集群计算！'
              : '惰性状态：目前仅记录了 RDD 血缘（Lineage），尚未真正分配资源或执行计算。'}
          </div>
        </div>
      </div>

      {/* 实验 2：宽依赖 vs 窄依赖 与 Stage 划分图 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex items-center gap-2">
          <Layers className="h-4 w-4 text-indigo-600" />
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            交互实验 2 · 宽依赖 vs 窄依赖 与 DAG 阶段（Stage）划分规则
          </h4>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/20">
            <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
              Stage 1（窄依赖 · 流水线并行执行）
            </div>
            <p className="mt-1 font-mono text-[11px] text-slate-700 dark:text-slate-300">
              RDD0 (textFile) → RDD1 (flatMap) → RDD2 (map)
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              <strong>窄依赖（1对1 / 多对1 确定映射）：</strong>每个父分区最多只被一个子分区使用。
              不需要 Shuffle，所有算子可以合并进同一个 Stage 内存流水线跑完；丢了某分区只需重算对应的那一个父分区！
            </p>
          </div>

          <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 dark:border-rose-900/60 dark:bg-rose-950/20">
            <div className="text-xs font-bold text-rose-800 dark:text-rose-300">
              Shuffle 边界 → 切开进入 Stage 2（宽依赖）
            </div>
            <p className="mt-1 font-mono text-[11px] text-slate-700 dark:text-slate-300">
              RDD2 (map) ══[groupByKey / reduceByKey]══&gt; RDD3
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              <strong>宽依赖（1对多 / Shuffle）：</strong>一个父分区的数据会被多个子分区同时依赖（如按 Key 重新哈希）。
              DAGScheduler 从后往前倒推，<strong>每遇到一个宽依赖就断开划分一个新 Stage</strong>！
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
