import React, { useState } from 'react';
import { ArrowDown, ArrowRight, Shuffle, ToggleLeft, ToggleRight } from 'lucide-react';

export const MapReduceLabs: React.FC = () => {
  const [useCombiner, setUseCombiner] = useState(true);
  const [joinStep, setJoinStep] = useState(0);

  const mapOut1 = ['<cat, 1>', '<dog, 1>', '<cat, 1>', '<cat, 1>'];
  const mapOut2 = ['<dog, 1>', '<bird, 1>', '<dog, 1>', '<cat, 1>'];
  const combOut1 = ['<cat, 3>', '<dog, 1>'];
  const combOut2 = ['<dog, 2>', '<bird, 1>', '<cat, 1>'];

  const netCount = useCombiner ? combOut1.length + combOut2.length : mapOut1.length + mapOut2.length;

  const JOIN_STEPS = [
    {
      title: '原始两张关系表（按共同属性 DeptID 做自然连接）',
      detail: '表 R（员工）：(E1, 张三, D1)、(E2, 李四, D2)；表 S（部门）：(D1, 研发部)、(D2, 市场部)。',
    },
    {
      title: 'Map 阶段：以连接键 DeptID 为 Key，给 Value 打上表来源标签',
      detail: '输出：<D1, (R, E1, 张三)>、<D2, (R, E2, 李四)>、<D1, (S, 研发部)>、<D2, (S, 市场部)>。',
    },
    {
      title: 'Shuffle 阶段：相同连接键自动汇集到同一个 Reduce',
      detail: '分组：<D1, [(R, E1, 张三), (S, 研发部)]>；<D2, [(R, E2, 李四), (S, 市场部)]>。',
    },
    {
      title: 'Reduce 阶段：把来自表 R 和表 S 的记录做笛卡尔积拼接输出',
      detail: '输出最终自然连接结果：(D1, E1, 张三, 研发部)、(D2, E2, 李四, 市场部)。',
    },
  ];

  return (
    <div className="space-y-6">
      {/* 实验 1：WordCount 带 Combiner 开关对比 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              交互实验 1 · WordCount 执行流程（对比是否开启 Combiner）
            </h4>
            <p className="mt-0.5 text-[11px] text-slate-500">
              点击右侧开关，直观感受 Map 端本地归并如何压缩网络传输量！
            </p>
          </div>
          <button
            type="button"
            onClick={() => setUseCombiner((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              useCombiner
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                : 'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {useCombiner ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
            Combiner：{useCombiner ? '已开启' : '未开启'}
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {/* Map */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3 dark:border-sky-900 dark:bg-sky-950/30">
            <div className="text-xs font-bold text-sky-800 dark:text-sky-300">1. Map 阶段输出</div>
            <div className="mt-2 space-y-2 font-mono text-[11px]">
              <div className="rounded bg-white p-2 dark:bg-slate-900">
                <div className="mb-1 text-[10px] text-slate-400">Split 1: "cat dog cat cat"</div>
                <div className="flex flex-wrap gap-1">
                  {mapOut1.map((x, i) => (
                    <span key={i} className="rounded bg-sky-100 px-1.5 py-0.5 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200">
                      {x}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded bg-white p-2 dark:bg-slate-900">
                <div className="mb-1 text-[10px] text-slate-400">Split 2: "dog bird dog cat"</div>
                <div className="flex flex-wrap gap-1">
                  {mapOut2.map((x, i) => (
                    <span key={i} className="rounded bg-sky-100 px-1.5 py-0.5 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200">
                      {x}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Combiner + Shuffle */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-900 dark:bg-amber-950/30">
            <div className="flex items-center justify-between text-xs font-bold text-amber-800 dark:text-amber-300">
              <span>2. {useCombiner ? 'Combiner + Shuffle' : '直接 Shuffle 传输'}</span>
              <Shuffle className="h-3.5 w-3.5" />
            </div>
            <div className="mt-2 rounded bg-white p-2 font-mono text-[11px] dark:bg-slate-900">
              {useCombiner ? (
                <div className="space-y-1.5">
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400">Map 1 本地合并后：</div>
                  <div className="flex flex-wrap gap-1">
                    {combOut1.map((x) => (
                      <span key={x} className="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                        {x}
                      </span>
                    ))}
                  </div>
                  <div className="pt-1 text-[10px] text-emerald-600 dark:text-emerald-400">Map 2 本地合并后：</div>
                  <div className="flex flex-wrap gap-1">
                    {combOut2.map((x) => (
                      <span key={x} className="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                        {x}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  未启用 Combiner，Map 端生成的全部 <strong>8 条</strong> 原始键值对直接跨网络发送给 Reduce！
                </p>
              )}
            </div>
            <div className="mt-2 flex items-center justify-between rounded-lg bg-amber-100/80 px-2.5 py-1 text-[11px] font-semibold text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
              <span>跨网络传输条目数</span>
              <span className="font-mono text-sm">{netCount} 条</span>
            </div>
          </div>

          {/* Reduce */}
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3 dark:border-indigo-900 dark:bg-indigo-950/30">
            <div className="text-xs font-bold text-indigo-800 dark:text-indigo-300">3. Reduce 最终结果</div>
            <div className="mt-2 space-y-1.5 font-mono text-xs">
              {[
                ['bird', 1],
                ['cat', 4],
                ['dog', 3],
              ].map(([w, c]) => (
                <div
                  key={w}
                  className="flex items-center justify-between rounded bg-white px-2.5 py-1.5 dark:bg-slate-900"
                >
                  <span>&lt;{w}, {c}&gt;</span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400">结果一致</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[10px] text-slate-500 dark:text-slate-400">
              注：Combiner 不改变 WordCount 最终结果，但能大幅降低带宽占用。
            </p>
          </div>
        </div>
      </div>

      {/* 实验 2：关系自然连接四步走 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            交互实验 2 · MapReduce 实现关系自然连接（R ⋈ S）
          </h4>
          <span className="text-[11px] text-slate-500">点击步骤查看键值演变</span>
        </div>

        <div className="grid gap-2 sm:grid-cols-4">
          {JOIN_STEPS.map((st, i) => (
            <button
              key={st.title}
              type="button"
              onClick={() => setJoinStep(i)}
              className={`rounded-xl border p-2.5 text-left text-xs transition ${
                joinStep === i
                  ? 'border-sky-400 bg-sky-50 dark:border-sky-600 dark:bg-sky-950/60'
                  : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60'
              }`}
            >
              <div className="font-mono text-[10px] font-bold text-sky-600 dark:text-sky-400">
                STEP {i + 1}
              </div>
              <div className="mt-0.5 line-clamp-2 font-semibold text-slate-800 dark:text-slate-200">
                {st.title.split('：')[0]}
              </div>
            </button>
          ))}
        </div>

        <div className="mt-3 rounded-xl bg-slate-50 p-4 text-xs dark:bg-slate-950/70">
          <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
            {joinStep < 3 ? <ArrowRight className="h-3.5 w-3.5 text-sky-500" /> : <ArrowDown className="h-3.5 w-3.5 text-emerald-500" />}
            {JOIN_STEPS[joinStep].title}
          </div>
          <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
            {JOIN_STEPS[joinStep].detail}
          </p>
        </div>
      </div>
    </div>
  );
};
