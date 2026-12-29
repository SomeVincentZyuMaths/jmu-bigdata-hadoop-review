import React, { useEffect, useState } from 'react';

export interface CompareRow {
  topic: string;
  analogy: string;
  exam: string;
  industry: string;
}

interface CompareTableProps {
  rows: CompareRow[];
  recallMode: boolean;
}

export const CompareTable: React.FC<CompareTableProps> = ({ rows, recallMode }) => {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!recallMode) setRevealed({});
  }, [recallMode]);

  const toggleCell = (key: string) => {
    setRevealed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/90 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
              <th className="w-[18%] px-4 py-3">知识点 / 问题</th>
              <th className="w-[22%] px-4 py-3">生活比喻</th>
              <th className="w-[30%] px-4 py-3">应试教材口径</th>
              <th className="w-[30%] px-4 py-3">真实工业实现</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {rows.map((row, idx) => {
              const examKey = `${idx}-exam`;
              const indKey = `${idx}-ind`;
              return (
                <tr key={row.topic} className="align-top transition hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">
                    {row.topic}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.analogy}</td>
                  <td
                    className="px-4 py-3 text-slate-700 dark:text-slate-200"
                    onClick={() => recallMode && toggleCell(examKey)}
                  >
                    <span
                      className={recallMode ? 'recall-mask inline-block' : ''}
                      data-revealed={revealed[examKey] ? 'true' : 'false'}
                      title={recallMode ? '点击揭晓 / 隐藏' : undefined}
                    >
                      {row.exam}
                    </span>
                  </td>
                  <td
                    className="px-4 py-3 text-indigo-800 dark:text-indigo-200"
                    onClick={() => recallMode && toggleCell(indKey)}
                  >
                    <span
                      className={recallMode ? 'recall-mask inline-block' : ''}
                      data-revealed={revealed[indKey] ? 'true' : 'false'}
                      title={recallMode ? '点击揭晓 / 隐藏' : undefined}
                    >
                      {row.industry}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {recallMode && (
        <div className="no-print border-t border-amber-200/70 bg-amber-50/70 px-4 py-2 text-xs text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-300">
          背诵遮罩已开启：点击模糊单元格即可单独揭晓核对。
        </div>
      )}
    </div>
  );
};
