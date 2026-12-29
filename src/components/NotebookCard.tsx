import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, GitCompareArrows, Printer } from 'lucide-react';
import type { AppRoute } from '../data/chapters';

interface NotebookCardProps {
  title: string;
  bullets: string[];
  recallMode?: boolean;
  prevChapter?: { route: AppRoute; label: string };
  nextChapter?: { route: AppRoute; label: string };
  onNavigate?: (r: AppRoute) => void;
}

export const NotebookCard: React.FC<NotebookCardProps> = ({
  title,
  bullets,
  recallMode = false,
  prevChapter,
  nextChapter,
  onNavigate,
}) => {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (!recallMode) setRevealed({});
  }, [recallMode]);

  return (
    <div className="space-y-4">
      <div className="notebook-paper rounded-2xl border border-slate-300/80 p-6 shadow-sm dark:border-slate-700">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-300/60 pb-2 dark:border-slate-700">
          <div>
            <span className="text-[11px] font-semibold tracking-wider text-amber-700 uppercase dark:text-amber-300">
              Handwritten Note · 考前速背纸
            </span>
            <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">{title}</h4>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Printer className="h-3.5 w-3.5" />
            打印 / 存 PDF
          </button>
        </div>

        <ul className="space-y-1 text-sm leading-[32px] text-slate-800 dark:text-slate-200">
          {bullets.map((b, idx) => (
            <li
              key={idx}
              onClick={() =>
                recallMode && setRevealed((p) => ({ ...p, [idx]: !p[idx] }))
              }
              className="flex items-start gap-2.5"
            >
              <span className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span
                className={recallMode ? 'recall-mask' : ''}
                data-revealed={revealed[idx] ? 'true' : 'false'}
              >
                {b}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {onNavigate && (
        <div className="no-print flex flex-wrap items-center justify-between gap-2">
          {prevChapter ? (
            <button
              type="button"
              onClick={() => onNavigate(prevChapter.route)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              上一章：{prevChapter.label}
            </button>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={() => onNavigate('compare')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200"
          >
            <GitCompareArrows className="h-3.5 w-3.5" />
            跨章节大对比中心
          </button>

          {nextChapter ? (
            <button
              type="button"
              onClick={() => onNavigate(nextChapter.route)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-700"
            >
              下一章：{nextChapter.label}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('hub')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              全 7 章完结 · 回首页查薄弱点
            </button>
          )}
        </div>
      )}
    </div>
  );
};
