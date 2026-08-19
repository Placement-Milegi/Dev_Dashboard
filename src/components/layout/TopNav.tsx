import React from 'react';
import { useApp } from '@/context/AppContext';
import { 
  Search, 
  RefreshCw, 
  Sun, 
  Moon, 
  Menu, 
  Plus, 
  Bell, 
  CheckCircle2, 
  Clock 
} from 'lucide-react';

interface TopNavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenAddProfile: () => void;
  onOpenMobileSidebar: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentPage,
  onNavigate,
  onOpenAddProfile,
  onOpenMobileSidebar,
}) => {
  const { 
    settings, 
    updateSettings, 
    syncAll, 
    isSyncing, 
    lastSyncedAt, 
    setIsSearchOpen,
    user 
  } = useApp();

  const titleMap: Record<string, string> = {
    dashboard: 'Dashboard Overview',
    profiles: 'Connected Developer Profiles',
    analytics: 'Visual Analytics & Performance',
    activity: 'Unified Developer Activity',
    projects: 'Showcase Projects',
    settings: 'Dashboard Settings',
  };

  const toggleTheme = () => {
    const nextTheme = settings.theme === 'dark' ? 'light' : 'dark';
    updateSettings({ theme: nextTheme });
  };

  const timeAgo = (dateStr: string | null) => {
    if (!dateStr) return 'Never synced';
    const seconds = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    const mins = Math.floor(seconds / 60);
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    return `${hours}h ago`;
  };

  return (
    <header className="h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-30 px-4 sm:px-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileSidebar}
          className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 lg:hidden transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-lg font-bold text-slate-100 tracking-tight">
            {titleMap[currentPage] || 'Dashboard'}
          </h1>
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span>Last synced: {timeAgo(lastSyncedAt)}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Global Search Button */}
        <button
          onClick={() => setIsSearchOpen(true)}
          className="hidden md:flex items-center gap-2.5 px-3 py-1.5 bg-slate-800/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700/60 rounded-xl text-xs font-medium transition-colors"
        >
          <Search className="w-3.5 h-3.5" />
          <span>Quick search...</span>
          <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-900 border border-slate-700 rounded text-slate-400">
            ⌘K
          </kbd>
        </button>

        {/* Sync All Button */}
        <button
          onClick={syncAll}
          disabled={isSyncing}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            isSyncing
              ? 'bg-blue-600/30 text-blue-300 border border-blue-500/30 cursor-not-allowed'
              : 'bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20'
          }`}
          title="Force refresh metrics across all platforms"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-blue-400' : ''}`} />
          <span className="hidden sm:inline">{isSyncing ? 'Syncing...' : 'Sync All'}</span>
        </button>

        {/* Add Profile CTA */}
        <button
          onClick={onOpenAddProfile}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-blue-500/10 transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Profile</span>
        </button>

        <div className="h-4 w-[1px] bg-slate-800 mx-1 hidden sm:block" />

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          title={`Switch to ${settings.theme === 'dark' ? 'Light' : 'Dark'} mode`}
          className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
        >
          {settings.theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-slate-400" />
          )}
        </button>

        {/* Notifications Icon */}
        <div className="relative">
          <button
            onClick={() => onNavigate('activity')}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
            title="View activity notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500 ring-2 ring-slate-900" />
          </button>
        </div>

        {/* User Avatar Direct Navigation */}
        <button
          onClick={() => onNavigate('settings')}
          className="ml-1 flex items-center gap-2 p-1 rounded-xl hover:bg-slate-800 transition-colors"
          title="Account Settings"
        >
          <img
            src={user?.avatarUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Guest'}
            alt="User"
            className="w-7 h-7 rounded-lg object-cover ring-1 ring-slate-700"
          />
        </button>
      </div>
    </header>
  );
};
