import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Circle,
  Cpu,
  ExternalLink,
  GitCompareArrows,
  HelpCircle,
  Layers,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { ALL_EXAM_POINTS, CHAPTERS, type AppRoute } from '../data/chapters';
import { QUIZZES } from '../data/quizzes';
import type { MasteryStatus } from '../hooks/useProgress';
import type { QuizRecord } from '../hooks/useQuizStore';
import { WorldviewPuzzleCard } from '../components/WorldviewPuzzleCard';

interface HubPageProps {
  onNavigate: (r: AppRoute) => void;
  getStatus: (id: string) => MasteryStatus;
  cycleStatus: (id: string) => void;
  resetAll: () => void;
  quizRecords: Record<string, QuizRecord>;
  getChapterQuizStats: (chapterId: string) => {
    total: number;
    answered: number;
    correct: number;
    wrong: number;
    accuracy: number;
  };
  resetAllQuizzes: () => void;
}

export const HubPage: React.FC<HubPageProps> = ({
  onNavigate,
  getStatus,
  cycleStatus,
  resetAll,
  quizRecords,
  getChapterQuizStats,
  resetAllQuizzes,
}) => {
  const [filter, setFilter] = useState<'all' | 'fuzzy' | 'todo'>('all');

  const stats = useMemo(() => {
    let done = 0;
    let fuzzy = 0;
    for (const pt of ALL_EXAM_POINTS) {
      const s = getStatus(pt.id);
      if (s === 'done') done += 1;
      else if (s === 'fuzzy') fuzzy += 1;
    }
    let quizAnswered = 0;
    let quizCorrect = 0;
    let quizWrong = 0;
    for (const q of QUIZZES) {
      const r = quizRecords[q.id];
      if (!r) continue;
      if (typeof r.correct === 'boolean') {
        quizAnswered += 1;
        if (r.correct) quizCorrect += 1;
      }
      if (r.flaggedWrong || r.correct === false) quizWrong += 1;
    }
    return {
      total: ALL_EXAM_POINTS.length,
      done,
      fuzzy,
      todo: ALL_EXAM_POINTS.length - done - fuzzy,
      pct: ALL_EXAM_POINTS.length ? Math.round((done / ALL_EXAM_POINTS.length) * 100) : 0,
      quizTotal: QUIZZES.length,
      quizAnswered,
      quizCorrect,
      quizWrong,
    };
  }, [getStatus, quizRecords]);

  const weakChapters = useMemo(() => {
    return CHAPTERS.map((ch) => {
      const fuzzyCnt = ch.examPoints.filter((p) => getStatus(p.id) === 'fuzzy').length;
      const qst = getChapterQuizStats(ch.id);
      return { ch, fuzzyCnt, wrongCnt: qst.wrong, score: fuzzyCnt * 2 + qst.wrong * 3 };
    })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);
  }, [getStatus, getChapterQuizStats]);

  const shownPoints = useMemo(() => {
    if (filter === 'all') return ALL_EXAM_POINTS;
    return ALL_EXAM_POINTS.filter((p) => getStatus(p.id) === filter);
  }, [filter, getStatus]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-sky-50/60 to-indigo-50/70 p-8 shadow-sm sm:p-10 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/50">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-100/80 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" />
          v2.0 冲刺版 · 45 条 PPT 考点 100% 覆盖 + 49 道随堂自测题 + 7 章动画视频
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          大数据期末{' '}
          <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent dark:from-sky-400 dark:to-indigo-400">
            全闭环冲刺复习站
          </span>
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          支持<strong>「小白通俗讲 / 严谨教材口径 / 考前一句话」</strong>三态视角切换、真动手交互模拟器、全站<strong>背诵遮罩</strong>、
          <strong>49 题错题本</strong>、<strong>精准课件页码溯源</strong>、<strong>真实 GitHub 开源源码</strong>及内嵌 <strong>Manim + TTS 动画视频</strong>。
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('ch01')}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
          >
            从第 1 章开刷
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('compare')}
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-300 bg-indigo-50 px-5 py-2.5 text-sm font-semibold text-indigo-800 transition hover:bg-indigo-100 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-200"
          >
            <GitCompareArrows className="h-4 w-4" />
            跨章节大对比中心
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ch09')}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            直达 Spark / Stage 实验室
          </button>
        </div>

        {/* 顶层统计仪表盘 */}
        <div className="mt-8 grid gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-white/80 bg-white/85 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] font-medium text-slate-500">PPT 考点掌握度</div>
            <div className="mt-1 font-mono text-2xl font-bold text-sky-600 dark:text-sky-400">
              {stats.done}/{stats.total}
            </div>
            <div className="mt-1 text-[11px] text-slate-500">完成率 {stats.pct}% · 模糊 {stats.fuzzy}</div>
          </div>
          <div className="rounded-2xl border border-white/80 bg-white/85 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] font-medium text-slate-500">随堂刷题进度</div>
            <div className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {stats.quizAnswered}/{stats.quizTotal}
            </div>
            <div className="mt-1 text-[11px] text-slate-500">
              答对 {stats.quizCorrect} · 正确率{' '}
              {stats.quizAnswered ? Math.round((stats.quizCorrect / stats.quizAnswered) * 100) : 0}%
            </div>
          </div>
          <div className="rounded-2xl border border-white/80 bg-white/85 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] font-medium text-slate-500">待消灭错题</div>
            <div className="mt-1 font-mono text-2xl font-bold text-rose-600 dark:text-rose-400">
              {stats.quizWrong}
            </div>
            <div className="mt-1 text-[11px] text-slate-500">答错自动入错题并标模糊</div>
          </div>
          <div className="rounded-2xl border border-white/80 bg-white/85 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
              <Cpu className="h-3.5 w-3.5 text-indigo-500" />
              全站特色能力
            </div>
            <div className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-200">
              三态视角 + 全站遮罩 + 内嵌动画视频 + GitHub 源码溯源
            </div>
          </div>
        </div>
      </section>

      {/* 薄弱点诊断面板（有错题或模糊项时高亮提示） */}
      {weakChapters.length > 0 && (
        <section className="mt-6 rounded-2xl border border-amber-300/80 bg-amber-50/70 p-5 dark:border-amber-800/70 dark:bg-amber-950/25">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-900 dark:text-amber-200">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            薄弱章节自动诊断（优先突击这里！）
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {weakChapters.map(({ ch, fuzzyCnt, wrongCnt }) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => onNavigate(ch.id)}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-xs transition hover:border-amber-400 dark:border-amber-900 dark:bg-slate-900 dark:text-slate-100"
              >
                <span>{ch.code} · {ch.shortTitle}</span>
                {wrongCnt > 0 && (
                  <span className="rounded bg-rose-100 px-1.5 py-0.5 font-mono text-[10px] text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                    错 {wrongCnt} 题
                  </span>
                )}
                {fuzzyCnt > 0 && (
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                    模糊 {fuzzyCnt} 点
                  </span>
                )}
                <ArrowRight className="h-3.5 w-3.5 text-sky-600" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 7 章索引网格（带双进度条） */}
      <section className="mt-10">
        <div className="mb-4 flex items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">课程章节索引（7 章全覆盖）</h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            点击进入各章实验、视频、自测与速背纸
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CHAPTERS.map((ch) => {
            const doneCount = ch.examPoints.filter((p) => getStatus(p.id) === 'done').length;
            const total = ch.examPoints.length;
            const pct = Math.round((doneCount / total) * 100);
            const qst = getChapterQuizStats(ch.id);

            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onNavigate(ch.id)}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-700"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="rounded-md bg-sky-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                    {ch.code}
                  </span>
                  <div className="flex items-center gap-1.5 font-mono text-[11px]">
                    {qst.wrong > 0 && (
                      <span className="rounded bg-rose-100 px-1.5 py-0.5 font-bold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                        错{qst.wrong}
                      </span>
                    )}
                    <span className="text-slate-500 dark:text-slate-400">
                      考点 {doneCount}/{total}
                    </span>
                  </div>
                </div>

                <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  {ch.title}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {ch.summary}
                </p>

                {/* 双维度可视化条 */}
                <div className="mt-3 w-full space-y-1.5">
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>考点掌握 {pct}%</span>
                    <span>
                      刷题 {qst.answered}/{qst.total}
                      {qst.answered > 0 ? ` (正确率 ${qst.accuracy}%)` : ''}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {ch.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="font-mono text-[10px] text-slate-400">{ch.pptSource}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-sky-600 transition group-hover:gap-2 dark:text-sky-400">
                    进入学习
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 全书 7 章世界观全景拼图 */}
      <WorldviewPuzzleCard onNavigate={onNavigate} />

      {/* 45 条全量 PPT 考点通关打卡（支持一键直达章节） */}
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <BookMarked className="h-5 w-5 text-sky-600" />
              全量 45 条 PPT 考点通关打卡
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              点击左侧图标切换「未看 → 模糊 → 已掌握」，点击右侧箭头直达对应章节复习！
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold text-sky-600 dark:text-sky-400">
              {stats.done} / {stats.total} ({stats.pct}%)
            </span>
            <button
              type="button"
              onClick={() => {
                if (window.confirm('确认清空全部 45 条考点打卡和 49 道刷题/错题记录吗？')) {
                  resetAll();
                  resetAllQuizzes();
                }
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3 w-3" />
              重置进度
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
            ['all', `全部考点 (${stats.total})`],
            ['fuzzy', `只看模糊 (${stats.fuzzy})`],
            ['todo', `只看未看 (${stats.todo})`],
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
                <div
                  key={pt.id}
                  className="flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3 transition hover:border-sky-200 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-sky-800"
                >
                  <button
                    type="button"
                    onClick={() => cycleStatus(pt.id)}
                    className="mt-0.5 shrink-0"
                    title="点击切换掌握状态"
                  >
                    {st === 'done' ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    ) : st === 'fuzzy' ? (
                      <HelpCircle className="h-4 w-4 text-amber-500" />
                    ) : (
                      <Circle className="h-4 w-4 text-slate-400" />
                    )}
                  </button>
                  <div
                    onClick={() => cycleStatus(pt.id)}
                    className="min-w-0 flex-1 cursor-pointer"
                  >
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
                    <div className="mt-1 font-mono text-[10px] text-slate-400">{pt.source}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(pt.chapter.id)}
                    title={`去学习 ${pt.chapter.code}`}
                    className="shrink-0 rounded-lg p-1 text-slate-400 transition hover:bg-sky-50 hover:text-sky-600 dark:hover:bg-sky-950"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-800">
          <Layers className="h-4 w-4 text-indigo-500" />
          所有打卡进度、刷题记录、错题本与三态视角均自动保存在本地 <code>localStorage</code>，刷新不丢失。
        </div>
      </section>
    </div>
  );
};
