import React from 'react';
import { useApp } from '@/context/AppContext';
import { getPlatformMeta } from '@/services/platformRegistry';
import { 
  Plus, 
  RefreshCw, 
  Trash2, 
  ExternalLink, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  UserCheck 
} from 'lucide-react';

interface ProfilesPageProps {
  onOpenAddProfile: () => void;
}

export const ProfilesPage: React.FC<ProfilesPageProps> = ({ onOpenAddProfile }) => {
  const { connectedAccounts, removeConnectedAccount, syncAccount, isSyncing } = useApp();

  const timeAgo = (dateStr?: string) => {
    if (!dateStr) return 'Never synced';
    const seconds = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    const mins = Math.floor(seconds / 60);
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-blue-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">Connected Developer Profiles</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-xl">
            Manage your developer handles across platforms. Synchronize metrics, check status, or integrate additional custom coding accounts.
          </p>
        </div>

        <button
          onClick={onOpenAddProfile}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-blue-500/20 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Connect New Profile</span>
        </button>
      </div>

      {connectedAccounts.length === 0 ? (
        <div className="py-16 text-center bg-slate-900/60 border border-slate-800 rounded-3xl p-8">
          <UserCheck className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white">No Profiles Connected Yet</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-6">
            Connect your GitHub, LeetCode, or competitive programming handles to start fetching stats.
          </p>
          <button
            onClick={onOpenAddProfile}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-colors"
          >
            Connect First Profile
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {connectedAccounts.map((account) => {
            const meta = getPlatformMeta(account.platform);

            return (
              <div
                key={account.id}
                className="bg-slate-900 border border-slate-800/90 rounded-2xl p-6 shadow-sm hover:border-slate-700/80 transition-all relative overflow-hidden group"
              >
                {/* Platform color accent indicator */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ backgroundColor: meta.color }}
                />

                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {account.avatarUrl ? (
                      <img
                        src={account.avatarUrl}
                        alt={account.username}
                        className="w-11 h-11 rounded-2xl object-cover ring-2 ring-slate-800"
                      />
                    ) : (
                      <div
                        className="w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-white text-lg shadow-inner"
                        style={{ backgroundColor: meta.color }}
                      >
                        {meta.name.charAt(0)}
                      </div>
                    )}

                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-white">@{account.username}</h3>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${meta.bgColor}`}>
                          {meta.name}
                        </span>
                      </div>
                      <span className="text-xs text-slate-400 line-clamp-1">{meta.description}</span>
                    </div>
                  </div>

                  <a
                    href={account.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
                    title="Open External Profile"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-500">Status</span>
                    <span className="flex items-center gap-1.5 font-semibold text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Active & Synced</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-500">Last Synchronized</span>
                    <span className="flex items-center gap-1 font-mono text-slate-400">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span>{timeAgo(account.lastSyncedAt)}</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-500">Public Profile Link</span>
                    <span className="font-mono text-blue-400 truncate max-w-[200px]">
                      {account.profileUrl}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800/60">
                  <button
                    onClick={() => syncAccount(account.platform)}
                    disabled={isSyncing}
                    className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition-colors"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                    <span>Force Refresh</span>
                  </button>

                  <button
                    onClick={() => removeConnectedAccount(account.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-rose-400 hover:bg-rose-500/10 rounded-xl text-xs font-semibold transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Disconnect</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
