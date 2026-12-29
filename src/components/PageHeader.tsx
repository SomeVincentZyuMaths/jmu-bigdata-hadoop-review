import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Circle,
  HelpCircle,
  Lightbulb,
  ListChecks,
} from 'lucide-react';
import type { ChapterMeta } from '../data/chapters';
import type { MasteryStatus } from '../hooks/useProgress';
import type { StudyMode } from '../hooks/useStudyMode';
import { SourceBadge } from './SourceBadge';
import { ChapterVideoBox } from './ChapterVideoBox';

interface PageHeaderProps {
  chapter: ChapterMeta;
  subtitle: string;
  analogyTitle: string;
  analogyBody: string;
  studyMode: StudyMode;
  onStudyModeChange: (m: StudyMode) => void;
  getStatus: (id: string) => MasteryStatus;
  cycleStatus: (id: string) => void;
  onBackHub: () => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  chapter,
  subtitle,
  analogyTitle,
  analogyBody,
  studyMode,
  onStudyModeChange,
  getStatus,
  cycleStatus,
  onBackHub,
}) => {
  const [openAnalogy, setOpenAnalogy] = useState(studyMode === 'novice');
  const [openChecklist, setOpenChecklist] = useState(false);

  useEffect(() => {
    if (studyMode === 'novice') setOpenAnalogy(true);
    if (studyMode === 'oneliner') setOpenAnalogy(false);
  }, [studyMode]);

  const doneCount = chapter.examPoints.filter((p) => getStatus(p.id) === 'done').length;
  const fuzzyCount = chapter.examPoints.filter((p) => getStatus(p.id) === 'fuzzy').length;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mb-8 space-y-4">
      <div className="no-print flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBackHub}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            返回总览
          </button>
          <span>/</span>
          <span className="font-semibold text-sky-600 dark:text-sky-400">{chapter.code}</span>
          <span>/</span>
          <span className="truncate">{chapter.shortTitle}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <SourceBadge source={chapter.pptSource} />
          <SourceBadge source={chapter.textbookSource} />
        </div>
      </div>

      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {chapter.code} · {chapter.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {subtitle}
        </p>
      </div>

      {/* 移动端三态切换条 */}
      <div className="no-print flex flex-wrap items-center gap-2 sm:hidden">
        {([
          ['novice', '小白通俗讲'],
          ['exam', '严谨教材口径'],
          ['oneliner', '考前一句话'],
        ] as const).map(([m, label]) => (
          <button
            key={m}
            type="button"
            onClick={() => onStudyModeChange(m)}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
              studyMode === m
                ? 'bg-sky-600 text-white'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 五板块锚点跳转条 */}
      <div className="no-print flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => scrollTo('sec-exam')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-800 transition hover:bg-sky-100 dark:border-sky-800/70 dark:bg-sky-950/50 dark:text-sky-200 dark:hover:bg-sky-900/60"
        >
          <span className="rounded bg-sky-600 px-1.5 py-0.5 font-mono text-[10px] text-white">01</span>
          想应试看这里
        </button>
        <button
          type="button"
          onClick={() => scrollTo('sec-quiz')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-200 dark:hover:bg-emerald-900/60"
        >
          <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] text-white">自测</span>
          随堂刷题
        </button>
        <button
          type="button"
          onClick={() => scrollTo('sec-industry')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100 dark:border-indigo-800/70 dark:bg-indigo-950/50 dark:text-indigo-200 dark:hover:bg-indigo-900/60"
        >
          <span className="rounded bg-indigo-600 px-1.5 py-0.5 font-mono text-[10px] text-white">02</span>
          真实工业与源码
        </button>
        <button
          type="button"
          onClick={() => scrollTo('sec-summary')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-200 dark:hover:bg-amber-900/60"
        >
          <span className="rounded bg-amber-600 px-1.5 py-0.5 font-mono text-[10px] text-white">03</span>
          总结与手写笔记
        </button>
        <button
          type="button"
          onClick={() => scrollTo('sec-ppt-qa')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-800 transition hover:bg-rose-100 dark:border-rose-800/70 dark:bg-rose-950/50 dark:text-rose-200 dark:hover:bg-rose-900/60"
        >
          <span className="rounded bg-rose-600 px-1.5 py-0.5 font-mono text-[10px] text-white">04</span>
          逐一答 PPT 题（{chapter.examPoints.length}）
        </button>
      </div>

      {/* 纯小白生活比喻 */}
      <div className="no-print overflow-hidden rounded-2xl border border-amber-200/80 bg-amber-50/60 dark:border-amber-900/50 dark:bg-amber-950/20">
        <button
          type="button"
          onClick={() => setOpenAnalogy((v) => !v)}
          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-amber-100/50 dark:hover:bg-amber-900/20"
        >
          <span className="flex items-center gap-2 text-xs font-semibold text-amber-800 sm:text-sm dark:text-amber-300">
            <Lightbulb className="h-4 w-4 shrink-0" />
            纯小白生活比喻：{analogyTitle}
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-amber-700 transition-transform duration-200 dark:text-amber-300 ${
              openAnalogy ? 'rotate-180' : ''
            }`}
          />
        </button>
        <div className="accordion-panel" data-open={openAnalogy ? 'true' : 'false'}>
          <div className="accordion-inner">
            <div className="border-t border-amber-200/60 px-4 py-3 text-sm leading-relaxed text-slate-700 dark:border-amber-900/40 dark:text-slate-300">
              {analogyBody}
            </div>
          </div>
        </div>
      </div>

      {/* 本章 Manim 讲解视频内嵌播放 */}
      <ChapterVideoBox title={`${chapter.code} · ${chapter.shortTitle}`} videoUrl={chapter.videoUrl} />

      {/* 章内同步考点打卡条 */}
      <div className="no-print overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60">
        <button
          type="button"
          onClick={() => setOpenChecklist((v) => !v)}
          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/50"
        >
          <span className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
            <ListChecks className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            本章 PPT 考点清单与实时打卡（已掌握 {doneCount}/{chapter.examPoints.length}
            {fuzzyCount > 0 ? ` · 模糊 ${fuzzyCount}` : ''}）
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
              openChecklist ? 'rotate-180' : ''
            }`}
          />
        </button>
        <div className="accordion-panel" data-open={openChecklist ? 'true' : 'false'}>
          <div className="accordion-inner">
            <div className="grid gap-2 border-t border-slate-100 p-3.5 sm:grid-cols-2 dark:border-slate-800">
              {chapter.examPoints.map((pt) => {
                const st = getStatus(pt.id);
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => cycleStatus(pt.id)}
                    className="flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-2.5 text-left transition hover:border-sky-300 dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    {st === 'done' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    ) : st === 'fuzzy' ? (
                      <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                    ) : (
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-xs leading-snug ${
                          st === 'done'
                            ? 'text-slate-500 line-through dark:text-slate-400'
                            : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {pt.label}
                      </div>
                      <div className="mt-1 font-mono text-[10px] text-slate-400">{pt.source}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
