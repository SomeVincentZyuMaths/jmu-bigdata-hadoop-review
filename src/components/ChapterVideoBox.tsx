import React, { useState } from 'react';
import { ChevronDown, Film } from 'lucide-react';

interface ChapterVideoBoxProps {
  title: string;
  videoUrl: string;
}

export const ChapterVideoBox: React.FC<ChapterVideoBoxProps> = ({ title, videoUrl }) => {
  const [open, setOpen] = useState(false);
  const [loadErr, setLoadErr] = useState(false);

  return (
    <div className="no-print overflow-hidden rounded-2xl border border-sky-200/80 bg-sky-50/50 dark:border-sky-900/60 dark:bg-sky-950/20">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-sky-100/50 dark:hover:bg-sky-900/20"
      >
        <span className="flex items-center gap-2 text-xs font-semibold text-sky-800 sm:text-sm dark:text-sky-300">
          <Film className="h-4 w-4 shrink-0" />
          观看本章 Manim + TTS 动画讲解视频：{title}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-sky-700 transition-transform duration-200 dark:text-sky-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div className="accordion-panel" data-open={open ? 'true' : 'false'}>
        <div className="accordion-inner">
          <div className="border-t border-sky-200/60 p-4 dark:border-sky-900/40">
            {loadErr ? (
              <div className="rounded-xl bg-slate-100 p-4 text-xs text-slate-600 dark:bg-slate-900 dark:text-slate-400">
                本地视频文件尚未复制到 <code>public/videos/</code>（可在项目目录运行 <code>uv run python videos/render_all.py</code> 自动生成，或从 GitHub Release 下载备份）。
              </div>
            ) : (
              <video
                controls
                preload="metadata"
                src={videoUrl}
                onError={() => setLoadErr(true)}
                className="w-full max-w-3xl rounded-xl border border-slate-200 bg-black shadow-sm dark:border-slate-700"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
