import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Search, X, FolderGit2, Code2, LayoutDashboard, UserCheck, Settings, ExternalLink } from 'lucide-react';

interface SearchModalProps {
  onNavigate: (page: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ onNavigate }) => {
  const { isSearchOpen, setIsSearchOpen, searchQuery, setSearchQuery, projects, githubStats } = useApp();
  const [localQuery, setLocalQuery] = useState('');

  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  if (!isSearchOpen) return null;

  const filteredRepos = (githubStats?.recentRepos || []).filter(
    (r) =>
      r.name.toLowerCase().includes(localQuery.toLowerCase()) ||
      (r.description && r.description.toLowerCase().includes(localQuery.toLowerCase()))
  );

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(localQuery.toLowerCase()) ||
      p.technologies.some((t) => t.toLowerCase().includes(localQuery.toLowerCase()))
  );

  const pages = [
    { id: 'dashboard', title: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'profiles', title: 'Connected Profiles & Integrations', icon: UserCheck },
    { id: 'analytics', title: 'Visual Analytics & Performance', icon: Code2 },
    { id: 'projects', title: 'Projects Showcase', icon: FolderGit2 },
    { id: 'settings', title: 'Dashboard Settings', icon: Settings },
  ].filter((p) => p.title.toLowerCase().includes(localQuery.toLowerCase()));

  const handleSelectPage = (pageId: string) => {
    onNavigate(pageId);
    setIsSearchOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden text-slate-200">
        <div className="flex items-center px-4 py-3 border-b border-slate-800 gap-3">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            value={localQuery}
            onChange={(e) => {
              setLocalQuery(e.target.value);
              setSearchQuery(e.target.value);
            }}
            placeholder="Search projects, repositories, platforms, or pages... (Esc to close)"
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
            autoFocus
          />
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          {/* Quick Pages */}
          {pages.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 px-2">Navigation</div>
              <div className="space-y-1">
                {pages.map((p) => {
                  const Icon = p.icon;
                  return (
                    <button
                      key={p.id}
                      onClick={() => handleSelectPage(p.id)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-800/80 text-left transition-colors group"
                    >
                      <Icon className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium text-slate-200">{p.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Repositories */}
          {filteredRepos.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 px-2">GitHub Repositories</div>
              <div className="space-y-1">
                {filteredRepos.slice(0, 5).map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-slate-800/80 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <FolderGit2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-slate-200 truncate group-hover:text-blue-400 transition-colors">
                          {repo.name}
                        </div>
                        {repo.description && (
                          <div className="text-xs text-slate-400 truncate">{repo.description}</div>
                        )}
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 px-2">Showcase Projects</div>
              <div className="space-y-1">
                {filteredProjects.map((proj) => (
                  <button
                    key={proj.id}
                    onClick={() => handleSelectPage('projects')}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-slate-800/80 text-left transition-colors group"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-200 group-hover:text-blue-400 transition-colors">
                        {proj.title}
                      </div>
                      <div className="text-xs text-slate-400 truncate">{proj.description}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {pages.length === 0 && filteredRepos.length === 0 && filteredProjects.length === 0 && (
            <div className="text-center py-8 text-slate-400 text-sm">
              No matching pages, repos, or projects found for "{localQuery}"
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
