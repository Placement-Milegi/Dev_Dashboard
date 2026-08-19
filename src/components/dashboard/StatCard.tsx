import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { getPlatformMeta } from '@/services/platformRegistry';
import { PlatformId } from '@/types';

interface StatCardProps {
  title: string;
  value: string | number;
  label: string;
  icon: LucideIcon;
  platform: PlatformId;
  trend?: {
    value: string;
    isPositive?: boolean;
    isNeutral?: boolean;
  };
  isLoading?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  label,
  icon: Icon,
  platform,
  trend,
  isLoading,
}) => {
  const meta = getPlatformMeta(platform);

  return (
    <div className="bg-slate-900 border border-slate-800/90 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-slate-700/80 transition-all duration-200 group relative overflow-hidden">
      {/* Platform subtle top bar gradient */}
      <div 
        className="absolute top-0 left-0 right-0 h-1" 
        style={{ backgroundColor: meta.color }} 
      />

      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase">
          {title}
        </span>
        <div className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border ${meta.bgColor}`}>
          {meta.name}
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-2 animate-pulse py-1">
          <div className="h-8 bg-slate-800 rounded-lg w-24" />
          <div className="h-3 bg-slate-800/60 rounded w-32" />
        </div>
      ) : (
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {typeof value === 'number' ? value.toLocaleString() : value}
            </div>
            <div className="p-2.5 rounded-xl bg-slate-800/70 border border-slate-700/40 text-slate-300 group-hover:scale-105 transition-transform">
              <Icon className="w-5 h-5 text-blue-400" />
            </div>
          </div>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800/60 text-xs">
            <span className="text-slate-400 font-medium">{label}</span>

            {trend && (
              <div
                className={`flex items-center gap-1 font-semibold ${
                  trend.isNeutral
                    ? 'text-slate-400'
                    : trend.isPositive
                    ? 'text-emerald-400'
                    : 'text-rose-400'
                }`}
              >
                {trend.isNeutral ? (
                  <Minus className="w-3 h-3" />
                ) : trend.isPositive ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                <span>{trend.value}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
