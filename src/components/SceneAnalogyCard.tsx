import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Boxes,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Library,
  Lightbulb,
  PlaySquare,
  Terminal,
} from 'lucide-react';
import {
  CHAPTER_ANALOGIES,
  WORLDVIEWS,
  type ChapterId,
  type WorldviewKey,
} from '../data/analogies';
import type { StudyMode } from '../hooks/useStudyMode';
import { useWorldview } from '../hooks/useWorldview';

interface SceneAnalogyCardProps {
  chapterId: ChapterId;
  studyMode: StudyMode;
  fallbackTitle?: string;
  fallbackBody?: string;
}

const WORLDVIEW_ICONS: Record<WorldviewKey, React.FC<{ className?: string }>> = {
  library: Library,
  btube: PlaySquare,
  minecraft: Boxes,
};

const WORLDVIEW_STYLE: Record<
  WorldviewKey,
  {
    activePill: string;
    badge: string;
    border: string;
    tint: string;
  }
> = {
  library: {
    activePill: 'bg-amber-600 text-white shadow-xs',
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200',
    border: 'border-amber-200/80 dark:border-amber-900/50',
    tint: 'bg-amber-50/55 dark:bg-amber-950/20',
  },
  btube: {
    activePill: 'bg-rose-600 text-white shadow-xs',
    badge: 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200',
    border: 'border-rose-200/80 dark:border-rose-900/50',
    tint: 'bg-rose-50/50 dark:bg-rose-950/20',
  },
  minecraft: {
    activePill: 'bg-emerald-600 text-white shadow-xs',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
    border: 'border-emerald-200/80 dark:border-emerald-900/50',
    tint: 'bg-emerald-50/50 dark:bg-emerald-950/20',
  },
};

export const SceneAnalogyCard: React.FC<SceneAnalogyCardProps> = ({
  chapterId,
  studyMode,
  fallbackTitle,
  fallbackBody,
}) => {
  const { worldview, setWorldview } = useWorldview();
  const [open, setOpen] = useState(studyMode === 'novice');
  const [codeOpen, setCodeOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (studyMode === 'novice') setOpen(true);
    if (studyMode === 'oneliner') setOpen(false);
  }, [studyMode]);

  // 切换章节或世界观时，代码示范保持默认折叠
  useEffect(() => {
    setCodeOpen(false);
    setCopiedCode(false);
  }, [chapterId, worldview]);

  const data = CHAPTER_ANALOGIES[chapterId];
  if (!data) {
    if (!fallbackTitle || !fallbackBody) return null;
    return (
      <div className="no-print rounded-2xl border border-amber-200/80 bg-amber-50/60 p-4 text-sm dark:border-amber-900/50 dark:bg-amber-950/20">
        <div className="font-semibold text-amber-800 dark:text-amber-300">{fallbackTitle}</div>
        <p className="mt-1 text-slate-700 dark:text-slate-300">{fallbackBody}</p>
      </div>
    );
  }

  const activeScene = data.scenes[worldview];
  const style = WORLDVIEW_STYLE[worldview];

  const handleSelectWorldview = (key: WorldviewKey, e: React.MouseEvent) => {
    e.stopPropagation();
    setWorldview(key);
    setOpen(true);
  };

  return (
    <div className={`no-print overflow-hidden rounded-2xl border transition-colors ${style.border} ${style.tint}`}>
      {/* 顶栏：折叠标题 + 三世界观直切 Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex min-w-0 flex-1 items-center gap-2 text-left"
        >
          <Lightbulb className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <span className="truncate text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
            三世界观场景直觉：{activeScene.headline}
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="inline-flex rounded-xl bg-white/85 p-0.5 shadow-2xs ring-1 ring-slate-200/80 dark:bg-slate-900/80 dark:ring-slate-800">
            {WORLDVIEWS.map((wv) => {
              const Icon = WORLDVIEW_ICONS[wv.key];
              const isActive = worldview === wv.key;
              return (
                <button
                  key={wv.key}
                  type="button"
                  onClick={(e) => handleSelectWorldview(wv.key, e)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                    isActive
                      ? WORLDVIEW_STYLE[wv.key].activePill
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon className="h-3 w-3 shrink-0" />
                  <span>{wv.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? '收起场景类比' : '展开场景类比'}
            className="rounded-lg p-1 text-slate-500 transition hover:bg-white/70 dark:text-slate-400 dark:hover:bg-slate-800/70"
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* 展开内容区 */}
      <div className="accordion-panel" data-open={open ? 'true' : 'false'}>
        <div className="accordion-inner">
          <div className="space-y-3.5 border-t border-slate-200/60 px-4 py-4 dark:border-slate-800/70">
            {/* 场景引子 */}
            <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
              {activeScene.story}
            </p>

            {/* 考点 → 场景映射网格 */}
            <div className="grid gap-2.5 sm:grid-cols-2">
              {activeScene.mappings.map((m) => (
                <div
                  key={m.concept}
                  className="rounded-xl border border-white/90 bg-white/85 p-3 shadow-2xs dark:border-slate-800 dark:bg-slate-900/75"
                >
                  <span
                    className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-bold ${style.badge}`}
                  >
                    {m.concept}
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {m.role}
                  </p>
                </div>
              ))}
            </div>

            {/* 为什么不能用旧方案 */}
            <div className="flex items-start gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
              <div>
                <strong className="font-semibold text-slate-900 dark:text-white">
                  直击痛点（为什么旧方案扛不住）：
                </strong>
                {activeScene.whyNotOld}
              </div>
            </div>

            {/* 超级图书馆视角专属：C / 数据结构老熟人 → 本章新名词 */}
            {worldview === 'library' && data.cBridge.length > 0 && (
              <div className="overflow-hidden rounded-xl border border-amber-200/80 bg-white/90 dark:border-amber-900/50 dark:bg-slate-900/80">
                <div className="flex items-center gap-1.5 border-b border-amber-100 bg-amber-50/70 px-3.5 py-2 text-[11px] font-bold text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/40 dark:text-amber-200">
                  <Code2 className="h-3.5 w-3.5" />
                  大一大二 C / 数据结构老熟人 → 本章大数据新名词速通
                </div>
                <div className="divide-y divide-slate-100 text-xs dark:divide-slate-800">
                  {data.cBridge.map((row) => (
                    <div
                      key={row.oldConcept}
                      className="flex flex-wrap items-center gap-x-2 gap-y-1 px-3.5 py-2"
                    >
                      <span className="font-medium text-slate-600 dark:text-slate-400">
                        {row.oldConcept}
                      </span>
                      <ArrowRight className="h-3 w-3 shrink-0 text-amber-500" />
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {row.newConcept}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        （{row.diff}）
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 科幻 MC 视角专属：Java 代码 / 伪代码示范（默认折叠，点击展开） */}
            {activeScene.codeDemo && (
              <div className="overflow-hidden rounded-xl border border-emerald-200/80 bg-white/90 dark:border-emerald-900/60 dark:bg-slate-900/85">
                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5">
                  <button
                    type="button"
                    onClick={() => setCodeOpen((v) => !v)}
                    className="flex min-w-0 flex-1 items-center gap-2 text-left"
                  >
                    <Terminal className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {activeScene.codeDemo.lang}
                    </span>
                    <span className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
                      {activeScene.codeDemo.title}
                    </span>
                    <span className="hidden text-[11px] text-slate-400 sm:inline">
                      （{codeOpen ? '点击收起' : '默认折叠 · 点击展开代码示范'}）
                    </span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    {codeOpen && (
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await navigator.clipboard.writeText(activeScene.codeDemo!.code);
                            setCopiedCode(true);
                            setTimeout(() => setCopiedCode(false), 1600);
                          } catch {
                            // ignore clipboard errors
                          }
                        }}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {copiedCode ? (
                          <Check className="h-3 w-3 text-emerald-500" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                        {copiedCode ? '已复制' : '复制'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setCodeOpen((v) => !v)}
                      aria-label={codeOpen ? '折叠代码示范' : '展开代码示范'}
                      className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          codeOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div className="accordion-panel" data-open={codeOpen ? 'true' : 'false'}>
                  <div className="accordion-inner">
                    <div className="border-t border-emerald-100 bg-slate-950 p-3.5 dark:border-emerald-900/50">
                      <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-emerald-100">
                        <code>{activeScene.codeDemo.code}</code>
                      </pre>
                    </div>
                    <div className="border-t border-emerald-100 bg-emerald-50/60 px-3.5 py-2 text-[11px] leading-relaxed text-emerald-900 dark:border-emerald-900/40 dark:bg-emerald-950/30 dark:text-emerald-200">
                      <strong>代码解读：</strong>
                      {activeScene.codeDemo.explain}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
