import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { calculateDeveloperScore } from '@/services/syncService';
import { Award, Info, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

export const DeveloperScoreCard: React.FC = () => {
  const { githubStats, leetcodeStats } = useApp();
  const [showMethodology, setShowMethodology] = useState(false);

  const scoreData = calculateDeveloperScore(githubStats, leetcodeStats);

  // Gradient fill percentage for gauge ring
  const strokeDashoffset = 283 - (283 * scoreData.totalScore) / 1000;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-white tracking-tight">Developer Activity Score</h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Dashboard Derived Metric
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Composite rating synthesized across connected profiles
          </p>
        </div>

        <button
          onClick={() => setShowMethodology(!showMethodology)}
          className="flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
        >
          <span>Methodology</span>
          {showMethodology ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Gauge Score Graphic */}
        <div className="md:col-span-4 flex flex-col items-center justify-center p-4 bg-slate-950/50 border border-slate-800/80 rounded-xl">
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                className="stroke-slate-800"
                strokeWidth="8"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                className="stroke-blue-500 transition-all duration-1000 ease-out"
                strokeWidth="8"
                strokeDasharray="283"
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-black text-white tracking-tight">{scoreData.totalScore}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase">/ 1000 pts</span>
            </div>
          </div>

          <div className="mt-3 text-center">
            <div className="text-sm font-bold text-blue-400">{scoreData.title}</div>
            <div className="text-[11px] text-slate-400">Top {100 - scoreData.percentile}% percentile score</div>
          </div>
        </div>

        {/* Category Breakdown Progress Bars */}
        <div className="md:col-span-8 space-y-3">
          {scoreData.breakdown.map((item, index) => {
            const percent = Math.round((item.score / item.maxScore) * 100);
            return (
              <div key={index} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-200">{item.category}</span>
                  <span className="font-mono text-slate-400">
                    {item.score} / {item.maxScore} pts ({percent}%)
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-700"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Methodology Expandable Card */}
      {showMethodology && (
        <div className="mt-5 p-4 rounded-xl bg-blue-950/30 border border-blue-800/40 text-xs text-slate-300 space-y-2 animate-in fade-in">
          <div className="flex items-center gap-2 font-bold text-blue-400">
            <Info className="w-4 h-4" />
            <span>Transparent Score Calculation Methodology</span>
          </div>
          <p className="leading-relaxed text-slate-400">
            The Developer Activity Score is calculated in real-time from open public statistics without secret algorithms:
          </p>
          <ul className="list-disc pl-4 space-y-1 text-slate-300">
            <li><strong>Code Activity (Max 300 pts):</strong> 12 pts per repo, 0.8 pt per commit, 5 pts per star.</li>
            <li><strong>Algorithms & Problems (Max 350 pts):</strong> Easy (0.5pt), Medium (1.2pt), Hard (3pt), + Contest rating bonus.</li>
            <li><strong>Open Source Impact (Max 180 pts):</strong> Merged pull requests, repository forks, and community followers.</li>
            <li><strong>Consistency & Stack (Max 170 pts):</strong> 20 pts per unique technology stack + 52-week contribution streak.</li>
          </ul>
        </div>
      )}
    </div>
  );
};
