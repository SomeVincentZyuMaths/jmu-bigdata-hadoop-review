import React from 'react';
import type { StudyMode } from '../hooks/useStudyMode';
import { SourceBadge } from './SourceBadge';

interface StudyModeCardProps {
  title: string;
  source: string;
  studyMode: StudyMode;
  novice: React.ReactNode;
  exam: React.ReactNode;
  oneliner: string;
}

export const StudyModeCard: React.FC<StudyModeCardProps> = ({
  title,
  source,
  studyMode,
  novice,
  exam,
  oneliner,
}) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h4>
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
              studyMode === 'novice'
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                : studyMode === 'oneliner'
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
            }`}
          >
            {studyMode === 'novice'
              ? '小白通俗讲'
              : studyMode === 'oneliner'
                ? '考前一句话'
                : '严谨教材口径'}
          </span>
          <SourceBadge source={source} />
        </div>
      </div>

      <div className="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
        {studyMode === 'novice' && novice}
        {studyMode === 'exam' && exam}
        {studyMode === 'oneliner' && (
          <p className="rounded-xl bg-amber-50/70 px-3 py-2 font-medium text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
            ⚡ {oneliner}
          </p>
        )}
      </div>
    </div>
  );
};
