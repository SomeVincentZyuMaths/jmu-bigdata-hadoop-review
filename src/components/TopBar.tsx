import React from 'react';
import {
  Database,
  Eye,
  EyeOff,
  GitCompareArrows,
  Menu,
  Monitor,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
} from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';
import type { AppRoute } from '../data/chapters';
import { OnThisPageDropdown } from './OnThisPageDropdown';

interface TopBarProps {
  route: AppRoute;
  onNavigate: (r: AppRoute) => void;
  themeMode: ThemeMode;
  onThemeChange: (m: ThemeMode) => void;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onOpenMobileSidebar: () => void;
  recallMode: boolean;
  onToggleRecall: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  route,
  onNavigate,
  themeMode,
  onThemeChange,
  sidebarCollapsed,
  onToggleSidebar,
  onOpenMobileSidebar,
  recallMode,
  onToggleRecall,
}) => {
  return (
    <header className="no-print sticky top-0 z-40 flex h-14 items-center justify-between gap-2 border-b border-slate-200 bg-white/90 px-3 backdrop-blur sm:px-4 dark:border-slate-800 dark:bg-slate-950/85">
      <div className="flex min-w-0 items-center gap-2">
        {route !== 'hub' && (
          <>
            <button
              type="button"
              onClick={onOpenMobileSidebar}
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="打开目录"
            >
              <Menu className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onToggleSidebar}
              className="hidden rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 lg:inline-flex dark:text-slate-300 dark:hover:bg-slate-800"
              title={sidebarCollapsed ? '展开侧边栏' : '收起侧边栏'}
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => onNavigate('hub')}
          className="flex items-center gap-2 text-left"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white shadow-xs">
            <Database className="h-4 w-4" />
          </span>
          <span className="hidden truncate text-sm font-bold tracking-tight text-slate-900 sm:inline dark:text-white">
            大数据期末互动复习
          </span>
          <span className="hidden rounded-md bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 xl:inline dark:bg-emerald-950 dark:text-emerald-300">
            v2.0 冲刺版
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('compare')}
          className={`hidden items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition md:inline-flex ${
            route === 'compare'
              ? 'border-indigo-400 bg-indigo-50 text-indigo-800 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-200'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          <GitCompareArrows className="h-3.5 w-3.5" />
          跨章对比
        </button>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* VitePress 风格本页目录跳转 */}
        <OnThisPageDropdown routeKey={route} />

        {/* 全站背诵遮罩 */}
        {route !== 'hub' && (
          <button
            type="button"
            onClick={onToggleRecall}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
              recallMode
                ? 'border-amber-400 bg-amber-50 text-amber-800 shadow-xs dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
            title="开启后模糊遮挡本页简答答案、对比表、术语解释与速背纸，点击单处可揭晓"
          >
            {recallMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span className="hidden md:inline">{recallMode ? '遮罩背诵中' : '背诵遮罩'}</span>
          </button>
        )}

        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-800 dark:bg-slate-900">
          {([
            ['system', Monitor, '系统'],
            ['light', Sun, '白天'],
            ['dark', Moon, '黑夜'],
          ] as const).map(([m, Icon, label]) => (
            <button
              key={m}
              type="button"
              onClick={() => onThemeChange(m)}
              title={label}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition ${
                themeMode === m
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
