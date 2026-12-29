import { useEffect, useState } from 'react';

export type StudyMode = 'novice' | 'exam' | 'oneliner';

const STORAGE_KEY = 'bigdata-study-mode-v2';

export function useStudyMode() {
  const [studyMode, setStudyMode] = useState<StudyMode>(() => {
    if (typeof window === 'undefined') return 'exam';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'novice' || saved === 'exam' || saved === 'oneliner') return saved;
    return 'exam';
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, studyMode);
  }, [studyMode]);

  return { studyMode, setStudyMode };
}
