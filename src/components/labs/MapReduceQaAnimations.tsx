import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  HardDrive,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
} from 'lucide-react';

/* =========================================================================
 * Q2 专属动画：Map 与 Reduce 函数的输入、输出与处理过程（<K, V> 变形）
 * ========================================================================= */

const Q2_STEPS = [
  {
    idx: 0,
    short: '输入 <k1, v1>',
    title: '① TextInputFormat 把每行变成 <字节偏移量, 行文本>',
    desc: '高能提醒：k1 不是行号 1/2，而是这一行在文件里的“字节偏移量”！比如第一行 "cat dog cat\\n" 占 12 字节，所以下一行 k1 = 12。',
  },
  {
    idx: 1,
    short: 'Map 拆解',
    title: '② map() 并行拆词 → 输出 list(<k2, v2>)',
    desc: '两个 Map 互不干扰同时干活，每读到一个单词就吐出一张 <单词, 1> 词卡，一共吐出 6 张中间键值对。',
  },
  {
    idx: 2,
    short: 'Shuffle 分组',
    title: '③ Shuffle 自动把相同 Key 的卡片凑成一堆：<k2, list(v2)>',
    desc: '框架自动接管搬运与排序，把所有 "cat" 的 1 聚成列表 [1, 1, 1, 1]，所有 "dog" 的 1 聚成 [1, 1]。',
  },
  {
    idx: 3,
    short: 'Reduce 汇总',
    title: '④ reduce() 累加求和 → 输出最终 <k3, v3> 写回 HDFS',
    desc: '每个 Key 调用一次 reduce()，遍历列表累加得到 <"cat", 4> 与 <"dog", 2>，持久化保存为最终结果文件。',
  },
] as const;

export const MrQ2KvAnimation: React.FC = () => {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setStep((s) => (s + 1) % Q2_STEPS.length), 3200);
    return () => window.clearInterval(t);
  }, [playing]);

  const jump = (n: number) => {
    setPlaying(false);
    setStep((n + Q2_STEPS.length) % Q2_STEPS.length);
  };

  const cur = Q2_STEPS[step];

  return (
    <div className="no-print overflow-hidden rounded-2xl border border-indigo-200/90 bg-gradient-to-br from-indigo-50/70 via-white to-sky-50/55 shadow-xs dark:border-indigo-900/70 dark:from-indigo-950/35 dark:via-slate-900/85 dark:to-sky-950/25">
      {/* 顶栏 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100 px-4 py-2.5 dark:border-indigo-900/50">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <Sparkles className="h-3 w-3" />
            Q2 变形动画
          </span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
            看懂键值对 &lt;K, V&gt; 在 Map → Shuffle → Reduce 里怎么一路变身
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => jump(step - 1)}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <SkipBack className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? '暂停' : '自动播放'}
          </button>
          <button
            type="button"
            onClick={() => jump(step + 1)}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setPlaying(true);
            }}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* 步骤条 */}
      <div className="flex flex-wrap gap-1.5 border-b border-indigo-100/80 bg-white/70 px-4 py-2 dark:border-indigo-900/40 dark:bg-slate-950/40">
        {Q2_STEPS.map((s) => (
          <button
            key={s.idx}
            type="button"
            onClick={() => jump(s.idx)}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
              step === s.idx
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-indigo-100 dark:bg-slate-800 dark:text-slate-400'
            }`}
          >
            {s.idx + 1}. {s.short}
          </button>
        ))}
      </div>

      <div className="space-y-3 p-4">
        <div className="rounded-xl border border-indigo-200/70 bg-white/90 px-3.5 py-2.5 dark:border-indigo-900/50 dark:bg-slate-950/60">
          <div className="text-xs font-bold text-indigo-800 sm:text-sm dark:text-indigo-300">
            {cur.title}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {cur.desc}
          </p>
        </div>

        {/* 4 栏流转舞台 */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. Input */}
          <div
            className={`rounded-xl border-2 p-3 transition-all duration-500 ${
              step === 0
                ? 'scale-[1.02] border-sky-500 bg-sky-50 shadow-md ring-2 ring-sky-300/60 dark:bg-sky-950/45'
                : 'border-slate-200 bg-white/80 opacity-65 dark:border-slate-800 dark:bg-slate-950/50'
            }`}
          >
            <div className="mb-2 font-mono text-[10px] font-bold text-sky-700 dark:text-sky-300">
              INPUT &lt;k1, v1&gt;
            </div>
            <div className="space-y-1.5 font-mono text-[11px]">
              <div className="rounded-lg bg-white p-2 shadow-2xs dark:bg-slate-900">
                <span className="font-bold text-amber-600">&lt;0,</span>{' '}
                <span className="text-slate-800 dark:text-slate-200">&quot;cat dog cat&quot;&gt;</span>
              </div>
              <div className="rounded-lg bg-white p-2 shadow-2xs dark:bg-slate-900">
                <span className="font-bold text-amber-600">&lt;12,</span>{' '}
                <span className="text-slate-800 dark:text-slate-200">&quot;dog cat cat&quot;&gt;</span>
              </div>
            </div>
            <div className="mt-2 text-[10px] text-slate-500">k1 = 字节偏移量（不是行号!）</div>
          </div>

          {/* 2. Map Output */}
          <div
            className={`rounded-xl border-2 p-3 transition-all duration-500 ${
              step === 1
                ? 'scale-[1.02] border-emerald-500 bg-emerald-50 shadow-md ring-2 ring-emerald-300/60 dark:bg-emerald-950/45'
                : 'border-slate-200 bg-white/80 opacity-65 dark:border-slate-800 dark:bg-slate-950/50'
            }`}
          >
            <div className="mb-2 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
              MAP → list&lt;k2, v2&gt;
            </div>
            <div className="flex flex-wrap gap-1 font-mono text-[10px]">
              <span className="rounded bg-sky-100 px-1.5 py-0.5 font-bold text-sky-800 dark:bg-sky-900/70 dark:text-sky-200">
                &lt;cat, 1&gt;
              </span>
              <span className="rounded bg-purple-100 px-1.5 py-0.5 font-bold text-purple-800 dark:bg-purple-900/70 dark:text-purple-200">
                &lt;dog, 1&gt;
              </span>
              <span className="rounded bg-sky-100 px-1.5 py-0.5 font-bold text-sky-800 dark:bg-sky-900/70 dark:text-sky-200">
                &lt;cat, 1&gt;
              </span>
              <span className="w-full border-t border-dashed border-slate-200 dark:border-slate-700" />
              <span className="rounded bg-purple-100 px-1.5 py-0.5 font-bold text-purple-800 dark:bg-purple-900/70 dark:text-purple-200">
                &lt;dog, 1&gt;
              </span>
              <span className="rounded bg-sky-100 px-1.5 py-0.5 font-bold text-sky-800 dark:bg-sky-900/70 dark:text-sky-200">
                &lt;cat, 1&gt;
              </span>
              <span className="rounded bg-sky-100 px-1.5 py-0.5 font-bold text-sky-800 dark:bg-sky-900/70 dark:text-sky-200">
                &lt;cat, 1&gt;
              </span>
            </div>
            <div className="mt-2 text-[10px] text-slate-500">两行并行拆出 6 张词卡</div>
          </div>

          {/* 3. Shuffle Grouped */}
          <div
            className={`rounded-xl border-2 p-3 transition-all duration-500 ${
              step === 2
                ? 'scale-[1.02] border-amber-500 bg-amber-50 shadow-md ring-2 ring-amber-300/60 dark:bg-amber-950/45'
                : 'border-slate-200 bg-white/80 opacity-65 dark:border-slate-800 dark:bg-slate-950/50'
            }`}
          >
            <div className="mb-2 font-mono text-[10px] font-bold text-amber-700 dark:text-amber-300">
              SHUFFLE &lt;k2, list(v2)&gt;
            </div>
            <div className="space-y-1.5 font-mono text-[11px]">
              <div className="rounded-lg bg-sky-100/90 px-2 py-1.5 font-bold text-sky-900 dark:bg-sky-950/80 dark:text-sky-200">
                &lt;cat, [1, 1, 1, 1]&gt;
              </div>
              <div className="rounded-lg bg-purple-100/90 px-2 py-1.5 font-bold text-purple-900 dark:bg-purple-950/80 dark:text-purple-200">
                &lt;dog, [1, 1]&gt;
              </div>
            </div>
            <div className="mt-2 text-[10px] text-slate-500">同键自动排好序聚在一起</div>
          </div>

          {/* 4. Reduce Output */}
          <div
            className={`rounded-xl border-2 p-3 transition-all duration-500 ${
              step === 3
                ? 'scale-[1.02] border-rose-500 bg-rose-50 shadow-md ring-2 ring-rose-300/60 dark:bg-rose-950/45'
                : 'border-slate-200 bg-white/80 opacity-65 dark:border-slate-800 dark:bg-slate-950/50'
            }`}
          >
            <div className="mb-2 font-mono text-[10px] font-bold text-rose-700 dark:text-rose-300">
              REDUCE → &lt;k3, v3&gt;
            </div>
            <div className="space-y-1.5 font-mono text-[11px]">
              <div className="rounded-lg bg-sky-600 px-2 py-1.5 font-bold text-white shadow-2xs">
                &lt;cat, 4&gt;
              </div>
              <div className="rounded-lg bg-purple-600 px-2 py-1.5 font-bold text-white shadow-2xs">
                &lt;dog, 2&gt;
              </div>
            </div>
            <div className="mt-2 text-[10px] text-slate-500">累加后写入 HDFS 成果文件</div>
          </div>
        </div>

        {/* 底部签名速记公式 */}
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl bg-slate-100/80 px-3 py-2 font-mono text-[11px] dark:bg-slate-900/80">
          <span className={step === 1 ? 'font-bold text-emerald-700 dark:text-emerald-300' : 'text-slate-600 dark:text-slate-400'}>
            map(&lt;k1,v1&gt;) → list&lt;k2,v2&gt;
          </span>
          <ArrowRight className="h-3 w-3 text-slate-400" />
          <span className={step === 2 ? 'font-bold text-amber-700 dark:text-amber-300' : 'text-slate-600 dark:text-slate-400'}>
            Shuffle 分组
          </span>
          <ArrowRight className="h-3 w-3 text-slate-400" />
          <span className={step === 3 ? 'font-bold text-rose-700 dark:text-rose-300' : 'text-slate-600 dark:text-slate-400'}>
            reduce(&lt;k2,list(v2)&gt;) → list&lt;k3,v3&gt;
          </span>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
 * Q3 专属动画：MapReduce 完整工作流程（重点演示双端 Shuffle 与 80% 溢写）
 * ========================================================================= */

const Q3_STEPS = [
  {
    idx: 0,
    short: 'Split 分片',
    title: '① InputSplit 逻辑切分：每个 Split 分配 1 个 Map 任务',
    desc: '输入大文件先逻辑切成 Split 0 与 Split 1（通常和 HDFS 块大小对齐），调度器就近在存数据的节点启动 Map 0 / Map 1。',
    fillPct: 0,
  },
  {
    idx: 1,
    short: 'Map 映射',
    title: '② Map 阶段：并行执行 map() 吐出中间键值对',
    desc: 'Map 0 和 Map 1 各自解析本分片数据，输出并不直接写死硬盘，而是准备送入默认 100MB 的环形内存缓冲区。',
    fillPct: 35,
  },
  {
    idx: 2,
    short: '80% 溢写',
    title: '③ Map 端 Shuffle（核心）：100MB 缓冲区满 80% 触发溢写（Spill）！',
    desc: '水位线冲到 80MB（80%）时后台线程立刻把内存里的那一段刷到本地磁盘，同时剩下 20% 空间还能继续接新 Map 输出不卡顿！',
    fillPct: 82,
  },
  {
    idx: 3,
    short: '分区排序合并',
    title: '④ Map 端 Shuffle 收尾：Partition → Sort → (可选 Combine) → Merge',
    desc: '溢写前先按 Hash(key)%R 分区、分区内按 Key 排序；若开 Combiner 则先本地把 <cat,1><cat,1> 合为 <cat,2>；最后 Merge 成 1 个大文件。',
    fillPct: 100,
  },
  {
    idx: 4,
    short: 'HTTP 拉取归并',
    title: '⑤ Reduce 端 Shuffle：HTTP Copy 拉取各 Map 分区 + 多路归并排序',
    desc: 'Reduce 0 用 HTTP 从 Map 0、Map 1 把属于自己分区编号的数据全拉过来（cat），Reduce 1 拉走另一分区（dog），再多路归并成有序组。',
    fillPct: 100,
  },
  {
    idx: 5,
    short: 'Reduce 写回',
    title: '⑥ Reduce 阶段：调用 reduce() 汇总并写回 HDFS',
    desc: '每个 Reduce 把自己分到的 Key 组汇总完，写出 part-r-00000（cat 4）与 part-r-00001（dog 2）持久化保存进 HDFS！',
    fillPct: 100,
  },
] as const;

export const MrQ3WorkflowAnimation: React.FC = () => {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [useCombiner, setUseCombiner] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setStep((s) => (s + 1) % Q3_STEPS.length), 3400);
    return () => window.clearInterval(t);
  }, [playing]);

  const jump = (n: number) => {
    setPlaying(false);
    setStep((n + Q3_STEPS.length) % Q3_STEPS.length);
  };

  const cur = Q3_STEPS[step];

  return (
    <div className="no-print overflow-hidden rounded-2xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/65 via-white to-amber-50/50 shadow-xs dark:border-emerald-900/70 dark:from-emerald-950/30 dark:via-slate-900/85 dark:to-amber-950/20">
      {/* 顶栏 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-100 px-4 py-2.5 dark:border-emerald-900/50">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <Sparkles className="h-3 w-3" />
            Q3 流程动画
          </span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
            MapReduce 全链路与「双端 Shuffle + 80% 溢写」动态演示
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => jump(step - 1)}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <SkipBack className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? '暂停' : '自动播放'}
          </button>
          <button
            type="button"
            onClick={() => jump(step + 1)}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setPlaying(true);
            }}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* 步骤时间轴 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-100/80 bg-white/70 px-4 py-2 dark:border-emerald-900/40 dark:bg-slate-950/40">
        <div className="flex flex-wrap gap-1.5">
          {Q3_STEPS.map((s) => (
            <button
              key={s.idx}
              type="button"
              onClick={() => jump(s.idx)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                step === s.idx
                  ? 'bg-emerald-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-emerald-100 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              {s.idx + 1}. {s.short}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setUseCombiner((v) => !v)}
          className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
            useCombiner
              ? 'bg-amber-500 text-white'
              : 'border border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          {useCombiner ? 'Combiner：开启' : 'Combiner：关闭'}
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div className="rounded-xl border border-emerald-200/70 bg-white/90 px-3.5 py-2.5 dark:border-emerald-900/50 dark:bg-slate-950/60">
          <div className="text-xs font-bold text-emerald-800 sm:text-sm dark:text-emerald-300">
            {cur.title}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {cur.desc}
          </p>
        </div>

        {/* 流水线 4 大区域 */}
        <div className="grid gap-2.5 lg:grid-cols-[1fr_1.4fr_1.1fr_0.9fr]">
          {/* Split + Map */}
          <div
            className={`rounded-xl border-2 p-3 transition-all duration-500 ${
              step <= 1
                ? 'border-sky-500 bg-sky-50/80 shadow-md dark:bg-sky-950/35'
                : 'border-slate-200 bg-white/80 opacity-75 dark:border-slate-800 dark:bg-slate-950/50'
            }`}
          >
            <div className="mb-2 font-mono text-[10px] font-bold text-sky-700 dark:text-sky-300">
              1. SPLIT + MAP
            </div>
            <div className="space-y-1.5 text-[11px]">
              <div className="rounded-lg border border-sky-200 bg-white px-2.5 py-1.5 dark:border-sky-900 dark:bg-slate-900">
                <strong>Split 0</strong> → <code>Map 0</code>
                <div className="font-mono text-[10px] text-slate-500">cat, dog, cat</div>
              </div>
              <div className="rounded-lg border border-sky-200 bg-white px-2.5 py-1.5 dark:border-sky-900 dark:bg-slate-900">
                <strong>Split 1</strong> → <code>Map 1</code>
                <div className="font-mono text-[10px] text-slate-500">dog, cat, cat</div>
              </div>
            </div>
          </div>

          {/* Map-side Shuffle（含 100MB 80% 溢写水位条） */}
          <div
            className={`rounded-xl border-2 p-3 transition-all duration-500 ${
              step === 2 || step === 3
                ? 'border-amber-500 bg-amber-50/85 shadow-md ring-2 ring-amber-300/60 dark:bg-amber-950/35'
                : 'border-slate-200 bg-white/80 opacity-75 dark:border-slate-800 dark:bg-slate-950/50'
            }`}
          >
            <div className="mb-2 flex items-center justify-between gap-1 font-mono text-[10px] font-bold text-amber-800 dark:text-amber-300">
              <span>2. MAP 端 SHUFFLE</span>
              <span>{cur.fillPct}%</span>
            </div>

            {/* 100MB 缓冲区进度条 + 80% 红线 */}
            <div className="relative h-5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className={`h-full transition-all duration-700 ${
                  cur.fillPct >= 80 ? 'bg-amber-500' : 'bg-sky-500'
                }`}
                style={{ width: `${cur.fillPct}%` }}
              />
              {/* 80% 溢写阈值线 */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-rose-600"
                style={{ left: '80%' }}
                title="80% 溢写阈值"
              />
              <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold text-slate-900 dark:text-white">
                100MB 环形缓冲区（80% 溢写）
              </span>
            </div>

            <div className="mt-2 rounded-lg bg-white/90 px-2.5 py-1.5 font-mono text-[10px] text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              {useCombiner ? (
                <>
                  <span className="font-bold text-emerald-600">Combine 后：</span>
                  &lt;cat,2&gt; &lt;dog,1&gt; | &lt;cat,2&gt; &lt;dog,1&gt;
                </>
              ) : (
                <>
                  <span className="font-bold text-rose-600">未 Combine：</span>
                  &lt;cat,1&gt;&lt;cat,1&gt;&lt;dog,1&gt; | &lt;cat,1&gt;&lt;cat,1&gt;&lt;dog,1&gt;
                </>
              )}
            </div>
            <div className="mt-1.5 text-[10px] text-slate-500">
              步骤：分区(P0/P1) → 排序 → Combine → Merge 成大文件
            </div>
          </div>

          {/* Reduce-side Shuffle */}
          <div
            className={`rounded-xl border-2 p-3 transition-all duration-500 ${
              step === 4
                ? 'border-purple-500 bg-purple-50/85 shadow-md ring-2 ring-purple-300/60 dark:bg-purple-950/35'
                : 'border-slate-200 bg-white/80 opacity-75 dark:border-slate-800 dark:bg-slate-950/50'
            }`}
          >
            <div className="mb-2 font-mono text-[10px] font-bold text-purple-800 dark:text-purple-300">
              3. REDUCE 端 SHUFFLE
            </div>
            <div className="space-y-1.5 font-mono text-[10px]">
              <div className="rounded-lg bg-sky-100/90 px-2 py-1.5 text-sky-900 dark:bg-sky-950/70 dark:text-sky-200">
                <strong>R0 HTTP 拉 P0：</strong>
                {useCombiner ? '<cat, [2, 2]>' : '<cat, [1,1,1,1]>'}
              </div>
              <div className="rounded-lg bg-purple-100/90 px-2 py-1.5 text-purple-900 dark:bg-purple-950/70 dark:text-purple-200">
                <strong>R1 HTTP 拉 P1：</strong>
                {useCombiner ? '<dog, [1, 1]>' : '<dog, [1, 1]>'}
              </div>
            </div>
            <div className="mt-1.5 text-[10px] text-slate-500">
              Copy 拉取后做多路归并排序并分组
            </div>
          </div>

          {/* Reduce -> HDFS */}
          <div
            className={`rounded-xl border-2 p-3 transition-all duration-500 ${
              step === 5
                ? 'border-emerald-500 bg-emerald-50/85 shadow-md ring-2 ring-emerald-300/60 dark:bg-emerald-950/35'
                : 'border-slate-200 bg-white/80 opacity-75 dark:border-slate-800 dark:bg-slate-950/50'
            }`}
          >
            <div className="mb-2 flex items-center gap-1 font-mono text-[10px] font-bold text-emerald-800 dark:text-emerald-300">
              <HardDrive className="h-3 w-3" />
              4. REDUCE → HDFS
            </div>
            <div className="space-y-1.5 font-mono text-[10px]">
              <div className="rounded-lg bg-sky-600 px-2 py-1.5 font-bold text-white">
                part-0: cat 4
              </div>
              <div className="rounded-lg bg-purple-600 px-2 py-1.5 font-bold text-white">
                part-1: dog 2
              </div>
            </div>
            <div className="mt-1.5 text-[10px] text-slate-500">
              最终结果写回 HDFS 永久保存
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
 * Q6 专属动画：MapReduce 关系自然连接 R(A,B) ⋈ S(B,C)
 * 支持一键切换「学生表⋈社团表（生活例）」与「R(A,B)⋈S(B,C)（试卷原版）」
 * ========================================================================= */

const Q6_STEPS = [
  {
    idx: 0,
    short: '两张原始表',
    title: '① 两张独立表可能存在不同机器上，先找公共连接列 B',
    desc: '自然连接（⋈）就是把两张表里“公共列 B 值相同”的行拼在一起！等价于 SQL 里的 SELECT * FROM R INNER JOIN S ON R.B = S.B。',
  },
  {
    idx: 1,
    short: 'Map 打标签',
    title: '② Map 阶段：以公共列 B 为 Key，Value 必须贴上表名标签 "R" / "S"！',
    desc: '如果不贴标签，等 Shuffle 把所有数据倒进同一个框里，Reduce 根本分不清哪条来自 R 表、哪条来自 S 表！',
  },
  {
    idx: 2,
    short: 'Shuffle 归堆',
    title: '③ Shuffle 跨网线：把两张表里 Key(B) 相同的记录全拉到同一台 Reduce',
    desc: '不管它来自哪台机器，只要 B=1 就全送进同一堆！同时 B=2（只有 R）和 B=3（只有 S）也各自被归成一堆。',
  },
  {
    idx: 3,
    short: 'Reduce 配对',
    title: '④ Reduce 阶段：拆出 listR 与 listS 做笛卡尔积，缺一边自动丢弃！',
    desc: 'Key=1 时 listR 有 2 条、listS 有 2 条 → 两层 for 循环输出 2×2 = 4 条完整连接结果；Key=2 缺 S、Key=3 缺 R → 直接忽略不输出。',
  },
] as const;

const JOIN_DATASETS = {
  club: {
    tab: '学生 ⋈ 社团（秒懂例子）',
    rTitle: 'R 表（节点 A）：学生报名表 (姓名, 社团ID)',
    sTitle: 'S 表（节点 B）：社团信息表 (社团ID, 社团名)',
    keyName: '社团ID',
    rRows: [
      { a: '张三', b: '1' },
      { a: '李四', b: '1' },
      { a: '王五', b: '2' },
    ],
    sRows: [
      { b: '1', c: '编程社' },
      { b: '1', c: 'ACM分部' },
      { b: '3', c: '街舞社' },
    ],
    drop2: '王五报了 2 号社团，但 S 表没 2 号社团（缺 S → 丢弃！）',
    drop3: '3 号街舞社在 S 表里，但 R 表没人报名（缺 R → 丢弃！）',
  },
  abstract: {
    tab: 'R(A,B) ⋈ S(B,C)（试卷原版）',
    rTitle: 'R 表（节点 A）：关系 R(A, B)',
    sTitle: 'S 表（节点 B）：关系 S(B, C)',
    keyName: '公共属性 B',
    rRows: [
      { a: 'a1', b: '1' },
      { a: 'a2', b: '1' },
      { a: 'a3', b: '2' },
    ],
    sRows: [
      { b: '1', c: 'c1' },
      { b: '1', c: 'c2' },
      { b: '3', c: 'c3' },
    ],
    drop2: 'listR=[a3], listS=[]（缺 S → 忽略丢弃！）',
    drop3: 'listR=[], listS=[c3]（缺 R → 忽略丢弃！）',
  },
} as const;

export const MrQ6JoinAnimation: React.FC = () => {
  const [dsKey, setDsKey] = useState<'club' | 'abstract'>('club');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setStep((s) => (s + 1) % Q6_STEPS.length), 3600);
    return () => window.clearInterval(t);
  }, [playing]);

  const jump = (n: number) => {
    setPlaying(false);
    setStep((n + Q6_STEPS.length) % Q6_STEPS.length);
  };

  const cur = Q6_STEPS[step];
  const ds = JOIN_DATASETS[dsKey];
  const matchedR = ds.rRows.filter((r) => r.b === '1');
  const matchedS = ds.sRows.filter((s) => s.b === '1');
  const pairs = matchedR.flatMap((r) => matchedS.map((s) => `(${r.a}, ${r.b}, ${s.c})`));

  return (
    <div className="no-print overflow-hidden rounded-2xl border border-purple-200/90 bg-gradient-to-br from-purple-50/65 via-white to-sky-50/55 shadow-xs dark:border-purple-900/70 dark:from-purple-950/30 dark:via-slate-900/85 dark:to-sky-950/20">
      {/* 顶栏 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-100 px-4 py-2.5 dark:border-purple-900/50">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-purple-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <Sparkles className="h-3 w-3" />
            Q6 自然连接动画
          </span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
            用「学生表 ⋈ 社团表」4 步看懂打标签 + 笛卡尔积配对
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => jump(step - 1)}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <SkipBack className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg bg-purple-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-purple-700"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? '暂停' : '自动播放'}
          </button>
          <button
            type="button"
            onClick={() => jump(step + 1)}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setPlaying(true);
            }}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* 步骤条 + 例子切换 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-100/80 bg-white/70 px-4 py-2 dark:border-purple-900/40 dark:bg-slate-950/40">
        <div className="flex flex-wrap gap-1.5">
          {Q6_STEPS.map((s) => (
            <button
              key={s.idx}
              type="button"
              onClick={() => jump(s.idx)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                step === s.idx
                  ? 'bg-purple-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-purple-100 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              {s.idx + 1}. {s.short}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-[11px] dark:bg-slate-800">
          {(['club', 'abstract'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setDsKey(k)}
              className={`rounded-md px-2 py-0.5 font-semibold transition ${
                dsKey === k
                  ? 'bg-white text-purple-700 shadow-2xs dark:bg-slate-700 dark:text-purple-200'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {JOIN_DATASETS[k].tab}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div className="rounded-xl border border-purple-200/70 bg-white/90 px-3.5 py-2.5 dark:border-purple-900/50 dark:bg-slate-950/60">
          <div className="text-xs font-bold text-purple-800 sm:text-sm dark:text-purple-300">
            {cur.title}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {cur.desc}
          </p>
        </div>

        {/* 动画舞台 */}
        {step <= 1 ? (
          <div className="grid gap-3 md:grid-cols-2">
            {/* R 表 / Map R */}
            <div className="rounded-xl border-2 border-sky-300 bg-sky-50/50 p-3 dark:border-sky-800 dark:bg-sky-950/25">
              <div className="mb-2 text-[11px] font-bold text-sky-900 dark:text-sky-200">
                {ds.rTitle}
              </div>
              <div className="space-y-1.5 font-mono text-[11px]">
                {ds.rRows.map((row) => (
                  <div
                    key={`${row.a}-${row.b}`}
                    className="flex items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 shadow-2xs dark:bg-slate-900"
                  >
                    <span>
                      ({row.a}, <strong className="text-amber-600">{row.b}</strong>)
                    </span>
                    {step === 1 && (
                      <span className="inline-flex items-center gap-1 font-bold text-sky-700 dark:text-sky-300">
                        <ArrowRight className="h-3 w-3" />
                        &lt;<span className="text-amber-600">{row.b}</span>, (&quot;R&quot;, {row.a})&gt;
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* S 表 / Map S */}
            <div className="rounded-xl border-2 border-emerald-300 bg-emerald-50/50 p-3 dark:border-emerald-800 dark:bg-emerald-950/25">
              <div className="mb-2 text-[11px] font-bold text-emerald-900 dark:text-emerald-200">
                {ds.sTitle}
              </div>
              <div className="space-y-1.5 font-mono text-[11px]">
                {ds.sRows.map((row) => (
                  <div
                    key={`${row.b}-${row.c}`}
                    className="flex items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 shadow-2xs dark:bg-slate-900"
                  >
                    <span>
                      (<strong className="text-amber-600">{row.b}</strong>, {row.c})
                    </span>
                    {step === 1 && (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-300">
                        <ArrowRight className="h-3 w-3" />
                        &lt;<span className="text-amber-600">{row.b}</span>, (&quot;S&quot;, {row.c})&gt;
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-2.5 md:grid-cols-3">
            {/* Key = 1 (匹配成功) */}
            <div
              className={`rounded-xl border-2 p-3 transition-all ${
                step === 3
                  ? 'border-emerald-500 bg-emerald-50/75 shadow-md ring-2 ring-emerald-300/60 dark:bg-emerald-950/35'
                  : 'border-amber-400 bg-amber-50/60 dark:bg-amber-950/25'
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-1 text-[11px] font-bold">
                <span className="text-amber-800 dark:text-amber-300">
                  {ds.keyName} = 1
                </span>
                <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] text-white">
                  {step === 3 ? '2×2 = 4 条' : 'R/S 都齐!'}
                </span>
              </div>
              <div className="space-y-1 font-mono text-[10px]">
                <div className="rounded bg-sky-100/90 px-2 py-1 text-sky-900 dark:bg-sky-950/80 dark:text-sky-200">
                  listR = [{matchedR.map((r) => r.a).join(', ')}]
                </div>
                <div className="rounded bg-emerald-100/90 px-2 py-1 text-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-200">
                  listS = [{matchedS.map((s) => s.c).join(', ')}]
                </div>
              </div>
              {step === 3 && (
                <div className="mt-2 space-y-1 border-t border-emerald-200/80 pt-2 font-mono text-[10px] font-bold text-emerald-900 dark:border-emerald-800 dark:text-emerald-200">
                  {pairs.map((p) => (
                    <div key={p} className="rounded bg-white/90 px-2 py-0.5 dark:bg-slate-900">
                      ✓ {p}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Key = 2 (缺 S) */}
            <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-3 opacity-80 dark:border-slate-700 dark:bg-slate-900/50">
              <div className="mb-2 flex items-center justify-between gap-1 text-[11px] font-bold">
                <span className="text-slate-600 dark:text-slate-300">{ds.keyName} = 2</span>
                {step === 3 && (
                  <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                    丢弃!
                  </span>
                )}
              </div>
              <div className="space-y-1 font-mono text-[10px]">
                <div className="rounded bg-sky-100/80 px-2 py-1 text-sky-900 dark:bg-sky-950/60 dark:text-sky-200">
                  listR = [{ds.rRows[2].a}]
                </div>
                <div className="rounded bg-rose-50 px-2 py-1 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300">
                  listS = []（空）
                </div>
              </div>
              <p className="mt-2 text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">
                {ds.drop2}
              </p>
            </div>

            {/* Key = 3 (缺 R) */}
            <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-3 opacity-80 dark:border-slate-700 dark:bg-slate-900/50">
              <div className="mb-2 flex items-center justify-between gap-1 text-[11px] font-bold">
                <span className="text-slate-600 dark:text-slate-300">{ds.keyName} = 3</span>
                {step === 3 && (
                  <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                    丢弃!
                  </span>
                )}
              </div>
              <div className="space-y-1 font-mono text-[10px]">
                <div className="rounded bg-rose-50 px-2 py-1 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300">
                  listR = []（空）
                </div>
                <div className="rounded bg-emerald-100/80 px-2 py-1 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200">
                  listS = [{ds.sRows[2].c}]
                </div>
              </div>
              <p className="mt-2 text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">
                {ds.drop3}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
