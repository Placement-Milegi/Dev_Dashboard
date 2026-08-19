import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PLATFORMS, validateUsername, getPlatformMeta } from '@/services/platformRegistry';
import { PlatformId } from '@/types';
import { X, Plus, AlertCircle, ExternalLink, CheckCircle2 } from 'lucide-react';

interface AddProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddProfileModal: React.FC<AddProfileModalProps> = ({ isOpen, onClose }) => {
  const { addConnectedAccount, connectedAccounts } = useApp();
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>('github');
  const [username, setUsername] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const connectedPlatformIds = connectedAccounts.map((a) => a.platform);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validation = validateUsername(selectedPlatform, username);
    if (!validation.valid) {
      setError(validation.message || 'Invalid username');
      return;
    }

    setLoading(true);
    const success = await addConnectedAccount(selectedPlatform, username);
    setLoading(false);

    if (success) {
      setUsername('');
      onClose();
    }
  };

  const meta = getPlatformMeta(selectedPlatform);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 text-slate-200 relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Connect Developer Platform</h2>
            <p className="text-xs text-slate-400">Select a platform and enter your handle or profile link</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Platform Selection Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-6 max-h-48 overflow-y-auto p-1">
          {Object.values(PLATFORMS).map((p) => {
            const isConnected = connectedPlatformIds.includes(p.id);
            const isSelected = selectedPlatform === p.id;

            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSelectedPlatform(p.id);
                  setError(null);
                }}
                className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                  isSelected
                    ? 'bg-blue-600/10 border-blue-500/50 ring-2 ring-blue-500/20 text-white'
                    : 'bg-slate-950/50 border-slate-800 hover:bg-slate-800/60 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="text-xs font-bold">{p.name}</span>
                  {isConnected && (
                    <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-500/20 text-emerald-400 rounded">
                      Connected
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-slate-400 line-clamp-1">{p.description}</span>
              </button>
            );
          })}
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-400 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              {meta.name} Username or Handle
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={meta.placeholder}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div className="p-3 rounded-xl bg-slate-950/50 border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
            <span>Expected Profile URL:</span>
            <span className="font-mono text-blue-400 truncate max-w-[220px]">
              {username ? meta.urlPattern.replace('{username}', username) : meta.urlPattern}
            </span>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-blue-500/20 flex items-center gap-2 transition-all"
            >
              {loading ? (
                <span>Syncing & Validating...</span>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Connect {meta.name}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
