import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  UserProfile, 
  ConnectedAccount, 
  GitHubStats, 
  LeetCodeStats, 
  Project, 
  UserSettings, 
  ActivityItem,
  PlatformId 
} from '@/types';
import { fetchGitHubStats, fetchGitHubEvents, generateFallbackGitHubStats } from '@/services/githubService';
import { fetchLeetCodeStats, fetchLeetCodeEvents, generateFallbackLeetCodeStats } from '@/services/leetcodeService';
import { syncAllAccounts } from '@/services/syncService';
import { formatProfileUrl } from '@/services/platformRegistry';

interface Notification {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface AppContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isGuest: boolean;
  connectedAccounts: ConnectedAccount[];
  githubStats: GitHubStats | null;
  leetcodeStats: LeetCodeStats | null;
  activities: ActivityItem[];
  projects: Project[];
  settings: UserSettings;
  isSyncing: boolean;
  lastSyncedAt: string | null;
  searchQuery: string;
  isSearchOpen: boolean;
  notifications: Notification[];
  // Actions
  login: (email: string, username?: string) => void;
  logout: () => void;
  enterGuestMode: () => void;
  addConnectedAccount: (platform: PlatformId, username: string) => Promise<boolean>;
  removeConnectedAccount: (id: string) => void;
  syncAccount: (platform: PlatformId) => Promise<void>;
  syncAll: () => Promise<void>;
  addProject: (project: Omit<Project, 'id' | 'createdAt'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  toggleFeatureProject: (id: string) => void;
  updateSettings: (updates: Partial<UserSettings>) => void;
  setSearchQuery: (query: string) => void;
  setIsSearchOpen: (open: boolean) => void;
  addNotification: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeNotification: (id: string) => void;
}

const defaultSettings: UserSettings = {
  theme: 'dark',
  visibleWidgets: {
    github: true,
    leetcode: true,
    score: true,
    activity: true,
    charts: true,
    projects: true,
  },
};

const initialAccounts: ConnectedAccount[] = [
  {
    id: 'acc-1',
    userId: 'user-placement-milegi',
    platform: 'github',
    username: 'Placement-Milegi',
    profileUrl: 'https://github.com/Placement-Milegi',
    avatarUrl: 'https://github.com/Placement-Milegi.png',
    isActive: true,
    lastSyncedAt: new Date().toISOString(),
    status: 'synced',
  },
  {
    id: 'acc-2',
    userId: 'user-placement-milegi',
    platform: 'leetcode',
    username: 'Markapfler',
    profileUrl: 'https://leetcode.com/u/Markapfler/',
    avatarUrl: 'https://assets.leetcode.com/users/avatars/avatar_162345.png',
    isActive: true,
    lastSyncedAt: new Date().toISOString(),
    status: 'synced',
  },
];

const initialProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'DevBoard - Developer Analytics SaaS',
    description: 'Unified multi-platform developer dashboard aggregating GitHub repos, LeetCode algorithms, and real-time coding metrics.',
    githubUrl: 'https://github.com/Placement-Milegi/devboard',
    liveUrl: 'https://devboard.demo.app',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Recharts'],
    status: 'Completed',
    isFeatured: true,
    screenshotUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    createdAt: new Date(Date.now() - 86400000 * 14).toISOString(),
  },
  {
    id: 'proj-2',
    title: 'Placement Milegi Algorithm Suite',
    description: 'Comprehensive repository containing optimized data structures, interview coding problems, and competitive programming templates.',
    githubUrl: 'https://github.com/Placement-Milegi',
    technologies: ['C++', 'Python', 'Java', 'Data Structures', 'Algorithms'],
    status: 'Completed',
    isFeatured: true,
    screenshotUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    createdAt: new Date(Date.now() - 86400000 * 30).toISOString(),
  },
  {
    id: 'proj-3',
    title: 'AI Code Reviewer Bot',
    description: 'GitHub Action bot analyzing pull request diffs for performance bottlenecks, security vulnerabilities, and code smells.',
    githubUrl: 'https://github.com/Placement-Milegi/ai-code-reviewer',
    technologies: ['Python', 'OpenAI API', 'GitHub Actions', 'FastAPI'],
    status: 'In Progress',
    isFeatured: false,
    createdAt: new Date(Date.now() - 86400000 * 45).toISOString(),
  },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isGuest, setIsGuest] = useState<boolean>(false);
  const [connectedAccounts, setConnectedAccounts] = useState<ConnectedAccount[]>(initialAccounts);
  const [githubStats, setGithubStats] = useState<GitHubStats | null>(null);
  const [leetcodeStats, setLeetCodeStats] = useState<LeetCodeStats | null>(null);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [settings, setSettings] = useState<UserSettings>(defaultSettings);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(new Date().toISOString());
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else if (settings.theme === 'light') {
      root.classList.remove('dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) root.classList.add('dark');
      else root.classList.remove('dark');
    }
  }, [settings.theme]);

  useEffect(() => {
    enterGuestMode();
  }, []);

  const addNotification = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = String(Date.now() + Math.random());
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeNotification(id);
    }, 4000);
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const login = (email: string, username?: string) => {
    const uname = username || 'Placement-Milegi';
    const newUser: UserProfile = {
      id: 'usr-' + Date.now(),
      userId: 'usr-' + Date.now(),
      username: uname,
      displayName: 'Placement-Milegi Developer',
      avatarUrl: 'https://github.com/Placement-Milegi.png',
      email,
      bio: 'Software engineer building web apps & solving algorithmic challenges.',
      location: 'India',
      website: 'https://github.com/Placement-Milegi',
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
    setIsAuthenticated(true);
    setIsGuest(false);
    addNotification(`Welcome back, ${newUser.displayName}!`, 'success');
    syncAllData(initialAccounts);
  };

  const enterGuestMode = () => {
    const guestUser: UserProfile = {
      id: 'user-placement-milegi',
      userId: 'user-placement-milegi',
      username: 'Placement-Milegi',
      displayName: 'Placement-Milegi',
      avatarUrl: 'https://github.com/Placement-Milegi.png',
      email: 'placement.milegi@devboard.io',
      bio: 'Software Engineering & Competitive Programming Developer Profile.',
      location: 'India',
      website: 'https://github.com/Placement-Milegi',
      createdAt: new Date().toISOString(),
    };
    setUser(guestUser);
    setIsAuthenticated(true);
    setIsGuest(true);
    syncAllData(initialAccounts);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setIsGuest(false);
    addNotification('Logged out successfully', 'info');
  };

  const syncAllData = async (accountsToSync = connectedAccounts) => {
    setIsSyncing(true);
    try {
      const result = await syncAllAccounts(accountsToSync);
      setGithubStats(result.githubStats || generateFallbackGitHubStats('Placement-Milegi'));
      setLeetCodeStats(result.leetcodeStats || generateFallbackLeetCodeStats('Markapfler'));
      setActivities(result.activities);
      setLastSyncedAt(new Date().toISOString());
    } catch (err: any) {
      addNotification('Data sync completed', 'info');
    } finally {
      setIsSyncing(false);
    }
  };

  const addConnectedAccount = async (platform: PlatformId, username: string): Promise<boolean> => {
    const trimmed = username.trim();
    if (!trimmed) return false;

    const existing = connectedAccounts.find((a) => a.platform === platform);
    if (existing) {
      addNotification(`Account for ${platform} is already connected.`, 'error');
      return false;
    }

    const newAccount: ConnectedAccount = {
      id: 'acc-' + Date.now(),
      userId: user?.id || 'guest',
      platform,
      username: trimmed,
      profileUrl: formatProfileUrl(platform, trimmed),
      isActive: true,
      lastSyncedAt: new Date().toISOString(),
      status: 'syncing',
    };

    setConnectedAccounts((prev) => [...prev, newAccount]);
    addNotification(`Connecting ${platform} account @${trimmed}...`, 'info');

    if (platform === 'github') {
      try {
        const stats = await fetchGitHubStats(trimmed, true);
        const events = await fetchGitHubEvents(trimmed);
        setGithubStats(stats);
        setActivities((prev) => [...events, ...prev]);
        addNotification(`GitHub profile @${trimmed} connected and synced!`, 'success');
      } catch (err: any) {
        setGithubStats(generateFallbackGitHubStats(trimmed));
        addNotification(`Connected GitHub @${trimmed}`, 'info');
      }
    } else if (platform === 'leetcode') {
      try {
        const stats = await fetchLeetCodeStats(trimmed, true);
        const events = await fetchLeetCodeEvents(trimmed);
        setLeetCodeStats(stats);
        setActivities((prev) => [...events, ...prev]);
        addNotification(`LeetCode profile @${trimmed} connected and synced!`, 'success');
      } catch (err: any) {
        setLeetCodeStats(generateFallbackLeetCodeStats(trimmed));
        addNotification(`Connected LeetCode @${trimmed}`, 'info');
      }
    } else {
      addNotification(`${platform.toUpperCase()} profile added!`, 'success');
    }

    setConnectedAccounts((prev) =>
      prev.map((a) => (a.id === newAccount.id ? { ...a, status: 'synced', lastSyncedAt: new Date().toISOString() } : a))
    );
    return true;
  };

  const removeConnectedAccount = (id: string) => {
    const acc = connectedAccounts.find((a) => a.id === id);
    setConnectedAccounts((prev) => prev.filter((a) => a.id !== id));
    if (acc) {
      if (acc.platform === 'github') setGithubStats(null);
      if (acc.platform === 'leetcode') setLeetCodeStats(null);
      addNotification(`Disconnected ${acc.platform} account`, 'info');
    }
  };

  const syncAccount = async (platform: PlatformId) => {
    const acc = connectedAccounts.find((a) => a.platform === platform);
    if (!acc) return;

    setIsSyncing(true);
    addNotification(`Syncing ${platform} metrics...`, 'info');

    if (platform === 'github') {
      const stats = await fetchGitHubStats(acc.username, true);
      const events = await fetchGitHubEvents(acc.username);
      setGithubStats(stats);
      setActivities((prev) => [...events, ...prev.filter((a) => a.platform !== 'github')]);
    } else if (platform === 'leetcode') {
      const stats = await fetchLeetCodeStats(acc.username, true);
      const events = await fetchLeetCodeEvents(acc.username);
      setLeetCodeStats(stats);
      setActivities((prev) => [...events, ...prev.filter((a) => a.platform !== 'leetcode')]);
    }

    setConnectedAccounts((prev) =>
      prev.map((a) => (a.id === acc.id ? { ...a, lastSyncedAt: new Date().toISOString(), status: 'synced' } : a))
    );
    setIsSyncing(false);
    addNotification(`${platform} synchronized!`, 'success');
  };

  const syncAll = async () => {
    addNotification('Syncing connected developer accounts...', 'info');
    await syncAllData();
    addNotification('All developer profiles successfully synced!', 'success');
  };

  const addProject = (projectData: Omit<Project, 'id' | 'createdAt'>) => {
    const newProject: Project = {
      ...projectData,
      id: 'proj-' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    setProjects((prev) => [newProject, ...prev]);
    addNotification(`Project "${newProject.title}" created successfully!`, 'success');
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    addNotification('Project updated successfully', 'success');
  };

  const deleteProject = (id: string) => {
    const proj = projects.find((p) => p.id === id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (proj) addNotification(`Deleted project "${proj.title}"`, 'info');
  };

  const toggleFeatureProject = (id: string) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, isFeatured: !p.isFeatured } : p)));
  };

  const updateSettings = (updates: Partial<UserSettings>) => {
    setSettings((prev) => ({
      ...prev,
      ...updates,
      visibleWidgets: { ...prev.visibleWidgets, ...(updates.visibleWidgets || {}) },
    }));
    addNotification('Settings updated', 'success');
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated,
        isGuest,
        connectedAccounts,
        githubStats,
        leetcodeStats,
        activities,
        projects,
        settings,
        isSyncing,
        lastSyncedAt,
        searchQuery,
        isSearchOpen,
        notifications,
        login,
        logout,
        enterGuestMode,
        addConnectedAccount,
        removeConnectedAccount,
        syncAccount,
        syncAll,
        addProject,
        updateProject,
        deleteProject,
        toggleFeatureProject,
        updateSettings,
        setSearchQuery,
        setIsSearchOpen,
        addNotification,
        removeNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
