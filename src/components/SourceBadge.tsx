import React from 'react';
import { BookMarked } from 'lucide-react';

interface SourceBadgeProps {
  source: string;
}

export const SourceBadge: React.FC<SourceBadgeProps> = ({ source }) => {
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-100/90 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
      <BookMarked className="h-2.5 w-2.5 shrink-0 text-sky-600 dark:text-sky-400" />
      {source}
    </span>
  );
};
