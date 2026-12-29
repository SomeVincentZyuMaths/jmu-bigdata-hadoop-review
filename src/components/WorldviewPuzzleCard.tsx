import React, { useState } from 'react';
import { ArrowRight, Boxes, ChevronDown, Compass, Library, PlaySquare } from 'lucide-react';
import type { AppRoute } from '../data/chapters';
import {
  APP_ROUTE_MAP,
  GLOBAL_PUZZLE_ROWS,
  WORLDVIEWS,
  type WorldviewKey,
} from '../data/analogies';
import { useWorldview } from '../hooks/useWorldview';

interface WorldviewPuzzleCardProps {
  onNavigate: (r: AppRoute) => void;
}

const ICONS: Record<WorldviewKey, React.FC<{ className?: string }>> = {
  library: Library,
  btube: PlaySquare,
  minecraft: Boxes,
};

export const WorldviewPuzzleCard: React.FC<WorldviewPuzzleCardProps> = ({ onNavigate }) => {
  const { worldview, setWorldview } = useWorldview();
  const [viewMode, setViewMode] = useState<'all' | WorldviewKey>('all');
  const [open, setOpen] = useState(true);

  const handlePickMode = (mode: 'all' | WorldviewKey) => {
    setViewMode(mode);
    if (mode !== 'all') {
      setWorldview(mode);
    }
    setOpen(true);
  };

  return (
    <section className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex min-w-0 flex-1 items-start gap-2.5 text-left"
        >
          <Compass className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
          <div>
            <h2 className="text-base font-bold text-slate-900 sm:text-lg dark:text-white">
              全书 7 章世界观全景拼图（一套系统的 7 个部门）
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              用「超级图书馆 / BTube 视频平台 / 科幻 MC 元宇宙」串起全书；切换你偏好的世界观会自动同步到每一章页首。
            </p>
          </div>
        </button>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => handlePickMode('all')}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              viewMode === 'all'
                ? 'bg-slate-900 text-white dark:bg-sky-600'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            三视角并排
          </button>
          {WORLDVIEWS.map((wv) => {
            const Icon = ICONS[wv.key];
            const active = viewMode === wv.key || (viewMode === 'all' && worldview === wv.key);
            return (
              <button
                key={wv.key}
                type="button"
                onClick={() => handlePickMode(wv.key)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  viewMode === wv.key
                    ? 'bg-indigo-600 text-white'
                    : active
                      ? 'border border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {wv.shortLabel}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? '折叠全景拼图' : '展开全景拼图'}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      </div>

      <div className="accordion-panel" data-open={open ? 'true' : 'false'}>
        <div className="accordion-inner">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-950/70 dark:text-slate-300">
                <tr>
                  <th className="w-32 px-5 py-3 font-semibold">章节 / 技术</th>
                  {(viewMode === 'all' || viewMode === 'library') && (
                    <th className="px-4 py-3 font-semibold text-amber-800 dark:text-amber-300">
                      超级图书馆（对比 C/数据结构）
                    </th>
                  )}
                  {(viewMode === 'all' || viewMode === 'btube') && (
                    <th className="px-4 py-3 font-semibold text-rose-800 dark:text-rose-300">
                      BTube 超大型视频平台
                    </th>
                  )}
                  {(viewMode === 'all' || viewMode === 'minecraft') && (
                    <th className="px-4 py-3 font-semibold text-emerald-800 dark:text-emerald-300">
                      科幻 MC 元宇宙（PlanetCraft）
                    </th>
                  )}
                  <th className="w-20 px-4 py-3 text-right font-semibold">进入</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {GLOBAL_PUZZLE_ROWS.map((row) => (
                  <tr
                    key={row.chapterId}
                    onClick={() => onNavigate(APP_ROUTE_MAP[row.chapterId])}
                    className="cursor-pointer transition hover:bg-sky-50/50 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-5 py-3">
                      <div className="font-mono text-[10px] font-semibold text-sky-600 dark:text-sky-400">
                        {row.code}
                      </div>
                      <div className="font-bold text-slate-900 dark:text-white">{row.tech}</div>
                    </td>
                    {(viewMode === 'all' || viewMode === 'library') && (
                      <td className="px-4 py-3 leading-relaxed text-slate-700 dark:text-slate-300">
                        {row.library}
                      </td>
                    )}
                    {(viewMode === 'all' || viewMode === 'btube') && (
                      <td className="px-4 py-3 leading-relaxed text-slate-700 dark:text-slate-300">
                        {row.btube}
                      </td>
                    )}
                    {(viewMode === 'all' || viewMode === 'minecraft') && (
                      <td className="px-4 py-3 leading-relaxed text-slate-700 dark:text-slate-300">
                        {row.minecraft}
                      </td>
                    )}
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center gap-0.5 font-semibold text-sky-600 dark:text-sky-400">
                        学习
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
