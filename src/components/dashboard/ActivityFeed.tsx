import React, { useState } from 'react';
import { ActivityItem, PlatformId } from '@/types';
import { getPlatformMeta } from '@/services/platformRegistry';
import { ExternalLink, GitCommit, GitPullRequest, Code2, CheckCircle2, Star, PlusCircle } from 'lucide-react';

interface ActivityFeedProps {
  activities: ActivityItem[];
  limit?: number;
  showFilters?: boolean;
}

export const ActivityFeed: React.FC<ActivityFeedProps> = ({
  activities = [],
  limit,
  showFilters = true,
}) => {
  const [filter, setFilter] = useState<'all' | PlatformId>('all');

  const filtered = activities.filter((a) => (filter === 'all' ? true : a.platform === filter));
  const displayed = limit ? filtered.slice(0, limit) : filtered;

  const getActivityIcon = (type: string, platform: PlatformId) => {
    if (platform === 'leetcode') return Code2;
    if (type.includes('Push')) return GitCommit;
    if (type.includes('PullRequest')) return GitPullRequest;
    if (type.includes('Watch') || type.includes('Star')) return Star;
    if (type.includes('Create')) return PlusCircle;
    return CheckCircle2;
  };

  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      const diffMs = Date.now() - date.getTime();
      const mins = Math.floor(diffMs / (1000 * 60));
      if (mins < 60) return `${mins}m ago`;
      const hours = Math.floor(mins / 60);
      if (hours < 24) return `${hours}h ago`;
      const days = Math.floor(hours / 24);
      return `${days}d ago`;
    } catch {
      return 'Recently';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-base font-bold text-white tracking-tight">Unified Developer Activity</h3>
          <p className="text-xs text-slate-400">Real-time commit events, PR merges, and problem solutions</p>
        </div>

        {showFilters && (
          <div className="flex items-center gap-1.5 bg-slate-950/70 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
            <button
              onClick={() => setFilter('all')}
              className={`px-2.5 py-1 rounded-lg transition-colors ${
                filter === 'all' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('github')}
              className={`px-2.5 py-1 rounded-lg transition-colors ${
                filter === 'github' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              GitHub
            </button>
            <button
              onClick={() => setFilter('leetcode')}
              className={`px-2.5 py-1 rounded-lg transition-colors ${
                filter === 'leetcode' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              LeetCode
            </button>
          </div>
        )}
      </div>

      {displayed.length === 0 ? (
        <div className="py-12 text-center text-slate-500 text-sm">
          No activity logs found for the selected platform filter.
        </div>
      ) : (
        <div className="relative pl-4 border-l-2 border-slate-800 space-y-6">
          {displayed.map((item) => {
            const meta = getPlatformMeta(item.platform);
            const Icon = getActivityIcon(item.type, item.platform);

            return (
              <div key={item.id} className="relative group">
                {/* Timeline Node Dot */}
                <div
                  className="absolute -left-[23px] top-1 w-3.5 h-3.5 rounded-full border-2 border-slate-900 shadow-sm"
                  style={{ backgroundColor: meta.color }}
                />

                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${meta.bgColor}`}>
                        {meta.name}
                      </span>
                      <h4 className="text-sm font-semibold text-slate-100 truncate hover:text-blue-400 transition-colors">
                        {item.title}
                      </h4>
                      {item.difficulty && (
                        <span
                          className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                            item.difficulty === 'Easy'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : item.difficulty === 'Medium'
                              ? 'bg-amber-500/20 text-amber-400'
                              : 'bg-rose-500/20 text-rose-400'
                          }`}
                        >
                          {item.difficulty}
                        </span>
                      )}
                    </div>

                    {item.description && (
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-slate-500 font-medium">{formatTime(item.timestamp)}</span>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 text-slate-500 hover:text-blue-400 rounded-lg hover:bg-slate-800 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
