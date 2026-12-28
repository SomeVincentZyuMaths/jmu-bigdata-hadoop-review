import { useCallback, useEffect, useState } from 'react';

export type MasteryStatus = 'todo' | 'fuzzy' | 'done';

const STORAGE_KEY = 'bigdata-review-progress-v1';

export function useProgress() {
  const [progress, setProgress] = useState<Record<string, MasteryStatus>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, MasteryStatus>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore quota error
    }
  }, [progress]);

  const setStatus = useCallback((id: string, status: MasteryStatus) => {
    setProgress((prev) => ({ ...prev, [id]: status }));
  }, []);

  const cycleStatus = useCallback((id: string) => {
    setProgress((prev) => {
      const cur = prev[id] ?? 'todo';
      const next: MasteryStatus = cur === 'todo' ? 'fuzzy' : cur === 'fuzzy' ? 'done' : 'todo';
      return { ...prev, [id]: next };
    });
  }, []);

  const getStatus = useCallback(
    (id: string): MasteryStatus => progress[id] ?? 'todo',
    [progress]
  );

  const resetAll = useCallback(() => {
    setProgress({});
  }, []);

  return { progress, setStatus, cycleStatus, getStatus, resetAll };
}
