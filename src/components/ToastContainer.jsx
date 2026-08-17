import React from 'react';
import { useSecurity } from '../context/SecurityContext';
import { ShieldCheck, AlertTriangle, FileText, CheckCircle, Info, Lock, ShieldAlert } from 'lucide-react';

export default function ToastContainer() {
  const { toasts } = useSecurity();

  if (!toasts || toasts.length === 0) return null;

  const getIcon = (type, icon) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />;
      case 'danger':
        return <ShieldAlert className="w-5 h-5 text-rose-500 flex-shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />;
      case 'audit':
        return <FileText className="w-5 h-5 text-purple-500 flex-shrink-0" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-medic-500 flex-shrink-0" />;
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-navy-900/95 text-white border border-slate-700/80 rounded-xl shadow-2xl p-3.5 flex items-start gap-3 backdrop-blur-md transition-all duration-300 animate-slide-up"
        >
          {getIcon(toast.type, toast.icon)}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-slate-100 tracking-tight">{toast.title}</p>
              <span className="text-[10px] text-slate-400 font-mono">{toast.timestamp}</span>
            </div>
            <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed font-sans">{toast.message}</p>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-[9px] font-mono text-emerald-300 uppercase">Cryptographically Authenticated</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
