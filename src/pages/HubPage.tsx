import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Circle,
  Cpu,
  HelpCircle,
  Layers,
  Lock,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { CHAPTERS, type AppRoute } from '../data/chapters';
import type { MasteryStatus } from '../hooks/useProgress';

interface HubPageProps {
  onNavigate: (r: AppRoute) => void;
  getStatus: (id: string) => MasteryStatus;
  cycleStatus: (id: string) => void;
  resetAll: () => void;
}

export const HubPage: React.FC<HubPageProps> = ({
  onNavigate,
  getStatus,
  cycleStatus,
  resetAll,
}) => {
  const [filter, setFilter] = useState<'all' | 'fuzzy' | 'todo'>('all');

  const allPoints = useMemo(
    () =>
      CHAPTERS.flatMap((ch) =>
        ch.examPoints.map((pt) => ({ ...pt, chapter: ch }))
      ),
    []
  );

  const stats = useMemo(() => {
    let done = 0;
    let fuzzy = 0;
    for (const pt of allPoints) {
      const s = getStatus(pt.id);
      if (s === 'done') done += 1;
      else if (s === 'fuzzy') fuzzy += 1;
    }
    return {
      total: allPoints.length,
      done,
      fuzzy,
      todo: allPoints.length - done - fuzzy,
      pct: allPoints.length ? Math.round((done / allPoints.length) * 100) : 0,
    };
  }, [allPoints, getStatus]);

  const shownPoints = useMemo(() => {
    if (filter === 'all') return allPoints.filter((p) => p.chapter.ready);
    return allPoints.filter((p) => p.chapter.ready && getStatus(p.id) === filter);
  }, [allPoints, filter, getStatus]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-sky-50/60 to-indigo-50/70 p-8 shadow-sm sm:p-12 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/50">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-100/80 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" />
          依据《大数据复习PPT(1).pptx》与教材第 3 版定制 · 全 7 章已完成
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          大数据期末{' '}
          <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent dark:from-sky-400 dark:to-indigo-400">
            互动复习笔记
          </span>
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          采用 <strong>「01 想应试看这里」</strong> + <strong>「02 想学真实工业看这里（附 GitHub 源码）」</strong> +{' '}
          <strong>「03 总结与手写笔记」</strong> 三板块结构。完整覆盖概论、HDFS、HBase、NoSQL、MapReduce、Spark 与流计算全部 7 章交互实验。
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('ch01')}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
          >
            从第 1 章开始
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ch03')}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            直达 HDFS 实验室
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ch04')}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            直达 HBase 实验室
          </button>
        </div>

        {/* 三大特色卡 */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/80 bg-white/80 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
            <BookMarked className="h-5 w-5 text-sky-600 dark:text-sky-400" />
            <h3 className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
              应试与工业双视角
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              教材考 SNN 与三层寻址，工业界用 HA 与 Flink；分开写，考试不丢分、技术不过时。
            </p>
          </div>
          <div className="rounded-2xl border border-white/80 bg-white/80 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
            <Cpu className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
              可上手交互实验室
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              拖滑块看 HDFS 3 副本切分、单步播放 SNN 检查点、点单元格看 HBase 四维坐标。
            </p>
          </div>
          <div className="rounded-2xl border border-white/80 bg-white/80 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
            <Layers className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <h3 className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
              背诵遮罩 & 打印笔记
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              右上角一键开启模糊遮罩主动回忆，每章底部附横线纸速背笔记支持直接打印。
            </p>
          </div>
        </div>
      </section>

      {/* 章节索引网格 */}
      <section className="mt-10">
        <div className="mb-4 flex items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">课程章节索引</h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            已上线 {CHAPTERS.filter((c) => c.ready).length} / {CHAPTERS.length} 章（点击即可进入）
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CHAPTERS.map((ch) => {
            const doneCount = ch.examPoints.filter((p) => getStatus(p.id) === 'done').length;
            const total = ch.examPoints.length;
            return (
              <button
                key={ch.id}
                type="button"
                disabled={!ch.ready}
                onClick={() => ch.ready && onNavigate(ch.id)}
                className={`group flex flex-col rounded-2xl border p-5 text-left transition ${
                  ch.ready
                    ? 'border-slate-200 bg-white shadow-sm hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-700'
                    : 'cursor-not-allowed border-dashed border-slate-200 bg-slate-50/70 opacity-70 dark:border-slate-800 dark:bg-slate-900/30'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                      ch.ready
                        ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                        : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {ch.code}
                  </span>
                  {ch.ready ? (
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      已掌握 {doneCount}/{total}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      <Lock className="h-3 w-3" />
                      待制作
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  {ch.title}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {ch.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {ch.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                {ch.ready && (
                  <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-sky-600 transition group-hover:gap-2 dark:text-sky-400">
                    进入章节
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 全局考点掌握度打卡（存 localStorage） */}
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              已上线章节 · 考点通关打卡
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              点击条目即可在「未看 → 模糊 → 已掌握」间切换，进度自动保存在浏览器本地。
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold text-sky-600 dark:text-sky-400">
              {stats.done} / {stats.total} ({stats.pct}%)
            </span>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3 w-3" />
              重置
            </button>
          </div>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all duration-300"
            style={{ width: `${stats.pct}%` }}
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {([
            ['all', '全部已上线考点'],
            ['fuzzy', `只看模糊 (${stats.fuzzy})`],
            ['todo', '只看未看'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                filter === key
                  ? 'bg-slate-900 text-white dark:bg-sky-600'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {shownPoints.length === 0 ? (
            <div className="col-span-full rounded-xl bg-slate-50 py-6 text-center text-xs text-slate-500 dark:bg-slate-950/60">
              当前筛选下没有考点啦～
            </div>
          ) : (
            shownPoints.map((pt) => {
              const st = getStatus(pt.id);
              return (
                <button
                  key={pt.id}
                  type="button"
                  onClick={() => cycleStatus(pt.id)}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-left transition hover:border-sky-200 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-sky-800"
                >
                  {st === 'done' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  ) : st === 'fuzzy' ? (
                    <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  )}
                  <div className="min-w-0 flex-1">
                    <span className="mr-1.5 font-mono text-[10px] font-semibold text-sky-600 dark:text-sky-400">
                      {pt.chapter.code}
                    </span>
                    <span
                      className={`text-xs ${
                        st === 'done'
                          ? 'text-slate-500 line-through dark:text-slate-400'
                          : 'text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {pt.label}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};
