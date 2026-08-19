import React from 'react';
import { useApp } from '@/context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { notifications, removeNotification } = useApp();

  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-md w-full px-4 pointer-events-none">
      {notifications.map((n) => (
        <div
          key={n.id}
          className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl border shadow-xl backdrop-blur-md transition-all duration-300 transform translate-y-0 animate-in slide-in-from-bottom-3 ${
            n.type === 'success'
              ? 'bg-emerald-950/90 border-emerald-800/50 text-emerald-200'
              : n.type === 'error'
              ? 'bg-rose-950/90 border-rose-800/50 text-rose-200'
              : 'bg-slate-900/90 border-slate-800 text-slate-200'
          }`}
        >
          <div className="mt-0.5 shrink-0">
            {n.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
            {n.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-400" />}
            {n.type === 'info' && <Info className="w-5 h-5 text-blue-400" />}
          </div>

          <div className="flex-1 text-sm font-medium leading-relaxed">{n.message}</div>

          <button
            onClick={() => removeNotification(n.id)}
            className="text-slate-400 hover:text-white transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
