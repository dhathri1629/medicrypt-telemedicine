import React from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  ShieldCheck,
  LayoutDashboard,
  Video,
  FileText,
  FileCheck2,
  UploadCloud,
  MessageSquareLock,
  ShieldAlert,
  Flame,
  Binary,
  Shield,
  Settings,
  UserCheck,
  Lock,
  Sparkles
} from 'lucide-react';

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const { currentRole, switchRole, activeTab, setActiveTab, currentUser, alerts } = useSecurity();

  const unreadAlertsCount = alerts.filter(a => a.severity === 'Critical' || a.severity === 'High').length;

  const navItems = [
    {
      id: currentRole === 'admin' ? 'admin-dashboard' : 'dashboard',
      label: currentRole === 'patient' ? 'Patient Dashboard' : currentRole === 'doctor' ? 'Doctor Console' : 'SecOps Dashboard',
      icon: LayoutDashboard,
      roles: ['patient', 'doctor', 'admin']
    },
    {
      id: 'consultations',
      label: 'Consultations',
      icon: Video,
      badge: currentRole === 'doctor' ? '6 Today' : '1 Active',
      roles: ['patient', 'doctor']
    },
    {
      id: 'records',
      label: 'Medical Records',
      icon: FileText,
      badge: 'AES-256',
      roles: ['patient', 'doctor']
    },
    {
      id: 'prescriptions',
      label: 'Prescriptions',
      icon: FileCheck2,
      badge: 'Signed',
      roles: ['patient', 'doctor']
    },
    {
      id: 'prescription-verify',
      label: 'Verify Prescription',
      icon: ShieldCheck,
      badge: 'Public Key',
      roles: ['patient', 'doctor', 'admin']
    },
    {
      id: 'upload',
      label: 'Secure Upload',
      icon: UploadCloud,
      badge: '5-Stage',
      roles: ['patient', 'doctor']
    },
    {
      id: 'messages',
      label: 'Secure Messages',
      icon: MessageSquareLock,
      badge: 'E2EE',
      roles: ['patient', 'doctor']
    },
    {
      divider: true,
      label: 'CYBERSECURITY & DEFENSE'
    },
    {
      id: 'security-center',
      label: 'Security Center',
      icon: Shield,
      badge: '8 Layers',
      roles: ['patient', 'doctor', 'admin']
    },
    {
      id: 'attack-lab',
      label: 'Attack Simulation Lab',
      icon: Flame,
      highlight: true,
      badge: 'CNS DEMO',
      roles: ['patient', 'doctor', 'admin']
    },
    {
      id: 'audit-logs',
      label: 'Audit Logs',
      icon: Binary,
      badge: 'Hash-Chain',
      roles: ['patient', 'doctor', 'admin']
    },
    {
      id: 'admin-dashboard',
      label: 'Admin SecOps',
      icon: ShieldAlert,
      badge: `${unreadAlertsCount} Alerts`,
      roles: ['patient', 'doctor', 'admin']
    },
    {
      divider: true,
      label: 'ACCOUNT'
    },
    {
      id: 'profile',
      label: 'Profile & Keys',
      icon: UserCheck,
      roles: ['patient', 'doctor', 'admin']
    },
    {
      id: 'settings',
      label: 'Security Settings',
      icon: Settings,
      roles: ['patient', 'doctor', 'admin']
    }
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    if (setMobileOpen) setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-72 bg-navy-900 text-slate-200 flex flex-col border-r border-slate-800 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-medic-600 via-medic-500 to-shield-cyan flex items-center justify-center shadow-subtle-glow">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg text-white tracking-tight">Medi</span>
                <span className="font-bold text-lg text-medic-400 tracking-tight">Crypt</span>
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-medic-950 text-medic-300 border border-medic-800/60">
                  v2.6
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">E2EE Telemedicine Defense</p>
            </div>
          </div>
        </div>

        {/* Global Connection Security Pill */}
        <div className="mx-4 mt-3 p-2.5 rounded-lg bg-slate-950/60 border border-emerald-900/40 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping absolute inset-0 opacity-75"></div>
            </div>
            <div>
              <div className="text-[11px] font-semibold text-emerald-300 flex items-center gap-1">
                <span>TLS 1.3 Active</span>
                <Lock className="w-2.5 h-2.5" />
              </div>
              <div className="text-[10px] text-slate-400 font-mono">ECDHE-AES256-GCM</div>
            </div>
          </div>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800/40">
            SECURE
          </span>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {navItems.map((item, index) => {
            if (item.divider) {
              return (
                <div key={index} className="pt-4 pb-1 px-3">
                  <p className="text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                    {item.label}
                  </p>
                </div>
              );
            }

            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-medic-600/90 text-white font-semibold shadow-sm'
                    : item.highlight
                    ? 'text-amber-300 hover:bg-amber-950/30 hover:text-amber-200 border border-amber-500/20'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive
                        ? 'text-white'
                        : item.highlight
                        ? 'text-amber-400'
                        : 'text-slate-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                      isActive
                        ? 'bg-medic-700/80 text-white'
                        : item.highlight
                        ? 'bg-amber-950 text-amber-300 border border-amber-700/50 font-bold animate-pulse'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Quick Role Switcher (For CNS Project Viva / Evaluator Demo) */}
        <div className="p-3 mx-3 mb-3 rounded-xl bg-slate-950/80 border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Demo Role Switcher
            </span>
            <Sparkles className="w-3 h-3 text-medic-400" />
          </div>
          <div className="grid grid-cols-3 gap-1 bg-slate-900 p-1 rounded-lg">
            <button
              onClick={() => switchRole('patient')}
              className={`py-1 text-[11px] font-medium rounded transition-colors ${
                currentRole === 'patient'
                  ? 'bg-medic-600 text-white font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Patient
            </button>
            <button
              onClick={() => switchRole('doctor')}
              className={`py-1 text-[11px] font-medium rounded transition-colors ${
                currentRole === 'doctor'
                  ? 'bg-medic-600 text-white font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Doctor
            </button>
            <button
              onClick={() => switchRole('admin')}
              className={`py-1 text-[11px] font-medium rounded transition-colors ${
                currentRole === 'admin'
                  ? 'bg-medic-600 text-white font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Admin
            </button>
          </div>

          <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center gap-2">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-7 h-7 rounded-full object-cover border border-slate-700"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-semibold text-slate-200 truncate">
                {currentUser.name}
              </p>
              <p className="text-[10px] text-medic-400 truncate font-mono">
                {currentUser.role}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
