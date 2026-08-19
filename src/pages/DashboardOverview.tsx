import React from 'react';
import { useApp } from '@/context/AppContext';
import { StatCard } from '@/components/dashboard/StatCard';
import { ContributionHeatmap } from '@/components/dashboard/ContributionHeatmap';
import { DeveloperScoreCard } from '@/components/dashboard/DeveloperScoreCard';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { EmptyState } from '@/components/dashboard/EmptyState';
import { 
  FolderGit2, 
  Users, 
  Star, 
  GitCommit, 
  GitPullRequest, 
  Code2, 
  Trophy, 
  Target, 
  Zap, 
  ExternalLink,
  Plus
} from 'lucide-react';

interface DashboardOverviewProps {
  onNavigate: (page: string) => void;
  onOpenAddProfile: () => void;
  onOpenAddProject: () => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  onNavigate,
  onOpenAddProfile,
  onOpenAddProject,
}) => {
  const { githubStats, leetcodeStats, connectedAccounts, activities, projects, settings, isSyncing } = useApp();

  const hasConnectedAccounts = connectedAccounts.length > 0;

  if (!hasConnectedAccounts) {
    return (
      <EmptyState
        onAddGitHub={onOpenAddProfile}
        onAddLeetCode={onOpenAddProfile}
        onAddCustom={onOpenAddProfile}
      />
    );
  }

  const featuredProjects = projects.filter((p) => p.isFeatured);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* 1. Developer Score Gauge Banner (If Enabled) */}
      {settings.visibleWidgets.score && <DeveloperScoreCard />}

      {/* 2. Primary Metrics Stat Cards Grid */}
      <div className="space-y-6">
        {/* GitHub Stats Row */}
        {settings.visibleWidgets.github && githubStats && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">GitHub Metrics</h3>
              <button
                onClick={() => onNavigate('analytics')}
                className="text-xs text-blue-400 hover:underline font-medium"
              >
                View Deep Analytics →
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
              <StatCard
                title="Repositories"
                value={githubStats.publicRepos}
                label="Public Repos"
                icon={FolderGit2}
                platform="github"
                isLoading={isSyncing}
                trend={{ value: '+2 this month', isPositive: true }}
              />
              <StatCard
                title="Followers"
                value={githubStats.followers}
                label="Community"
                icon={Users}
                platform="github"
                isLoading={isSyncing}
                trend={{ value: 'Growing', isPositive: true }}
              />
              <StatCard
                title="Total Stars"
                value={githubStats.totalStars}
                label="Starred Repos"
                icon={Star}
                platform="github"
                isLoading={isSyncing}
                trend={{ value: 'Top 10%', isPositive: true }}
              />
              <StatCard
                title="Commits"
                value={githubStats.commits}
                label="Code Pushes"
                icon={GitCommit}
                platform="github"
                isLoading={isSyncing}
                trend={{ value: '+14% activity', isPositive: true }}
              />
              <StatCard
                title="Pull Requests"
                value={githubStats.pullRequests}
                label="Merged PRs"
                icon={GitPullRequest}
                platform="github"
                isLoading={isSyncing}
              />
              <StatCard
                title="Contributions"
                value={githubStats.contributions}
                label="Annual Heat"
                icon={Zap}
                platform="github"
                isLoading={isSyncing}
                trend={{ value: 'High streak', isPositive: true }}
              />
            </div>
          </div>
        )}

        {/* LeetCode Stats Row */}
        {settings.visibleWidgets.leetcode && leetcodeStats && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">LeetCode & Problem Solving</h3>
              <button
                onClick={() => onNavigate('analytics')}
                className="text-xs text-amber-400 hover:underline font-medium"
              >
                View Difficulty Ratios →
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
              <StatCard
                title="Problems Solved"
                value={leetcodeStats.totalSolved}
                label="Total Solved"
                icon={Code2}
                platform="leetcode"
                isLoading={isSyncing}
                trend={{ value: `${leetcodeStats.acceptanceRate}% Pass`, isPositive: true }}
              />
              <StatCard
                title="Easy Solved"
                value={leetcodeStats.easySolved}
                label="Foundational"
                icon={Target}
                platform="leetcode"
                isLoading={isSyncing}
              />
              <StatCard
                title="Medium Solved"
                value={leetcodeStats.mediumSolved}
                label="Core Algorithms"
                icon={Target}
                platform="leetcode"
                isLoading={isSyncing}
                trend={{ value: 'Primary focus', isPositive: true }}
              />
              <StatCard
                title="Hard Solved"
                value={leetcodeStats.hardSolved}
                label="Advanced DP/Graphs"
                icon={Target}
                platform="leetcode"
                isLoading={isSyncing}
                trend={{ value: 'High skill', isPositive: true }}
              />
              <StatCard
                title="Contest Rating"
                value={leetcodeStats.contestRating}
                label="Knight / Guardian"
                icon={Trophy}
                platform="leetcode"
                isLoading={isSyncing}
                trend={{ value: 'Rating +42', isPositive: true }}
              />
              <StatCard
                title="Global Rank"
                value={`#${leetcodeStats.ranking.toLocaleString()}`}
                label="Worldwide"
                icon={Users}
                platform="leetcode"
                isLoading={isSyncing}
              />
            </div>
          </div>
        )}
      </div>

      {/* 3. GitHub 52-Week Contribution Heatmap (If Enabled) */}
      {settings.visibleWidgets.charts && (
        <ContributionHeatmap
          data={githubStats?.contributionHistory || []}
          totalContributions={githubStats?.contributions || 0}
        />
      )}

      {/* 4. Bottom Grid: Featured Projects + Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Featured Projects Column */}
        {settings.visibleWidgets.projects && (
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white tracking-tight">Pinned Showcase Projects</h3>
                <p className="text-xs text-slate-400">Featured applications from your portfolio</p>
              </div>
              <button
                onClick={onOpenAddProject}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Project</span>
              </button>
            </div>

            {featuredProjects.length === 0 ? (
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center text-xs text-slate-400">
                No featured projects pinned. Go to Projects page to feature work.
              </div>
            ) : (
              <div className="space-y-3">
                {featuredProjects.map((project) => (
                  <div
                    key={project.id}
                    className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors group"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h4>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 shrink-0">
                        {project.status}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800/80 text-xs">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 3).map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 bg-slate-950 text-slate-400 rounded-md text-[10px] font-mono border border-slate-800"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1 text-slate-400 hover:text-white transition-colors"
                            title="GitHub Source"
                          >
                            <FolderGit2 className="w-4 h-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1 text-slate-400 hover:text-blue-400 transition-colors"
                            title="Live Demo"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Real-time Activity Feed Column */}
        {settings.visibleWidgets.activity && (
          <div className="lg:col-span-6">
            <ActivityFeed activities={activities} limit={5} showFilters={false} />
          </div>
        )}
      </div>
    </div>
  );
};
