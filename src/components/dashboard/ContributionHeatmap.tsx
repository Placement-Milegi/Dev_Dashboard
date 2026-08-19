import React from 'react';

interface ContributionHeatmapProps {
  data?: { date: string; count: number }[];
  totalContributions?: number;
}

export const ContributionHeatmap: React.FC<ContributionHeatmapProps> = ({
  data = [],
  totalContributions = 0,
}) => {
  // Color scale mapping by contribution intensity
  const getColorClass = (count: number) => {
    if (count === 0) return 'bg-slate-800/80 border-slate-700/30';
    if (count <= 2) return 'bg-emerald-900/60 border-emerald-700/40';
    if (count <= 5) return 'bg-emerald-700/80 border-emerald-600/50';
    if (count <= 9) return 'bg-emerald-500 border-emerald-400/60';
    return 'bg-emerald-400 border-emerald-300 shadow-sm shadow-emerald-400/20';
  };

  // Group items into 52 weeks (7 days per week column)
  const weeks: { date: string; count: number }[][] = [];
  let currentWeek: { date: string; count: number }[] = [];

  data.forEach((day, index) => {
    currentWeek.push(day);
    if (currentWeek.length === 7 || index === data.length - 1) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-white tracking-tight">GitHub Contribution Heatmap</h3>
          <p className="text-xs text-slate-400">
            {totalContributions.toLocaleString()} contributions in the last year
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
          <span>Less</span>
          <div className="w-2.5 h-2.5 rounded-sm bg-slate-800" />
          <div className="w-2.5 h-2.5 rounded-sm bg-emerald-900/60" />
          <div className="w-2.5 h-2.5 rounded-sm bg-emerald-700/80" />
          <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
          <div className="w-2.5 h-2.5 rounded-sm bg-emerald-400" />
          <span>More</span>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="h-32 flex items-center justify-center text-sm text-slate-500">
          No contribution data available. Connect GitHub profile to load.
        </div>
      ) : (
        <div className="overflow-x-auto pb-2 scrollbar-none">
          <div className="inline-flex gap-1 min-w-[700px]">
            {weeks.map((week, wIndex) => (
              <div key={wIndex} className="flex flex-col gap-1">
                {week.map((day, dIndex) => (
                  <div
                    key={`${wIndex}-${dIndex}`}
                    className={`w-3 h-3 rounded-sm border ${getColorClass(day.count)} transition-transform hover:scale-125 cursor-pointer relative group`}
                  >
                    {/* Tooltip on hover */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block z-20 px-2 py-1 bg-slate-950 border border-slate-700 rounded-md text-[10px] text-slate-200 whitespace-nowrap shadow-xl">
                      {day.count} contributions on {day.date}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
