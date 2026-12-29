import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import type { GlossaryCategory, GlossaryItem } from '../data/glossary';

interface GlossaryCardProps {
  items: GlossaryItem[];
  chapterLabel: string;
  recallMode?: boolean;
}

const CATEGORY_META: Record<GlossaryCategory, { label: string; badge: string }> = {
  acronym: {
    label: '英文缩写',
    badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300',
  },
  component: {
    label: '核心组件',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
  },
  concept: {
    label: '机制/概念',
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
  },
};

export const GlossaryCard: React.FC<GlossaryCardProps> = ({
  items,
  chapterLabel,
  recallMode = false,
}) => {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [cat, setCat] = useState<'all' | GlossaryCategory>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!recallMode) setRevealed({});
  }, [recallMode]);

  const counts = useMemo(() => {
    let acronym = 0;
    let component = 0;
    let concept = 0;
    for (const it of items) {
      if (it.category === 'acronym') acronym += 1;
      else if (it.category === 'component') component += 1;
      else if (it.category === 'concept') concept += 1;
    }
    return { acronym, component, concept };
  }, [items]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (cat !== 'all' && it.category !== cat) return false;
      if (!q) return true;
      return (
        it.term.toLowerCase().includes(q) ||
        it.fullEn.toLowerCase().includes(q) ||
        it.zhMeaning.toLowerCase().includes(q) ||
        (it.breakdown ?? '').toLowerCase().includes(q) ||
        (it.example ?? '').toLowerCase().includes(q)
      );
    });
  }, [items, cat, query]);

  return (
    <div
      id="sec-glossary"
      className="no-print scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300">
            <BookOpen className="h-4.5 w-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 sm:text-base dark:text-slate-100">
              本章新出现专有名词 & 英文缩写拆解（{items.length} 词）
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {chapterLabel} 逐字母拆解英文全称 + 中文意思 + 实例
              {recallMode ? '（背诵遮罩中：看缩写点卡片揭晓中文）' : ''}
            </p>
          </div>
        </div>

        {/* 搜词框 */}
        <div className="relative w-full sm:w-56">
          <Search className="pointer-events-none absolute top-2 left-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜缩写或中文（如 ACID / ZK）"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-2.5 pl-8 text-xs text-slate-800 outline-none transition focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
      </div>

      {/* 分类筛选 Pills */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {([
          ['all', `全部 (${items.length})`],
          ['acronym', `英文缩写 (${counts.acronym})`],
          ['component', `核心组件 (${counts.component})`],
          ['concept', `机制/概念 (${counts.concept})`],
        ] as const).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setCat(key)}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
              cat === key
                ? 'bg-sky-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="rounded-xl bg-slate-50 py-6 text-center text-xs text-slate-500 dark:bg-slate-950/50">
          没有匹配到相关术语，试试清空搜索词或切回“全部”吧～
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {shown.map((item) => {
            const isRev = !!revealed[item.term];
            const meta = item.category ? CATEGORY_META[item.category] : null;
            return (
              <div
                key={item.term}
                onClick={() =>
                  recallMode && setRevealed((p) => ({ ...p, [item.term]: !p[item.term] }))
                }
                className={`rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition dark:border-slate-800 dark:bg-slate-950/60 ${
                  recallMode ? 'cursor-pointer hover:border-sky-400' : ''
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                      {item.term}
                    </span>
                    {meta && (
                      <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${meta.badge}`}>
                        {meta.label}
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-xs font-semibold text-slate-800 dark:text-slate-100 ${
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

                {item.breakdown && (
                  <p
                    className={`mt-1.5 rounded-lg bg-indigo-50/80 px-2.5 py-1.5 text-[11px] leading-relaxed text-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200 ${
                      recallMode ? 'recall-mask' : ''
                    }`}
                    data-revealed={isRev ? 'true' : 'false'}
                  >
                    <strong className="font-semibold">拆解：</strong>
                    {item.breakdown}
                  </p>
                )}

                {item.example && (
                  <p
                    className={`mt-1.5 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300 ${
                      recallMode ? 'recall-mask' : ''
                    }`}
                    data-revealed={isRev ? 'true' : 'false'}
                  >
                    <strong className="text-slate-900 dark:text-white">例子：</strong>
                    {item.example}
                  </p>
                )}

                {item.tip && (
                  <p
                    className={`mt-2 border-t border-slate-200/70 pt-1.5 text-[11px] leading-relaxed text-amber-700 dark:border-slate-800 dark:text-amber-300/90 ${
                      recallMode ? 'recall-mask' : ''
                    }`}
                    data-revealed={isRev ? 'true' : 'false'}
                  >
                    <strong>避坑：</strong>
                    {item.tip}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
