import React from 'react';
import { useApp } from '@/context/AppContext';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip as RechartsTooltip, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  BarChart, 
  Bar 
} from 'recharts';
import { BarChart3, Code2, Trophy, Layers } from 'lucide-react';
import { GitHubIcon } from '@/components/common/GitHubIcon';

export const AnalyticsPage: React.FC = () => {
  const { githubStats, leetcodeStats } = useApp();

  const difficultyData = [
    { name: 'Easy', value: leetcodeStats?.easySolved || 142, color: '#10b981' },
    { name: 'Medium', value: leetcodeStats?.mediumSolved || 168, color: '#f59e0b' },
    { name: 'Hard', value: leetcodeStats?.hardSolved || 38, color: '#ef4444' },
  ];

  const languageData = githubStats?.topLanguages || [
    { name: 'TypeScript', percentage: 48, color: '#3178c6' },
    { name: 'Python', percentage: 26, color: '#3572A5' },
    { name: 'React/CSS', percentage: 14, color: '#f1e05a' },
    { name: 'Go', percentage: 12, color: '#00ADD8' },
  ];

  const contestHistory = leetcodeStats?.contestRatingHistory || [
    { contestTitle: 'Contest 382', rating: 1680, date: 'Jan 12' },
    { contestTitle: 'Contest 385', rating: 1720, date: 'Feb 02' },
    { contestTitle: 'Contest 388', rating: 1795, date: 'Feb 24' },
    { contestTitle: 'Contest 391', rating: 1840, date: 'Mar 15' },
    { contestTitle: 'Contest 395', rating: 1895, date: 'Apr 06' },
  ];

  const commitTrends = [
    { week: 'Wk 1', commits: 24, prs: 3 },
    { week: 'Wk 2', commits: 38, prs: 5 },
    { week: 'Wk 3', commits: 19, prs: 2 },
    { week: 'Wk 4', commits: 45, prs: 7 },
    { week: 'Wk 5', commits: 52, prs: 8 },
    { week: 'Wk 6', commits: 31, prs: 4 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">Visual Analytics & Coding Performance</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Quantitative metrics, difficulty distributions, and contest performance history
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-amber-400" />
              <h3 className="text-base font-bold text-white">LeetCode Difficulty Breakdown</h3>
            </div>
            <span className="text-xs text-slate-400 font-mono">
              Total Solved: {leetcodeStats?.totalSolved || 348}
            </span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={difficultyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {difficultyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                  itemStyle={{ color: '#f8fafc', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-4 text-center">
            {difficultyData.map((item) => (
              <div key={item.name} className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                <div className="text-xs font-semibold text-slate-400">{item.name}</div>
                <div className="text-lg font-bold text-white mt-0.5">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <GitHubIcon className="w-4 h-4 text-emerald-400" />
              <h3 className="text-base font-bold text-white">Top Language Share</h3>
            </div>
            <span className="text-xs text-slate-400 font-mono">Public Repos</span>
          </div>

          <div className="space-y-4 py-2">
            {languageData.map((lang) => (
              <div key={lang.name} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-200">{lang.name}</span>
                  <span className="text-slate-400 font-mono">{lang.percentage}%</span>
                </div>
                <div className="h-3 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              <h3 className="text-base font-bold text-white">Contest Rating Progress</h3>
            </div>
            <span className="text-xs text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              Rating: {leetcodeStats?.contestRating || 1895}
            </span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={contestHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                <YAxis domain={['dataMin - 50', 'dataMax + 50']} stroke="#64748b" fontSize={11} />
                <RechartsTooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Line
                  type="monotone"
                  dataKey="rating"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#f59e0b' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-400" />
              <h3 className="text-base font-bold text-white">Recent Commit Velocity</h3>
            </div>
            <span className="text-xs text-slate-400">Pushes vs PRs</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={commitTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="week" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <RechartsTooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Bar dataKey="commits" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="prs" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
