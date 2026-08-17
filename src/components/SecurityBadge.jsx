import React from 'react';
import { Shield, Lock, CheckCircle2, AlertTriangle, Key, Cpu, FileCheck } from 'lucide-react';

export default function SecurityBadge({ type = 'tls', text, size = 'sm' }) {
  const getBadgeConfig = () => {
    switch (type) {
      case 'tls':
        return {
          bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          dot: 'bg-emerald-500',
          icon: <Lock className="w-3 h-3 text-emerald-600" />,
          defaultText: 'TLS 1.3 Active'
        };
      case 'aes':
        return {
          bg: 'bg-sky-50 text-sky-700 border-sky-200',
          dot: 'bg-sky-500',
          icon: <Cpu className="w-3 h-3 text-sky-600" />,
          defaultText: 'AES-256-GCM'
        };
      case 'signature':
        return {
          bg: 'bg-teal-50 text-teal-700 border-teal-200',
          dot: 'bg-teal-500',
          icon: <FileCheck className="w-3 h-3 text-teal-600" />,
          defaultText: 'Digital Signature: Verified'
        };
      case 'verified':
        return {
          bg: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          dot: 'bg-emerald-600',
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />,
          defaultText: 'Authenticity Verified'
        };
      case 'tampered':
      case 'danger':
        return {
          bg: 'bg-rose-50 text-rose-700 border-rose-200',
          dot: 'bg-rose-500',
          icon: <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />,
          defaultText: 'Integrity Violation'
        };
      case 'warning':
        return {
          bg: 'bg-amber-50 text-amber-700 border-amber-200',
          dot: 'bg-amber-500',
          icon: <AlertTriangle className="w-3 h-3 text-amber-600" />,
          defaultText: 'Review Required'
        };
      case 'rbac':
        return {
          bg: 'bg-purple-50 text-purple-700 border-purple-200',
          dot: 'bg-purple-500',
          icon: <Shield className="w-3 h-3 text-purple-600" />,
          defaultText: 'Zero-Knowledge RBAC'
        };
      case 'key':
        return {
          bg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
          dot: 'bg-indigo-500',
          icon: <Key className="w-3 h-3 text-indigo-600" />,
          defaultText: 'ECDHE Ephemeral'
        };
      default:
        return {
          bg: 'bg-slate-100 text-slate-700 border-slate-200',
          dot: 'bg-slate-400',
          icon: <Shield className="w-3 h-3 text-slate-500" />,
          defaultText: 'Protected'
        };
    }
  };

  const config = getBadgeConfig();
  const sizeClasses = size === 'xs' ? 'px-2 py-0.5 text-xs' : size === 'md' ? 'px-3 py-1.5 text-sm' : 'px-2.5 py-1 text-xs';

  return (
    <span className={`inline-flex items-center gap-1.5 font-medium rounded-full border shadow-sm ${config.bg} ${sizeClasses}`}>
      {config.icon}
      <span>{text || config.defaultText}</span>
    </span>
  );
}
