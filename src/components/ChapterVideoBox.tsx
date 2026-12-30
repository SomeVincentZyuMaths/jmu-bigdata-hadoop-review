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
                当前环境未内置大体积 MP4 视频文件（GitHub Pages 静态部署仅托管网页）；可前往{' '}
                <a
                  href="https://github.com/SomeVincentZyuMaths/jmu-bigdata-hadoop-review/releases"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-sky-600 underline hover:text-sky-700 dark:text-sky-400"
                >
                  GitHub Releases
                </a>{' '}
                下载观看，或在本地运行 <code>uv run python videos/render_all.py</code> 生成。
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
