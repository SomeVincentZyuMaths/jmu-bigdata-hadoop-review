import React, { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SourceBadge } from './SourceBadge';
import type { StudyMode } from '../hooks/useStudyMode';

interface AnswerCopyCardProps {
  question: string;
  tag?: string;
  source?: string;
  keywords?: string[];
  shortAnswer: string;
  fullAnswer: string;
  recallMode?: boolean;
  studyMode?: StudyMode;
}

export const AnswerCopyCard: React.FC<AnswerCopyCardProps> = ({
  question,
  tag = '简答模板',
  source,
  keywords,
  shortAnswer,
  fullAnswer,
  recallMode = false,
  studyMode = 'exam',
}) => {
  const [tab, setTab] = useState<'short' | 'full'>('short');
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (studyMode === 'oneliner') setTab('short');
  }, [studyMode]);

  useEffect(() => {
    if (!recallMode) setRevealed(false);
  }, [recallMode]);

  const effectiveTab = tab;
  const currentText = effectiveTab === 'short' ? shortAnswer : fullAnswer;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${question}\n${currentText}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
              {tag}
            </span>
            {source && <SourceBadge source={source} />}
          </div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{question}</h4>
        </div>

        <div className="no-print flex items-center gap-1.5">
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setTab('short')}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                effectiveTab === 'short'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              精简版
            </button>
            <button
              type="button"
              onClick={() => setTab('full')}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                effectiveTab === 'full'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              完整版
            </button>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? '已复制' : '复制'}
          </button>
        </div>
      </div>

      {keywords && keywords.length > 0 && (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-semibold text-amber-700 dark:text-amber-400">
            采分关键词：
          </span>
          {keywords.map((kw) => (
            <span
              key={kw}
              onClick={() => recallMode && setRevealed((v) => !v)}
              className={`rounded bg-amber-100/80 px-1.5 py-0.5 text-[11px] font-medium text-amber-900 dark:bg-amber-950/60 dark:text-amber-200 ${
                recallMode ? 'recall-mask' : ''
              }`}
              data-revealed={revealed ? 'true' : 'false'}
            >
              {kw}
            </span>
          ))}
        </div>
      )}

      <div
        onClick={() => recallMode && setRevealed((v) => !v)}
        title={recallMode ? '背诵遮罩中：点击揭晓 / 重新隐藏' : undefined}
        className="mt-3 rounded-xl bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700 dark:bg-slate-950/60 dark:text-slate-300"
      >
        <div
          className={`whitespace-pre-line ${recallMode ? 'recall-mask' : ''}`}
          data-revealed={revealed ? 'true' : 'false'}
        >
          {currentText}
        </div>
      </div>
    </div>
  );
};
