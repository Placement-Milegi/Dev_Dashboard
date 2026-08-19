import React from 'react';
import { 
  Code2, 
  Sparkles, 
  BarChart3, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Cpu, 
  Globe, 
  Zap 
} from 'lucide-react';
import { GitHubIcon } from '@/components/common/GitHubIcon';

interface LandingPageProps {
  onGetStarted: () => void;
  onExploreDemo: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onExploreDemo }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white">
      {/* Top Navbar */}
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/20 text-white font-bold">
            <Code2 className="w-6 h-6" />
          </div>
          <span className="font-extrabold text-xl text-white tracking-tight">DevBoard</span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onExploreDemo}
            className="text-xs font-semibold text-slate-400 hover:text-white transition-colors hidden sm:block"
          >
            Live Demo
          </button>
          <button
            onClick={onGetStarted}
            className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-500/25 transition-all"
          >
            Sign In / Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 px-6 max-w-7xl mx-auto text-center overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Unified Developer Profile Analytics</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight max-w-4xl mx-auto leading-[1.15]">
          Your Developer Profile. <br />
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
            One SaaS Dashboard.
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Aggregate GitHub repositories, LeetCode problem solving stats, competitive ratings, and showcase projects in one polished developer dashboard.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onGetStarted}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-2xl text-sm font-bold shadow-xl shadow-blue-500/25 flex items-center gap-2 transition-all group"
          >
            <span>Create Free Developer Dashboard</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onExploreDemo}
            className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 rounded-2xl text-sm font-bold flex items-center gap-2 transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Explore Interactive Demo</span>
          </button>
        </div>

        <div className="mt-16 max-w-5xl mx-auto rounded-3xl border border-slate-800 bg-slate-900/60 p-4 shadow-2xl backdrop-blur-xl relative">
          <div className="flex items-center gap-2 px-4 py-2 border-b border-slate-800/80 mb-4">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-xs text-slate-500 font-mono ml-2">devboard.app/dashboard</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left p-2">
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
              <div className="text-xs text-slate-400 uppercase font-semibold">GitHub Commits</div>
              <div className="text-2xl font-bold text-white mt-1">285 Commits</div>
              <div className="text-xs text-emerald-400 mt-2 font-medium">↑ +18% this month</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
              <div className="text-xs text-slate-400 uppercase font-semibold">LeetCode Problems</div>
              <div className="text-2xl font-bold text-white mt-1">348 Solved</div>
              <div className="text-xs text-amber-400 mt-2 font-medium">168 Medium • 38 Hard</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
              <div className="text-xs text-slate-400 uppercase font-semibold">Developer Score</div>
              <div className="text-2xl font-bold text-blue-400 mt-1">842 / 1000</div>
              <div className="text-xs text-slate-400 mt-2 font-medium">Top 5% percentile</div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-900">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Designed for Modern Engineers & Tech Leads
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Eliminate fragmented portfolio links with a single automated analytics dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-4">
              <GitHubIcon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">GitHub Activity Sync</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Track repositories, stars, forks, language distributions, and contribution heatmaps automatically using public REST APIs.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">LeetCode & Problem Analytics</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Visualize problem difficulty ratios (Easy/Medium/Hard), acceptance rates, contest rating histories, and recent submissions.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Extensible Integrations</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Architecture engineered for seamless addition of Codeforces, HackerRank, Kaggle, GitLab, LinkedIn, and custom profiles.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-900 text-center text-xs text-slate-500">
        DevBoard SaaS • Professional Developer Activity Aggregator Dashboard
      </footer>
    </div>
  );
};
