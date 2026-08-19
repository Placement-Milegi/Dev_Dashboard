import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { Activity, Search, RefreshCw } from 'lucide-react';

export const ActivityPage: React.FC = () => {
  const { activities, syncAll, isSyncing } = useApp();
  const [search, setSearch] = useState('');

  const filteredActivities = activities.filter(
    (a) =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      (a.description && a.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">Unified Developer Activity Feed</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Chronological audit log of git commits, pull request merges, issues, and LeetCode problem solutions
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search logs..."
              className="pl-9 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            onClick={syncAll}
            disabled={isSyncing}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-xl transition-colors shrink-0"
            title="Refresh Activity"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      <ActivityFeed activities={filteredActivities} showFilters={true} />
    </div>
  );
};
