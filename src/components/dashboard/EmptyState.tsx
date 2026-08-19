import React from 'react';
import { Plus, Code2, Sparkles, UserPlus } from 'lucide-react';
import { GitHubIcon } from '@/components/common/GitHubIcon';

interface EmptyStateProps {
  onAddGitHub: () => void;
  onAddLeetCode: () => void;
  onAddCustom: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  onAddGitHub,
  onAddLeetCode,
  onAddCustom,
}) => {
  return (
    <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 sm:p-12 text-center max-w-3xl mx-auto my-8 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="w-16 h-16 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mx-auto mb-5 shadow-inner">
          <Sparkles className="w-8 h-8" />
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Welcome to DevBoard
        </h2>
        <p className="text-sm text-slate-400 max-w-md mx-auto mt-2 leading-relaxed">
          Connect your developer profiles to start building your unified coding dashboard, repository metrics, and algorithm analytics.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
          <button
            onClick={onAddGitHub}
            className="flex items-center gap-2.5 px-5 py-3 bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 rounded-2xl text-xs font-bold transition-all shadow-md"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>Connect GitHub Profile</span>
          </button>

          <button
            onClick={onAddLeetCode}
            className="flex items-center gap-2.5 px-5 py-3 bg-amber-600/10 hover:bg-amber-600/20 text-amber-400 border border-amber-500/30 rounded-2xl text-xs font-bold transition-all shadow-md"
          >
            <Code2 className="w-4 h-4" />
            <span>Connect LeetCode Profile</span>
          </button>

          <button
            onClick={onAddCustom}
            className="flex items-center gap-2.5 px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-xs font-bold transition-all shadow-md shadow-blue-500/20"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add Custom Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
};
