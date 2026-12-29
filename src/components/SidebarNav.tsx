import React, { useMemo, useState } from 'react';
import { CheckCircle2, GitCompareArrows, Home, Search, X } from 'lucide-react';
import { CHAPTERS, type AppRoute } from '../data/chapters';
import { GLOSSARY } from '../data/glossary';
import type { MasteryStatus } from '../hooks/useProgress';

interface SidebarNavProps {
  route: AppRoute;
  onNavigate: (r: AppRoute) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  collapsed: boolean;
  getStatus: (id: string) => MasteryStatus;
  getChapterWrongCount: (chapterId: string) => number;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  route,
  onNavigate,
  mobileOpen,
  onCloseMobile,
  collapsed,
  getStatus,
  getChapterWrongCount,
}) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CHAPTERS;
    return CHAPTERS.filter((c) => {
      const terms = GLOSSARY[c.id] ?? [];
      return (
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.shortTitle.toLowerCase().includes(q) ||
        c.examPoints.some((p) => p.label.toLowerCase().includes(q)) ||
        terms.some(
          (t) =>
            t.term.toLowerCase().includes(q) ||
            t.fullEn.toLowerCase().includes(q) ||
            t.zhMeaning.toLowerCase().includes(q)
        )
      );
    });
  }, [query]);

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-200 px-3 py-3 lg:hidden dark:border-slate-800">
        <span className="text-sm font-semibold text-slate-900 dark:text-white">章节目录</span>
        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜章节、考点或术语（如 SNN/DStream）"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-8 text-xs text-slate-800 outline-none transition focus:border-sky-400 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-500"
          />
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-2 pb-4">
        <button
          type="button"
          onClick={() => {
            onNavigate('hub');
            onCloseMobile();
          }}
          className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
            route === 'hub'
              ? 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
          }`}
        >
          <Home className="h-3.5 w-3.5 shrink-0" />
          复习总览 & 薄弱点诊断
        </button>

        <button
          type="button"
          onClick={() => {
            onNavigate('compare');
            onCloseMobile();
          }}
          className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
            route === 'compare'
              ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
          }`}
        >
          <GitCompareArrows className="h-3.5 w-3.5 shrink-0" />
          跨章节大对比中心
        </button>

        <div className="px-3 pt-3 pb-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
          期末 PPT 七大章节（45 考点）
        </div>

        {filtered.map((ch) => {
          const doneCount = ch.examPoints.filter((p) => getStatus(p.id) === 'done').length;
          const total = ch.examPoints.length;
          const wrongCount = getChapterWrongCount(ch.id);
          const isActive = route === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                onNavigate(ch.id);
                onCloseMobile();
              }}
              className={`group flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition ${
                isActive
                  ? 'bg-sky-100/80 text-sky-900 dark:bg-sky-950/70 dark:text-sky-200'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                    {ch.code}
                  </span>
                  {wrongCount > 0 && (
                    <span className="rounded bg-rose-100 px-1 py-0.5 font-mono text-[9px] font-bold text-rose-700 dark:bg-rose-950/70 dark:text-rose-300">
                      错{wrongCount}
                    </span>
                  )}
                </div>
                <div className="truncate text-xs font-medium">{ch.shortTitle}</div>
              </div>
              <span
                className={`inline-flex shrink-0 items-center gap-0.5 font-mono text-[10px] ${
                  doneCount === total
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {doneCount === total && <CheckCircle2 className="h-3 w-3" />}
                {doneCount}/{total}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      <aside
        className={`no-print hidden shrink-0 border-r border-slate-200 bg-white/80 backdrop-blur transition-all duration-200 lg:block dark:border-slate-800 dark:bg-slate-950/60 ${
          collapsed ? 'w-0 overflow-hidden border-r-0' : 'w-64'
        }`}
      >
        <div className="sticky top-14 h-[calc(100vh-3.5rem)] w-64">{content}</div>
      </aside>

      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full w-72 bg-white shadow-xl dark:bg-slate-950">
            {content}
          </aside>
        </div>
      )}
    </>
  );
};
