import type { AppRoute } from '../data/chapters';
import type { MasteryStatus } from '../hooks/useProgress';
import type { QuizRecord } from '../hooks/useQuizStore';
import type { StudyMode } from '../hooks/useStudyMode';

export interface ChapterPageProps {
  onNavigate: (r: AppRoute) => void;
  recallMode: boolean;
  studyMode: StudyMode;
  onStudyModeChange: (m: StudyMode) => void;
  getStatus: (id: string) => MasteryStatus;
  cycleStatus: (id: string) => void;
  setStatus: (id: string, status: MasteryStatus) => void;
  quizRecords: Record<string, QuizRecord>;
  onSubmitObjective: (qid: string, selected: number, isCorrect: boolean) => void;
  onSubmitShortSelf: (qid: string, score: 'mastered' | 'partial' | 'missed') => void;
  onToggleFlag: (qid: string) => void;
  onResetChapterQuiz: (chapterId: string) => void;
}
