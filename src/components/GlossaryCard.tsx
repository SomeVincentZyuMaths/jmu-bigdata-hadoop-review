import React, { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import type { GlossaryItem } from '../data/glossary';

interface GlossaryCardProps {
  items: GlossaryItem[];
  chapterLabel: string;
  recallMode?: boolean;
}

export const GlossaryCard: React.FC<GlossaryCardProps> = ({
  items,
  chapterLabel,
  recallMode = false,
}) => {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!recallMode) setRevealed({});
  }, [recallMode]);

  return (
    <div className="no-print rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300">
            <BookOpen className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              英文核心术语与缩写拆解
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {chapterLabel} 高频考点词汇防混卡
              {recallMode ? '（遮罩中：看英文点卡片揭晓中文）' : ''}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => {
          const isRev = !!revealed[item.term];
          return (
            <div
              key={item.term}
              onClick={() =>
                recallMode && setRevealed((p) => ({ ...p, [item.term]: !p[item.term] }))
              }
              className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-sm font-semibold text-sky-700 dark:text-sky-300">
                  {item.term}
                </span>
                <span
                  className={`text-xs font-medium text-slate-600 dark:text-slate-300 ${
                    recallMode ? 'recall-mask' : ''
                  }`}
                  data-revealed={isRev ? 'true' : 'false'}
                >
                  {item.zhMeaning}
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {item.fullEn}
              </p>
              {item.tip && (
                <p
                  className={`mt-2 border-t border-slate-200/70 pt-1.5 text-xs leading-relaxed text-amber-700 dark:border-slate-800 dark:text-amber-300/90 ${
                    recallMode ? 'recall-mask' : ''
                  }`}
                  data-revealed={isRev ? 'true' : 'false'}
                >
                  避坑：{item.tip}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
