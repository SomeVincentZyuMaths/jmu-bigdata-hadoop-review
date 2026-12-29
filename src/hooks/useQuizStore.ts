import { useCallback, useEffect, useState } from 'react';
import { QUIZZES } from '../data/quizzes';

export interface QuizRecord {
  selected?: number; // for single / tf
  correct?: boolean;
  flaggedWrong?: boolean;
  selfScore?: 'mastered' | 'partial' | 'missed'; // for short answer
}

const STORAGE_KEY = 'bigdata-quiz-records-v1';

export function useQuizStore() {
  const [records, setRecords] = useState<Record<string, QuizRecord>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, QuizRecord>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // ignore storage errors
    }
  }, [records]);

  const submitObjective = useCallback((qid: string, selected: number, isCorrect: boolean) => {
    setRecords((prev) => ({
      ...prev,
      [qid]: {
        ...prev[qid],
        selected,
        correct: isCorrect,
        flaggedWrong: !isCorrect,
      },
    }));
  }, []);

  const submitShortSelf = useCallback((qid: string, score: 'mastered' | 'partial' | 'missed') => {
    setRecords((prev) => ({
      ...prev,
      [qid]: {
        ...prev[qid],
        selfScore: score,
        correct: score === 'mastered',
        flaggedWrong: score !== 'mastered',
      },
    }));
  }, []);

  const toggleFlag = useCallback((qid: string) => {
    setRecords((prev) => ({
      ...prev,
      [qid]: {
        ...prev[qid],
        flaggedWrong: !prev[qid]?.flaggedWrong,
      },
    }));
  }, []);

  const resetChapterQuiz = useCallback((chapterId: string) => {
    const ids = new Set(QUIZZES.filter((q) => q.chapterId === chapterId).map((q) => q.id));
    setRecords((prev) => {
      const next: Record<string, QuizRecord> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (!ids.has(k)) next[k] = v;
      }
      return next;
    });
  }, []);

  const resetAllQuizzes = useCallback(() => {
    setRecords({});
  }, []);

  const getChapterStats = useCallback(
    (chapterId: string) => {
      const qs = QUIZZES.filter((q) => q.chapterId === chapterId);
      let answered = 0;
      let correct = 0;
      let wrong = 0;
      for (const q of qs) {
        const r = records[q.id];
        if (!r) continue;
        if (typeof r.correct === 'boolean') {
          answered += 1;
          if (r.correct) correct += 1;
        }
        if (r.flaggedWrong || r.correct === false) wrong += 1;
      }
      return {
        total: qs.length,
        answered,
        correct,
        wrong,
        accuracy: answered > 0 ? Math.round((correct / answered) * 100) : 0,
      };
    },
    [records]
  );

  return {
    records,
    submitObjective,
    submitShortSelf,
    toggleFlag,
    resetChapterQuiz,
    resetAllQuizzes,
    getChapterStats,
  };
}
