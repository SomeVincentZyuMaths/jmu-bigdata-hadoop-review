import React, { useState } from 'react';
import { ArrowLeft, ChevronDown, Lightbulb } from 'lucide-react';

interface PageHeaderProps {
  chapterCode: string;
  title: string;
  subtitle: string;
  analogyTitle: string;
  analogyBody: string;
  onBackHub: () => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  chapterCode,
  title,
  subtitle,
  analogyTitle,
  analogyBody,
  onBackHub,
}) => {
  const [openAnalogy, setOpenAnalogy] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mb-8 space-y-4">
      <div className="no-print flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <button
          type="button"
          onClick={onBackHub}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          返回总览
        </button>
        <span>/</span>
        <span className="font-semibold text-sky-600 dark:text-sky-400">{chapterCode}</span>
        <span>/</span>
        <span className="truncate">{title}</span>
      </div>

      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {chapterCode} · {title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {subtitle}
        </p>
      </div>

      {/* 三板块锚点跳转条 */}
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
          onClick={() => scrollTo('sec-industry')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100 dark:border-indigo-800/70 dark:bg-indigo-950/50 dark:text-indigo-200 dark:hover:bg-indigo-900/60"
        >
          <span className="rounded bg-indigo-600 px-1.5 py-0.5 font-mono text-[10px] text-white">02</span>
          想学真实工业看这里
        </button>
        <button
          type="button"
          onClick={() => scrollTo('sec-summary')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-200 dark:hover:bg-amber-900/60"
        >
          <span className="rounded bg-amber-600 px-1.5 py-0.5 font-mono text-[10px] text-white">03</span>
          总结与手写笔记
        </button>
      </div>

      {/* 默认收起的纯小白生活比喻轻折叠 */}
      <div className="no-print overflow-hidden rounded-2xl border border-amber-200/80 bg-amber-50/60 dark:border-amber-900/50 dark:bg-amber-950/20">
        <button
          type="button"
          onClick={() => setOpenAnalogy((v) => !v)}
          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-amber-100/50 dark:hover:bg-amber-900/20"
        >
          <span className="flex items-center gap-2 text-xs font-semibold text-amber-800 sm:text-sm dark:text-amber-300">
            <Lightbulb className="h-4 w-4 shrink-0" />
            纯小白生活比喻（默认收起）：{analogyTitle}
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
    </div>
  );
};
