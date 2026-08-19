import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Project } from '@/types';
import { 
  FolderGit2, 
  Plus, 
  ExternalLink, 
  Star, 
  Edit3, 
  Trash2, 
  Tag, 
  CheckCircle2, 
  Clock 
} from 'lucide-react';

interface ProjectsPageProps {
  onOpenAddProject: () => void;
  onEditProject: (project: Project) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onOpenAddProject,
  onEditProject,
}) => {
  const { projects, deleteProject, toggleFeatureProject } = useApp();
  const [filter, setFilter] = useState<'all' | 'featured' | 'In Progress' | 'Completed'>('all');

  const filtered = projects.filter((p) => {
    if (filter === 'featured') return p.isFeatured;
    if (filter === 'In Progress') return p.status === 'In Progress';
    if (filter === 'Completed') return p.status === 'Completed';
    return true;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-blue-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">Portfolio Showcase Projects</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Highlight flagship repositories, full-stack applications, and live deployments
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Status Filter */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 rounded-lg transition-colors ${
                filter === 'all' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              All ({projects.length})
            </button>
            <button
              onClick={() => setFilter('featured')}
              className={`px-3 py-1 rounded-lg transition-colors ${
                filter === 'featured' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Featured
            </button>
            <button
              onClick={() => setFilter('In Progress')}
              className={`px-3 py-1 rounded-lg transition-colors ${
                filter === 'In Progress' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              In Progress
            </button>
          </div>

          <button
            onClick={onOpenAddProject}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center bg-slate-900/60 border border-slate-800 rounded-3xl p-8">
          <FolderGit2 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white">No Projects Found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-6">
            Create your first project card to showcase your engineering achievements.
          </p>
          <button
            onClick={onOpenAddProject}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-colors"
          >
            Create New Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:border-slate-700 transition-all flex flex-col justify-between group"
            >
              {project.screenshotUrl ? (
                <div className="h-44 w-full overflow-hidden relative">
                  <img
                    src={project.screenshotUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                </div>
              ) : (
                <div className="h-28 w-full bg-gradient-to-br from-slate-800 to-slate-950 p-4 flex items-center justify-between">
                  <FolderGit2 className="w-8 h-8 text-slate-600" />
                  <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-slate-900/80 text-slate-300 border border-slate-700">
                    {project.status}
                  </span>
                </div>
              )}

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <button
                      onClick={() => toggleFeatureProject(project.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        project.isFeatured
                          ? 'text-amber-400 bg-amber-500/10 border border-amber-500/20'
                          : 'text-slate-600 hover:text-amber-400'
                      }`}
                      title={project.isFeatured ? 'Unpin from dashboard' : 'Pin to dashboard'}
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-slate-950 text-slate-300 border border-slate-800 rounded-md text-[10px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs">
                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                        >
                          <FolderGit2 className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 text-blue-400 hover:text-blue-300 font-medium transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onEditProject(project)}
                        className="p-1 text-slate-500 hover:text-slate-200 transition-colors"
                        title="Edit Project"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteProject(project.id)}
                        className="p-1 text-slate-500 hover:text-rose-400 transition-colors"
                        title="Delete Project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
