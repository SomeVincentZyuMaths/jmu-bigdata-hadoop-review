import React, { useState } from 'react';
import { AlertTriangle, ArrowDown, ArrowRight, Shuffle, ToggleLeft, ToggleRight } from 'lucide-react';
import { SourceBadge } from '../SourceBadge';

export const MapReduceLabs: React.FC = () => {
  const [taskMode, setTaskMode] = useState<'wordcount' | 'avg'>('wordcount');
  const [useCombiner, setUseCombiner] = useState(true);
  const [joinStep, setJoinStep] = useState(0);

  const mapOut1 = ['<cat, 1>', '<dog, 1>', '<cat, 1>', '<cat, 1>'];
  const mapOut2 = ['<dog, 1>', '<bird, 1>', '<dog, 1>', '<cat, 1>'];
  const combOut1 = ['<cat, 3>', '<dog, 1>'];
  const combOut2 = ['<dog, 2>', '<bird, 1>', '<cat, 1>'];
  const netCount = useCombiner ? combOut1.length + combOut2.length : mapOut1.length + mapOut2.length;

  // 教材 R(A,B) ⋈ S(B,C) 含一对多与无匹配键丢弃
  const JOIN_STEPS = [
    {
      title: '1. 原始两张表 R(A, B) 与 S(B, C)（含一对多 & 无匹配键 B=3）',
      detail:
        '表 R(A, B)：(a1, 1)、(a2, 1)、(a3, 3)\n表 S(B, C)：(1, c1)、(1, c2)、(2, c3)',
    },
    {
      title: '2. Map 阶段：以公共属性 B 为 Key，给 Value 打上表来源标签',
      detail:
        'R 输出：<1, (R, a1)>、<1, (R, a2)>、<3, (R, a3)>\nS 输出：<1, (S, c1)>、<1, (S, c2)>、<2, (S, c3)>',
    },
    {
      title: '3. Shuffle 阶段：相同连接键 B 自动汇集到同一 Reduce',
      detail:
        'Key=1 → [(R,a1), (R,a2), (S,c1), (S,c2)]\nKey=2 → [(S,c3)]   （缺少 R！）\nKey=3 → [(R,a3)]   （缺少 S！）',
    },
    {
      title: '4. Reduce 阶段：同键内 R 集合 × S 集合做笛卡尔积，单边键自动丢弃',
      detail:
        'Key=1 输出 2×2=4 条：(a1, 1, c1)、(a1, 1, c2)、(a2, 1, c1)、(a2, 1, c2)\nKey=2 与 Key=3 因只有单表记录，自然连接输出为空（自动丢弃）！',
    },
  ];

  return (
    <div className="space-y-6">
      {/* 真·交互实验 1：WordCount Combiner 开关 + 求平均值陷阱反例 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              真·交互实验 1 · WordCount Combiner 开关 & 「求平均值陷阱」反例验证
            </h4>
            <SourceBadge source="PPT S5 · 教材 Ch7 P25-P26" />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setTaskMode('wordcount')}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  taskMode === 'wordcount'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                WordCount（适用）
              </button>
              <button
                type="button"
                onClick={() => setTaskMode('avg')}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  taskMode === 'avg'
                    ? 'bg-white text-rose-700 shadow-xs dark:bg-rose-700 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                求平均值（反例陷阱!）
              </button>
            </div>

            <button
              type="button"
              onClick={() => setUseCombiner((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-semibold transition ${
                useCombiner
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {useCombiner ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
              Combiner：{useCombiner ? '开启' : '关闭'}
            </button>
          </div>
        </div>

        {taskMode === 'wordcount' ? (
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3 dark:border-sky-900 dark:bg-sky-950/30">
              <div className="text-xs font-bold text-sky-800 dark:text-sky-300">1. Map 阶段输出（8 条）</div>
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

            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-900 dark:bg-amber-950/30">
              <div className="flex items-center justify-between text-xs font-bold text-amber-800 dark:text-amber-300">
                <span>2. {useCombiner ? 'Combiner + Shuffle' : '直接 Shuffle 传输'}</span>
                <Shuffle className="h-3.5 w-3.5" />
              </div>
              <div className="mt-2 rounded bg-white p-2 font-mono text-[11px] dark:bg-slate-900">
                {useCombiner ? (
                  <div className="space-y-1.5">
                    <div className="text-[10px] text-emerald-600 dark:text-emerald-400">Split 1 本地合并：</div>
                    <div className="flex flex-wrap gap-1">
                      {combOut1.map((x) => (
                        <span key={x} className="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                          {x}
                        </span>
                      ))}
                    </div>
                    <div className="pt-1 text-[10px] text-emerald-600 dark:text-emerald-400">Split 2 本地合并：</div>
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
                    未启用 Combiner，全部 <strong>8 条</strong> 键值对跨网络发给 Reduce！
                  </p>
                )}
              </div>
              <div className="mt-2 flex items-center justify-between rounded-lg bg-amber-100/80 px-2.5 py-1 text-[11px] font-semibold text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
                <span>跨网络传输条目数</span>
                <span className="font-mono text-sm">{netCount} 条</span>
              </div>
            </div>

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
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400">结果完全一致 ✓</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 text-xs dark:border-rose-900/60 dark:bg-rose-950/20">
            <div className="flex items-center gap-1.5 font-bold text-rose-800 dark:text-rose-300">
              <AlertTriangle className="h-4 w-4" />
              数值反例：计算全局平均值 Avg([2, 4, 6])，正确值应为 (2+4+6)/3 = 4.0
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3 font-mono">
              <div className="rounded-lg bg-white p-3 dark:bg-slate-900">
                <div className="text-[11px] font-bold text-slate-500">原始分片数据</div>
                <div className="mt-1">Split 1: [2, 4]</div>
                <div>Split 2: [6]</div>
              </div>
              <div className="rounded-lg bg-white p-3 dark:bg-slate-900">
                <div className="text-[11px] font-bold text-slate-500">
                  {useCombiner ? '开启 Combiner (直接求局部均值)' : '关闭 Combiner (原样发送)'}
                </div>
                <div className="mt-1">
                  {useCombiner ? 'Split 1 → 3.0\nSplit 2 → 6.0' : '发送 [2, 4, 6]'}
                </div>
              </div>
              <div
                className={`rounded-lg p-3 font-bold ${
                  useCombiner
                    ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200'
                    : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                }`}
              >
                <div className="text-[11px]">Reduce 最终输出</div>
                <div className="mt-1 text-base">
                  {useCombiner ? '(3.0 + 6.0) / 2 = 4.5 ❌ 算错了！' : '(2 + 4 + 6) / 3 = 4.0 ✓ 正确'}
                </div>
              </div>
            </div>
            <p className="mt-2.5 text-[11px] text-slate-700 dark:text-slate-300">
              <strong>结论：</strong>平均值不满足结合律！若一定要用 Combiner 求平均，必须改传 <code>&lt;sum, count&gt;</code> 二元组在 Reduce 最后相除。
            </p>
          </div>
        )}
      </div>

      {/* 补齐重灾区：Map 端 + Reduce 端 Shuffle 完整机制 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            重灾区精讲 · Map 端 Shuffle 与 Reduce 端 Shuffle 全流程
          </h4>
          <SourceBadge source="PPT S5 · 教材 Ch7 P15-P18" />
        </div>
        <div className="grid gap-3 md:grid-cols-2 text-xs">
          <div className="rounded-xl border border-sky-200 bg-sky-50/40 p-4 space-y-1.5 dark:border-sky-900/60 dark:bg-sky-950/20">
            <div className="font-bold text-sky-800 dark:text-sky-300">Map 端 Shuffle（核心 4 步）</div>
            <p><strong>1. 环形内存缓冲区：</strong>Map 输出先写入默认 <strong>100 MB</strong> 环形缓冲区，达 <strong>80%</strong> 阈值触发后台溢写（Spill）。</p>
            <p><strong>2. 分区与排序：</strong>溢写前按目标 Reduce 编号分区（Partition），并在每个分区内按 Key 排序（Sort）。</p>
            <p><strong>3. 可选 Combine：</strong>若配置了 Combiner，对每个分区内的相同 Key 做本地归并压缩。</p>
            <p><strong>4. 合并（Merge）：</strong>Map 结束前将所有溢写小文件归并成一个大分区排序文件。</p>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 space-y-1.5 dark:border-indigo-900/60 dark:bg-indigo-950/20">
            <div className="font-bold text-indigo-800 dark:text-indigo-300">Reduce 端 Shuffle（核心 3 步）</div>
            <p><strong>1. 领取数据（Copy/Fetch）：</strong>Reduce 线程通过 HTTP 从各 Map 节点拉取属于自己分区的片段。</p>
            <p><strong>2. 归并排序（Merge/Sort）：</strong>内存缓冲区放不下时溢写磁盘，对来自多台 Map 的片段做多路归并排序。</p>
            <p><strong>3. 输入 Reduce：</strong>把相同 Key 的所有 Value 组装成 <code>&lt;K2, list(V2)&gt;</code> 送入用户重写的 <code>reduce()</code> 方法写出到 HDFS。</p>
          </div>
        </div>
      </div>

      {/* 实验 2：教材规范 R(A,B) ⋈ S(B,C) 关系自然连接 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              交互实验 2 · MapReduce 实现关系自然连接 R(A, B) ⋈ S(B, C)
            </h4>
            <SourceBadge source="PPT S5 · 教材 Ch7 P28-P29" />
          </div>
          <span className="text-[11px] text-slate-500">含一对多笛卡尔积与单边键丢弃</span>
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
          <pre className="mt-2 whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
            {JOIN_STEPS[joinStep].detail}
          </pre>
        </div>
      </div>
    </div>
  );
};
