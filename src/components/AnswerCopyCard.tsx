import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface AnswerCopyCardProps {
  question: string;
  tag?: string;
  shortAnswer: string;
  fullAnswer: string;
}

export const AnswerCopyCard: React.FC<AnswerCopyCardProps> = ({
  question,
  tag = '简答模板',
  shortAnswer,
  fullAnswer,
}) => {
  const [tab, setTab] = useState<'short' | 'full'>('short');
  const [copied, setCopied] = useState(false);

  const currentText = tab === 'short' ? shortAnswer : fullAnswer;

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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
            {tag}
          </span>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{question}</h4>
        </div>

        <div className="no-print flex items-center gap-1.5">
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setTab('short')}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                tab === 'short'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              精简版（背诵）
            </button>
            <button
              type="button"
              onClick={() => setTab('full')}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                tab === 'full'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              完整版（采分）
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

      <div className="mt-3 whitespace-pre-line rounded-xl bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700 dark:bg-slate-950/60 dark:text-slate-300">
        {currentText}
      </div>
    </div>
  );
};
