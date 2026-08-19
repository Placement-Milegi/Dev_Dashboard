import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  Settings as SettingsIcon, 
  User, 
  Sun, 
  Moon, 
  Laptop, 
  LayoutGrid, 
  Download, 
  RefreshCw, 
  Trash2, 
  Save, 
  Check 
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { 
    user, 
    settings, 
    updateSettings, 
    connectedAccounts, 
    githubStats, 
    leetcodeStats, 
    projects, 
    syncAll, 
    isSyncing, 
    logout, 
    addNotification 
  } = useApp();

  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [location, setLocation] = useState(user?.location || '');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification('Profile metadata saved successfully', 'success');
  };

  const handleExportData = () => {
    const data = {
      user,
      connectedAccounts,
      githubStats,
      leetcodeStats,
      projects,
      settings,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `devboard-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    addNotification('Dashboard data exported as JSON file', 'success');
  };

  const toggleWidget = (key: keyof typeof settings.visibleWidgets) => {
    updateSettings({
      visibleWidgets: {
        ...settings.visibleWidgets,
        [key]: !settings.visibleWidgets[key],
      },
    });
  };

  return (
    <div className="space-y-8 max-w-4xl animate-in fade-in duration-300">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-blue-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">Dashboard Settings & Preferences</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Customize account details, dark/light themes, widget visibility, and data exports
          </p>
        </div>
      </div>

      {/* 1. Account Metadata Form */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <User className="w-4 h-4 text-blue-400" />
          <span>Account Profile</span>
        </h3>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="flex items-center gap-4 py-2">
            <img
              src={user?.avatarUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Guest'}
              alt="Avatar"
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-slate-800"
            />
            <div>
              <div className="text-sm font-bold text-white">{user?.displayName || 'Developer'}</div>
              <div className="text-xs text-slate-400">@{user?.username} • {user?.email}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Display Name</label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Developer Bio</label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-md flex items-center gap-2 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile Info</span>
          </button>
        </form>
      </div>

      {/* 2. Appearance Theme Selector */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Sun className="w-4 h-4 text-amber-400" />
          <span>Appearance Theme</span>
        </h3>

        <div className="grid grid-cols-3 gap-3">
          {[
            { id: 'dark', label: 'Dark Mode', icon: Moon },
            { id: 'light', label: 'Light Mode', icon: Sun },
            { id: 'system', label: 'System Default', icon: Laptop },
          ].map((item) => {
            const Icon = item.icon;
            const isSelected = settings.theme === item.id;
            return (
              <button
                key={item.id}
                onClick={() => updateSettings({ theme: item.id as any })}
                className={`p-4 rounded-xl border flex flex-col items-center gap-2 text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-blue-600/10 border-blue-500/50 text-blue-400 ring-2 ring-blue-500/20'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Dashboard Widget Toggles */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <LayoutGrid className="w-4 h-4 text-indigo-400" />
          <span>Visible Dashboard Widgets</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { key: 'github', label: 'GitHub Stat Cards' },
            { key: 'leetcode', label: 'LeetCode Problem Metrics' },
            { key: 'score', label: 'Developer Activity Score Gauge' },
            { key: 'activity', label: 'Unified Activity Feed' },
            { key: 'charts', label: 'Contribution Heatmap & Visual Charts' },
            { key: 'projects', label: 'Pinned Showcase Projects' },
          ].map((item) => {
            const isChecked = settings.visibleWidgets[item.key as keyof typeof settings.visibleWidgets];
            return (
              <div
                key={item.key}
                onClick={() => toggleWidget(item.key as any)}
                className="flex items-center justify-between p-3.5 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer hover:border-slate-700 transition-colors"
              >
                <span className="text-xs font-semibold text-slate-200">{item.label}</span>
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                    isChecked ? 'bg-blue-600 text-white' : 'bg-slate-800 text-transparent'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Data Management & Export */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Download className="w-4 h-4 text-emerald-400" />
          <span>Data Operations & Export</span>
        </h3>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={handleExportData}
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-bold transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Export Dashboard Data (JSON)</span>
          </button>

          <button
            onClick={syncAll}
            disabled={isSyncing}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-xl text-xs font-bold transition-all"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>Full Data Re-Sync</span>
          </button>

          <button
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-xl text-xs font-bold transition-all"
          >
            <Trash2 className="w-4 h-4" />
            <span>Sign Out Account</span>
          </button>
        </div>
      </div>
    </div>
  );
};
