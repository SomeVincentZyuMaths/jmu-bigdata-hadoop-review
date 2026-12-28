import React from 'react';
import { Printer } from 'lucide-react';

interface NotebookCardProps {
  title: string;
  bullets: string[];
  nextHint?: string;
}

export const NotebookCard: React.FC<NotebookCardProps> = ({ title, bullets, nextHint }) => {
  return (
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
          <li key={idx} className="flex items-start gap-2.5">
            <span className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <span>{b}</span>
          </li>
        ))}
      </ul>

      {nextHint && (
        <p className="mt-4 border-t border-dashed border-slate-300 pt-2 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
          下一章预告：{nextHint}
        </p>
      )}
    </div>
  );
};
