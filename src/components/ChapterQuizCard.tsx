import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Flag,
  HelpCircle,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { QUIZZES } from '../data/quizzes';
import type { QuizRecord } from '../hooks/useQuizStore';
import type { MasteryStatus } from '../hooks/useProgress';
import { SourceBadge } from './SourceBadge';

interface ChapterQuizCardProps {
  chapterId: 'ch01' | 'ch03' | 'ch04' | 'ch05' | 'ch07' | 'ch09' | 'ch10';
  records: Record<string, QuizRecord>;
  onSubmitObjective: (qid: string, selected: number, isCorrect: boolean) => void;
  onSubmitShortSelf: (qid: string, score: 'mastered' | 'partial' | 'missed') => void;
  onToggleFlag: (qid: string) => void;
  onResetChapter: (chapterId: string) => void;
  onMarkExamPoint: (examPointId: string, status: MasteryStatus) => void;
}

export const ChapterQuizCard: React.FC<ChapterQuizCardProps> = ({
  chapterId,
  records,
  onSubmitObjective,
  onSubmitShortSelf,
  onToggleFlag,
  onResetChapter,
  onMarkExamPoint,
}) => {
  const [filter, setFilter] = useState<'all' | 'todo' | 'wrong'>('all');
  const [revealedShort, setRevealedShort] = useState<Record<string, boolean>>({});
  const [checkedKeywords, setCheckedKeywords] = useState<Record<string, Record<number, boolean>>>({});

  const chapterQuizzes = useMemo(
    () => QUIZZES.filter((q) => q.chapterId === chapterId),
    [chapterId]
  );

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    for (const q of chapterQuizzes) {
      const r = records[q.id];
      if (!r) continue;
      if (typeof r.correct === 'boolean') {
        answered += 1;
        if (r.correct) correct += 1;
      }
      if (r.flaggedWrong || r.correct === false) wrong += 1;
    }
    return { total: chapterQuizzes.length, answered, correct, wrong };
  }, [chapterQuizzes, records]);

  const filtered = useMemo(() => {
    if (filter === 'all') return chapterQuizzes;
    if (filter === 'todo') return chapterQuizzes.filter((q) => typeof records[q.id]?.correct !== 'boolean');
    return chapterQuizzes.filter((q) => records[q.id]?.flaggedWrong || records[q.id]?.correct === false);
  }, [chapterQuizzes, filter, records]);

  const toggleKeyword = (qid: string, idx: number) => {
    setCheckedKeywords((prev) => ({
      ...prev,
      [qid]: { ...(prev[qid] ?? {}), [idx]: !prev[qid]?.[idx] },
    }));
  };

  return (
    <section id="sec-quiz" className="no-print mt-12 scroll-mt-20 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-emerald-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            自测
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            随堂刷题与错题闭环
          </h2>
          <span className="font-mono text-xs text-slate-500">
            已做 {stats.answered}/{stats.total} · 正确 {stats.correct} · 错题/标记 {stats.wrong}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {([
            ['all', `全部 (${stats.total})`],
            ['todo', `未做 (${stats.total - stats.answered})`],
            ['wrong', `只看错题 (${stats.wrong})`],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                filter === key
                  ? 'bg-slate-900 text-white dark:bg-emerald-600'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              onResetChapter(chapterId);
              setRevealedShort({});
              setCheckedKeywords({});
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            <RotateCcw className="h-3 w-3" />
            重做本章
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-8 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900/40">
          当前筛选下没有题目啦～
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((q, idx) => {
            const rec = records[q.id];
            const isShort = q.type === 'short';
            const isRevealed = !!revealedShort[q.id];
            const hitCount = q.keywords
              ? q.keywords.filter((_, ki) => checkedKeywords[q.id]?.[ki]).length
              : 0;

            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      Q{idx + 1} · {q.type === 'single' ? '单选' : q.type === 'tf' ? '判断' : '简答自测'}
                    </span>
                    <SourceBadge source={q.source} />
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleFlag(q.id)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition ${
                      rec?.flaggedWrong
                        ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                        : 'bg-slate-100 text-slate-500 hover:text-slate-800 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    <Flag className="h-3 w-3" />
                    {rec?.flaggedWrong ? '已在错题本' : '加入错题'}
                  </button>
                </div>

                <h4 className="mt-2.5 text-sm font-semibold leading-relaxed text-slate-900 dark:text-white">
                  {q.question}
                </h4>

                {!isShort && q.options ? (
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, oi) => {
                      const picked = rec?.selected === oi;
                      const isRightOpt = q.answerIndex === oi;
                      const answered = typeof rec?.selected === 'number';
                      let cls =
                        'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-sky-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200';
                      if (answered) {
                        if (isRightOpt) {
                          cls =
                            'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200';
                        } else if (picked && !isRightOpt) {
                          cls =
                            'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200';
                        }
                      }
                      return (
                        <button
                          key={oi}
                          type="button"
                          onClick={() => {
                            const ok = oi === q.answerIndex;
                            onSubmitObjective(q.id, oi, ok);
                            if (!ok) onMarkExamPoint(q.examPointId, 'fuzzy');
                          }}
                          className={`flex items-start gap-2 rounded-xl border p-3 text-left text-xs transition ${cls}`}
                        >
                          <span className="font-mono font-bold">
                            {q.type === 'tf' ? (oi === 0 ? '✓' : '✗') : String.fromCharCode(65 + oi)}.
                          </span>
                          <span className="flex-1">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-3 space-y-3">
                    {!isRevealed ? (
                      <button
                        type="button"
                        onClick={() => setRevealedShort((p) => ({ ...p, [q.id]: true }))}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-700"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        先自己在脑海里背一遍，点此展开采分关键词核对
                      </button>
                    ) : (
                      <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/90 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/70">
                        <div>
                          <div className="font-semibold text-slate-700 dark:text-slate-200">
                            勾选你刚刚口述命中的采分关键词（已命中 {hitCount}/{q.keywords?.length ?? 0}）：
                          </div>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {q.keywords?.map((kw, ki) => {
                              const checked = !!checkedKeywords[q.id]?.[ki];
                              return (
                                <button
                                  key={kw}
                                  type="button"
                                  onClick={() => toggleKeyword(q.id, ki)}
                                  className={`rounded-lg border px-2.5 py-1 font-medium transition ${
                                    checked
                                      ? 'border-emerald-400 bg-emerald-100 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950 dark:text-emerald-200'
                                      : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                                  }`}
                                >
                                  {checked ? '✓ ' : '+ '}
                                  {kw}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="whitespace-pre-line rounded-lg bg-white p-3 leading-relaxed text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                          {q.modelAnswer}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] text-slate-500">自评本题掌握度：</span>
                          {([
                            ['mastered', '已背熟 ✓', 'emerald'],
                            ['partial', '漏了要点（标模糊）', 'amber'],
                            ['missed', '完全没答上（入错题）', 'rose'],
                          ] as const).map(([score, label, col]) => (
                            <button
                              key={score}
                              type="button"
                              onClick={() => {
                                onSubmitShortSelf(q.id, score);
                                onMarkExamPoint(
                                  q.examPointId,
                                  score === 'mastered' ? 'done' : 'fuzzy'
                                );
                              }}
                              className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                                rec?.selfScore === score
                                  ? col === 'emerald'
                                    ? 'border-emerald-500 bg-emerald-600 text-white'
                                    : col === 'amber'
                                      ? 'border-amber-500 bg-amber-600 text-white'
                                      : 'border-rose-500 bg-rose-600 text-white'
                                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 客观题判分与解析 */}
                {!isShort && typeof rec?.selected === 'number' && (
                  <div
                    className={`mt-3 rounded-xl border p-3 text-xs leading-relaxed ${
                      rec.correct
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                        : 'border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold">
                      {rec.correct ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          回答正确！
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-rose-600" />
                          回答错误（已自动加入错题本，并将对应考点标为“模糊”）
                        </>
                      )}
                    </div>
                    <p className="mt-1 opacity-90">{q.explanation}</p>
                  </div>
                )}

                {isShort && isRevealed && (
                  <p className="mt-2 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                    {rec?.selfScore === 'mastered' ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    ) : rec?.selfScore ? (
                      <AlertCircle className="h-3.5 w-3.5 text-amber-500" />
                    ) : (
                      <HelpCircle className="h-3.5 w-3.5 text-sky-500" />
                    )}
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
