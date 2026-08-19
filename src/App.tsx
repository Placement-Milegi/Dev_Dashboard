import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopNav } from '@/components/layout/TopNav';
import { ToastContainer } from '@/components/common/ToastContainer';
import { SearchModal } from '@/components/common/SearchModal';
import { AuthModal } from '@/components/auth/AuthModal';
import { AddProfileModal } from '@/components/profiles/AddProfileModal';
import { ProjectModal } from '@/components/projects/ProjectModal';

import { LandingPage } from '@/pages/LandingPage';
import { DashboardOverview } from '@/pages/DashboardOverview';
import { ProfilesPage } from '@/pages/ProfilesPage';
import { AnalyticsPage } from '@/pages/AnalyticsPage';
import { ActivityPage } from '@/pages/ActivityPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { Project } from '@/types';

const DashboardContent: React.FC = () => {
  const { isAuthenticated, addProject, updateProject, setIsSearchOpen } = useApp();
  const [currentPage, setCurrentPage] = useState<string>('dashboard');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isAddProfileModalOpen, setIsAddProfileModalOpen] = useState<boolean>(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState<boolean>(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Global Keyboard listener for Cmd+K / Ctrl+K search palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchOpen]);

  if (!isAuthenticated) {
    return (
      <>
        <LandingPage
          onGetStarted={() => setIsAuthModalOpen(true)}
          onExploreDemo={() => setIsAuthModalOpen(true)}
        />
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
        />
        <ToastContainer />
      </>
    );
  }

  const handleSaveProject = (projectData: Omit<Project, 'id' | 'createdAt'>, editingId?: string) => {
    if (editingId) {
      updateProject(editingId, projectData);
    } else {
      addProject(projectData);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <DashboardOverview
            onNavigate={setCurrentPage}
            onOpenAddProfile={() => setIsAddProfileModalOpen(true)}
            onOpenAddProject={() => {
              setEditingProject(null);
              setIsProjectModalOpen(true);
            }}
          />
        );
      case 'profiles':
        return <ProfilesPage onOpenAddProfile={() => setIsAddProfileModalOpen(true)} />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'activity':
        return <ActivityPage />;
      case 'projects':
        return (
          <ProjectsPage
            onOpenAddProject={() => {
              setEditingProject(null);
              setIsProjectModalOpen(true);
            }}
            onEditProject={(proj) => {
              setEditingProject(proj);
              setIsProjectModalOpen(true);
            }}
          />
        );
      case 'settings':
        return <SettingsPage />;
      default:
        return (
          <DashboardOverview
            onNavigate={setCurrentPage}
            onOpenAddProfile={() => setIsAddProfileModalOpen(true)}
            onOpenAddProject={() => {
              setEditingProject(null);
              setIsProjectModalOpen(true);
            }}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col lg:flex-row font-sans selection:bg-blue-600 selection:text-white">
      {/* Sidebar Navigation */}
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        isMobileOpen={isMobileSidebarOpen}
        setIsMobileOpen={setIsMobileSidebarOpen}
      />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        <TopNav
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          onOpenAddProfile={() => setIsAddProfileModalOpen(true)}
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto pb-24 lg:pb-12">
          {renderPage()}
        </main>
      </div>

      {/* Modals & Overlay Containers */}
      <SearchModal onNavigate={setCurrentPage} />
      <AddProfileModal
        isOpen={isAddProfileModalOpen}
        onClose={() => setIsAddProfileModalOpen(false)}
      />
      <ProjectModal
        isOpen={isProjectModalOpen}
        onClose={() => {
          setIsProjectModalOpen(false);
          setEditingProject(null);
        }}
        onSave={handleSaveProject}
        initialData={editingProject}
      />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <DashboardContent />
    </AppProvider>
  );
}
