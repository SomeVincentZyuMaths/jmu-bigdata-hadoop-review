import React from 'react';
import { Code2, ExternalLink, GitCommitHorizontal, Sparkles } from 'lucide-react';

export interface SourceRef {
  repo: string; // e.g. apache/iceberg
  commit: string; // full 40-char commit SHA
  path: string; // file path inside repo
  lines: string; // e.g. L170-L181
  snippet: string; // real code excerpt
  note?: string; // explanation of the snippet
}

interface IndustrialSourceCardProps {
  title: string;
  body: React.ReactNode;
  designPrinciple: string;
  source: SourceRef;
  extraLink?: { label: string; url: string };
}

export const IndustrialSourceCard: React.FC<IndustrialSourceCardProps> = ({
  title,
  body,
  designPrinciple,
  source,
  extraLink,
}) => {
  const shortSha = source.commit.slice(0, 7);
  const githubUrl = `https://github.com/${source.repo}/blob/${source.commit}/${source.path}#${source.lines}`;

  return (
    <div className="flex flex-col rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-5 dark:border-indigo-900/60 dark:bg-indigo-950/20">
      <h3 className="text-sm font-bold text-indigo-900 dark:text-indigo-200">{title}</h3>

      <div className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{body}</div>

      <div className="mt-3 rounded-xl border border-indigo-200/60 bg-white/75 p-3 dark:border-indigo-900/50 dark:bg-slate-950/50">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          设计理念
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {designPrinciple}
        </p>
      </div>

      {/* 真实开源源码引用块 */}
      <div className="mt-3 overflow-hidden rounded-xl border border-slate-200/90 bg-slate-900 text-slate-100 dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-950/80 px-3 py-2 text-[11px]">
          <div className="flex min-w-0 items-center gap-1.5 text-slate-300">
            <Code2 className="h-3.5 w-3.5 shrink-0 text-sky-400" />
            <span className="truncate font-mono">{source.repo}</span>
            <span className="inline-flex shrink-0 items-center gap-0.5 rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
              <GitCommitHorizontal className="h-3 w-3" />
              {shortSha}
            </span>
            <span className="shrink-0 font-mono text-[10px] text-emerald-300">{source.lines}</span>
          </div>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 rounded-md bg-sky-600/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-300 transition hover:bg-sky-600/35 hover:text-sky-200"
          >
            GitHub 源码
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <pre className="overflow-x-auto px-3 py-2.5 font-mono text-[11px] leading-relaxed text-slate-200">
          <code>{source.snippet}</code>
        </pre>

        {(source.note || extraLink) && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 bg-slate-950/50 px-3 py-1.5 text-[11px] text-slate-400">
            <span>{source.note}</span>
            {extraLink && (
              <a
                href={extraLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-0.5 font-mono text-[10px] text-sky-400 hover:underline"
              >
                {extraLink.label}
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
