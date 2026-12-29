import React, { useEffect, useState } from 'react';
import type { AppRoute } from './data/chapters';
import { useTheme } from './hooks/useTheme';
import { useProgress } from './hooks/useProgress';
import { useStudyMode } from './hooks/useStudyMode';
import { useQuizStore } from './hooks/useQuizStore';
import { TopBar } from './components/TopBar';
import { SidebarNav } from './components/SidebarNav';
import { HubPage } from './pages/HubPage';
import { ComparePage } from './pages/ComparePage';
import { Ch01Page } from './pages/ch01/Ch01Page';
import { Ch03Page } from './pages/ch03/Ch03Page';
import { Ch04Page } from './pages/ch04/Ch04Page';
import { Ch05Page } from './pages/ch05/Ch05Page';
import { Ch07Page } from './pages/ch07/Ch07Page';
import { Ch09Page } from './pages/ch09/Ch09Page';
import { Ch10Page } from './pages/ch10/Ch10Page';

function parseHash(): AppRoute {
  const h = window.location.hash.replace(/^#\/?/, '').trim();
  if (
    h === 'compare' ||
    h === 'ch01' ||
    h === 'ch03' ||
    h === 'ch04' ||
    h === 'ch05' ||
    h === 'ch07' ||
    h === 'ch09' ||
    h === 'ch10'
  ) {
    return h;
  }
  return 'hub';
}

export default function App() {
  const { mode, setMode } = useTheme();
  const { getStatus, cycleStatus, setStatus, resetAll } = useProgress();
  const { studyMode, setStudyMode } = useStudyMode();
  const {
    records: quizRecords,
    submitObjective,
    submitShortSelf,
    toggleFlag,
    resetChapterQuiz,
    resetAllQuizzes,
    getChapterStats,
  } = useQuizStore();

  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window === 'undefined' ? 'hub' : parseHash()
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('bigdata-sidebar-collapsed') === '1';
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [recallMode, setRecallMode] = useState(false);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    window.localStorage.setItem('bigdata-sidebar-collapsed', sidebarCollapsed ? '1' : '0');
  }, [sidebarCollapsed]);

  const navigate = (next: AppRoute) => {
    setRoute(next);
    window.location.hash = next === 'hub' ? '#/' : `#/${next}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const chapterProps = {
    onNavigate: navigate,
    recallMode,
    studyMode,
    onStudyModeChange: setStudyMode,
    getStatus,
    cycleStatus,
    setStatus,
    quizRecords,
    onSubmitObjective: submitObjective,
    onSubmitShortSelf: submitShortSelf,
    onToggleFlag: toggleFlag,
    onResetChapterQuiz: resetChapterQuiz,
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
      <TopBar
        route={route}
        onNavigate={navigate}
        themeMode={mode}
        onThemeChange={setMode}
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={() => setSidebarCollapsed((v) => !v)}
        onOpenMobileSidebar={() => setMobileOpen(true)}
        recallMode={recallMode}
        onToggleRecall={() => setRecallMode((v) => !v)}
        studyMode={studyMode}
        onStudyModeChange={setStudyMode}
      />

      <div className="flex">
        {route !== 'hub' && (
          <SidebarNav
            route={route}
            onNavigate={navigate}
            mobileOpen={mobileOpen}
            onCloseMobile={() => setMobileOpen(false)}
            collapsed={sidebarCollapsed}
            getStatus={getStatus}
            getChapterWrongCount={(cid) => getChapterStats(cid).wrong}
          />
        )}

        <main className="min-w-0 flex-1 pb-16">
          {route === 'hub' && (
            <HubPage
              onNavigate={navigate}
              getStatus={getStatus}
              cycleStatus={cycleStatus}
              resetAll={resetAll}
              quizRecords={quizRecords}
              getChapterQuizStats={getChapterStats}
              resetAllQuizzes={resetAllQuizzes}
            />
          )}
          {route === 'compare' && (
            <ComparePage onNavigate={navigate} recallMode={recallMode} />
          )}
          {route === 'ch01' && <Ch01Page {...chapterProps} />}
          {route === 'ch03' && <Ch03Page {...chapterProps} />}
          {route === 'ch04' && <Ch04Page {...chapterProps} />}
          {route === 'ch05' && <Ch05Page {...chapterProps} />}
          {route === 'ch07' && <Ch07Page {...chapterProps} />}
          {route === 'ch09' && <Ch09Page {...chapterProps} />}
          {route === 'ch10' && <Ch10Page {...chapterProps} />}
        </main>
      </div>
    </div>
  );
}
