import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Copy,
  FileText,
  Filter,
  HelpCircle,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import type { AppRoute, ChapterMeta } from '../data/chapters';
import { PPT_QA_BY_CHAPTER, type ChapterId } from '../data/pptQa';
import type { MasteryStatus } from '../hooks/useProgress';
import type { StudyMode } from '../hooks/useStudyMode';
import { SourceBadge } from './SourceBadge';

interface PptQaSectionProps {
  chapter: ChapterMeta;
  recallMode: boolean;
  studyMode: StudyMode;
  getStatus: (id: string) => MasteryStatus;
  cycleStatus: (id: string) => void;
  prevChapter?: { route: AppRoute; label: string };
  nextChapter?: { route: AppRoute; label: string };
  onNavigate: (r: AppRoute) => void;
  /** 可选：针对某道题嵌入的专属交互动画或图解 */
  itemWidgets?: Record<string, React.ReactNode>;
}

export const PptQaSection: React.FC<PptQaSectionProps> = ({
  chapter,
  recallMode,
  studyMode,
  getStatus,
  cycleStatus,
  prevChapter,
  nextChapter,
  onNavigate,
  itemWidgets,
}) => {
  const items = PPT_QA_BY_CHAPTER[chapter.id as ChapterId] ?? [];
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  // 关闭全局背诵遮罩时自动重置单题揭晓状态，避免下次开启仍残留明文
  useEffect(() => {
    if (!recallMode) {
      setRevealedIds({});
    }
  }, [recallMode]);

  const doneCount = items.filter((it) => getStatus(it.id) === 'done').length;
  const visibleItems = onlyUnmastered
    ? items.filter((it) => getStatus(it.id) !== 'done')
    : items;

  const allCollapsed =
    visibleItems.length > 0 && visibleItems.every((it) => Boolean(collapsedIds[it.id]));

  const toggleAllCollapse = () => {
    if (allCollapsed) {
      setCollapsedIds({});
    } else {
      const next: Record<string, boolean> = {};
      items.forEach((it) => {
        next[it.id] = true;
      });
      setCollapsedIds(next);
    }
  };

  const toggleCard = (id: string) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleReveal = (id: string) => {
    if (!recallMode) return;
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyOne = async (id: string, index: number, question: string, answer: string) => {
    try {
      await navigator.clipboard.writeText(`${chapter.code} PPT 第 ${index} 题：${question}\n\n${answer}`);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleCopyAll = async () => {
    const md = [
      `# ${chapter.code} · ${chapter.title}（${chapter.pptSource} 逐题解答）`,
      '',
      ...items.map(
        (it) =>
          `## ${it.index}. ${it.pptQuestion}\n> 一句话速记：${it.oneLiner}\n> 采分关键词：${it.keywords.join(' / ')}\n\n${it.answer}\n`
      ),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(md);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section id="sec-ppt-qa" className="mt-12 scroll-mt-20 space-y-5">
      {/* 板块标题与操作工具条 */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-lg bg-rose-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
              04
            </span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              逐一回答 PPT 复习要点
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
              <FileText className="h-3.5 w-3.5" />
              {chapter.pptSource} · 共 {items.length} 题
            </span>
          </div>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            严格按老师复习 PPT 原文顺序 1:1 逐条作答；点击每题右侧状态按钮可与本章考点进度实时同步（已掌握{' '}
            <strong className="text-emerald-600 dark:text-emerald-400">
              {doneCount}/{items.length}
            </strong>
            ）。
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setOnlyUnmastered((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
              onlyUnmastered
                ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Filter className="h-3.5 w-3.5" />
            {onlyUnmastered ? '显示全部题' : '只看未掌握'}
          </button>

          <button
            type="button"
            onClick={toggleAllCollapse}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${allCollapsed ? '-rotate-90' : ''}`}
            />
            {allCollapsed ? '全部展开' : '全部折叠'}
          </button>

          <button
            type="button"
            onClick={handleCopyAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 dark:border-rose-800/70 dark:bg-rose-950/50 dark:text-rose-200 dark:hover:bg-rose-900/60"
          >
            {copiedAll ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copiedAll ? '已复制本章全部解答' : '复制本章全部 PPT 问答'}
          </button>
        </div>
      </div>

      {/* 未掌握筛选为空时的提示 */}
      {visibleItems.length === 0 ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center dark:border-emerald-900/60 dark:bg-emerald-950/30">
          <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-200">
            太棒了！本章 {items.length} 道 PPT 原题你已全部标记为“已掌握”。
          </p>
          <button
            type="button"
            onClick={() => setOnlyUnmastered(false)}
            className="mt-2.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
          >
            查看全部 {items.length} 道题
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleItems.map((item) => {
            const status = getStatus(item.id);
            const isCollapsed = Boolean(collapsedIds[item.id]);
            const isRevealed = Boolean(revealedIds[item.id]);

            return (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-rose-200 dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-rose-900/70"
              >
                {/* 题头 */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-4 py-3.5 sm:px-5 dark:border-slate-800 dark:bg-slate-950/50">
                  <button
                    type="button"
                    onClick={() => toggleCard(item.id)}
                    className="flex min-w-0 flex-1 items-start gap-3 text-left"
                  >
                    <span className="mt-0.5 inline-flex h-6 shrink-0 items-center justify-center rounded-lg bg-rose-600 px-2 font-mono text-xs font-bold text-white">
                      Q{item.index}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold leading-snug text-slate-900 sm:text-[15px] dark:text-white">
                        {item.pptQuestion}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <SourceBadge source={item.source} />
                      </div>
                    </div>
                  </button>

                  <div className="no-print flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => cycleStatus(item.id)}
                      title="点击切换掌握状态（未学 → 模糊 → 已掌握），自动同步全站进度"
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                        status === 'done'
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : status === 'fuzzy'
                            ? 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                      }`}
                    >
                      {status === 'done' ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      ) : status === 'fuzzy' ? (
                        <HelpCircle className="h-3.5 w-3.5 text-amber-500" />
                      ) : (
                        <Circle className="h-3.5 w-3.5 text-slate-400" />
                      )}
                      {status === 'done' ? '已掌握' : status === 'fuzzy' ? '模糊' : '未打卡'}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopyOne(item.id, item.index, item.pptQuestion, item.answer)
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      {copiedId === item.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedId === item.id ? '已复制' : '复制'}
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleCard(item.id)}
                      aria-label={isCollapsed ? '展开答案' : '折叠答案'}
                      className="rounded-lg border border-slate-200 bg-white p-1 text-slate-500 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isCollapsed ? '-rotate-90' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* 答案正文区 */}
                {!isCollapsed && (
                  <div className="space-y-3.5 p-4 sm:p-5">
                    {/* 采分关键词 */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                        采分关键词：
                      </span>
                      {item.keywords.map((kw) => (
                        <span
                          key={kw}
                          onClick={() => toggleReveal(item.id)}
                          className={`rounded-md bg-amber-100/80 px-2 py-0.5 text-[11px] font-medium text-amber-900 dark:bg-amber-950/60 dark:text-amber-200 ${
                            recallMode ? 'recall-mask' : ''
                          }`}
                          data-revealed={isRevealed ? 'true' : 'false'}
                        >
                          {kw}
                        </span>
                      ))}
                    </div>

                    {/* 该题专属交互动画 / 图解 */}
                    {itemWidgets?.[item.id]}

                    {/* 小白直觉提示（novice 模式醒目展示，exam 模式轻量化辅助） */}
                    {studyMode === 'novice' && (
                      <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-200">
                        <span className="inline-flex items-center gap-1 font-bold text-amber-800 dark:text-amber-300">
                          <Lightbulb className="h-3.5 w-3.5" />
                          小白直觉理解：
                        </span>
                        <span className="ml-1">{item.noviceHint}</span>
                      </div>
                    )}

                    {/* 考前一句话速记 */}
                    <div
                      onClick={() => toggleReveal(item.id)}
                      title={recallMode ? '背诵遮罩中：点击揭晓 / 重新隐藏' : undefined}
                      className={`rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                        studyMode === 'oneliner'
                          ? 'border-emerald-300 bg-emerald-50/80 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/35 dark:text-emerald-100'
                          : 'border-sky-200/70 bg-sky-50/60 text-sky-950 dark:border-sky-900/50 dark:bg-sky-950/25 dark:text-sky-100'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1 font-bold ${
                          studyMode === 'oneliner'
                            ? 'text-emerald-800 dark:text-emerald-300'
                            : 'text-sky-800 dark:text-sky-300'
                        }`}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        一句话速记：
                      </span>
                      <span
                        className={`ml-1 font-medium ${recallMode ? 'recall-mask' : ''}`}
                        data-revealed={isRevealed ? 'true' : 'false'}
                      >
                        {item.oneLiner}
                      </span>
                    </div>

                    {/* 完整卷面标准答案（oneliner 模式下可按需展开，其他模式直接展示） */}
                    {studyMode === 'oneliner' ? (
                      <details className="group rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                        <summary className="cursor-pointer text-xs font-semibold text-slate-600 select-none hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200">
                          展开完整卷面标准答案
                        </summary>
                        <div
                          onClick={() => toggleReveal(item.id)}
                          className="mt-2.5 border-t border-slate-200 pt-2.5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300"
                        >
                          <div
                            className={`whitespace-pre-line ${recallMode ? 'recall-mask' : ''}`}
                            data-revealed={isRevealed ? 'true' : 'false'}
                          >
                            {item.answer}
                          </div>
                        </div>
                      </details>
                    ) : (
                      <div
                        onClick={() => toggleReveal(item.id)}
                        title={recallMode ? '背诵遮罩中：点击揭晓 / 重新隐藏' : undefined}
                        className="rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:bg-slate-950/60 dark:text-slate-300"
                      >
                        <div
                          className={`whitespace-pre-line ${recallMode ? 'recall-mask' : ''}`}
                          data-revealed={isRevealed ? 'true' : 'false'}
                        >
                          {item.answer}
                        </div>
                      </div>
                    )}

                    {/* 避坑提醒 */}
                    {item.pitfall && (
                      <div className="flex items-start gap-2 rounded-xl border border-rose-200/80 bg-rose-50/60 px-3.5 py-2.5 text-xs leading-relaxed text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/25 dark:text-rose-200">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" />
                        <div>
                          <strong className="font-semibold">考场避坑：</strong>
                          {item.pitfall}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* 页底章节快捷跳转 */}
      {(prevChapter || nextChapter) && (
        <div className="no-print flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-900/60">
          {prevChapter ? (
            <button
              type="button"
              onClick={() => onNavigate(prevChapter.route)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 transition hover:border-sky-300 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-sky-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              上一章：{prevChapter.label}
            </button>
          ) : (
            <span />
          )}

          {nextChapter ? (
            <button
              type="button"
              onClick={() => onNavigate(nextChapter.route)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-1.5 font-semibold text-white transition hover:bg-sky-700"
            >
              下一章：{nextChapter.label}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('compare')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 font-semibold text-white transition hover:bg-indigo-700"
            >
              全部 7 章学完 → 去跨章节大对比中心
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}
    </section>
  );
};
