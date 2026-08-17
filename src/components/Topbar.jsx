import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  Menu,
  Bell,
  Shield,
  Lock,
  Cpu,
  KeyRound,
  CheckCircle,
  AlertTriangle,
  ExternalLink,
  ChevronDown,
  LogIn,
  Layers
} from 'lucide-react';
import SecurityBadge from './SecurityBadge';

export default function Topbar({ setMobileOpen }) {
  const { currentRole, currentUser, activeTab, setActiveTab, alerts, isChainTampered, prescriptionTampered } = useSecurity();
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const activeAlerts = alerts.filter(a => a.status !== 'Resolved');

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return currentRole === 'doctor' ? 'Doctor Clinical Console' : 'Patient Health Portal';
      case 'admin-dashboard':
        return 'SecOps Security & Compliance Center';
      case 'consultations':
        return 'Encrypted Telemedicine Consultations';
      case 'records':
        return 'Patient Encrypted Health Records';
      case 'prescriptions':
        return 'Prescription Management & Digital Signatures';
      case 'prescription-verify':
        return 'Public Prescription Verification Engine';
      case 'upload':
        return 'Secure 5-Stage Document Cryptographic Pipeline';
      case 'messages':
        return 'End-to-End Encrypted Clinical Messaging';
      case 'security-center':
        return 'MediCrypt 8-Layer Defense Architecture';
      case 'attack-lab':
        return 'Attack Simulation & Wireshark Defense Lab';
      case 'audit-logs':
        return 'Immutable Hash-Chained Audit Ledger';
      case 'profile':
        return 'Cryptographic Identity & Credentials';
      case 'settings':
        return 'Security Policy & Key Management';
      case 'login':
        return 'Authentication & Zero-Knowledge Login';
      case 'register':
        return 'New Identity Registration & Keypair Generation';
      default:
        return 'MediCrypt Secure Portal';
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm px-4 lg:px-8 py-3.5 flex items-center justify-between">
      {/* Left: Mobile Toggle & Page Info */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base lg:text-lg font-bold text-slate-900 tracking-tight">
              {getPageTitle()}
            </h1>
            {isChainTampered && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 border border-rose-300 animate-pulse">
                <AlertTriangle className="w-3 h-3 text-rose-600" />
                Audit Tampering Detected
              </span>
            )}
            {prescriptionTampered && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-300">
                <AlertTriangle className="w-3 h-3 text-amber-600" />
                Rx Modified
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-500 hidden sm:block">
            MediCrypt End-to-End Encrypted Healthcare Framework &bull; Zero-Knowledge Architecture
          </p>
        </div>
      </div>

      {/* Right: Security Status Pills & Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Real-time Security Telemetry Indicators */}
        <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200">
          <div className="flex items-center gap-1 text-[11px] font-medium text-slate-600">
            <Lock className="w-3 h-3 text-emerald-600" />
            <span className="font-mono text-emerald-700 font-semibold">TLS 1.3</span>
          </div>
          <span className="text-slate-300">|</span>
          <div className="flex items-center gap-1 text-[11px] font-medium text-slate-600">
            <Cpu className="w-3 h-3 text-sky-600" />
            <span className="font-mono text-sky-700 font-semibold">AES-256-GCM</span>
          </div>
          <span className="text-slate-300">|</span>
          <div className="flex items-center gap-1 text-[11px] font-medium text-slate-600">
            <Shield className="w-3 h-3 text-purple-600" />
            <span className="font-mono text-purple-700 font-semibold">RBAC-ZK</span>
          </div>
        </div>

        {/* Attack Lab Shortcut Button */}
        <button
          onClick={() => setActiveTab('attack-lab')}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-300 text-xs font-semibold hover:bg-amber-100 transition-colors shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
          <span>Attack Lab</span>
        </button>

        {/* Standalone Auth Screen Toggle */}
        <button
          onClick={() => setActiveTab(activeTab === 'login' ? 'dashboard' : 'login')}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-300"
          title="Toggle Auth Screens"
        >
          <LogIn className="w-3.5 h-3.5 text-slate-600" />
          <span className="hidden sm:inline">{activeTab === 'login' ? 'Portal' : 'Login Demo'}</span>
        </button>

        {/* Security Alerts Dropdown */}
        <div className="relative">
          <button
            onClick={() => setAlertsOpen(!alertsOpen)}
            className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors border border-slate-200"
            title="Security Notifications"
          >
            <Bell className="w-4 h-4" />
            {activeAlerts.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
                {activeAlerts.length}
              </span>
            )}
          </button>

          {alertsOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-white border border-slate-200 shadow-xl z-50 p-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-medic-600" />
                  <span className="font-bold text-xs text-slate-800">Cybersecurity Alert Center</span>
                </div>
                <span className="text-[10px] font-mono bg-rose-50 text-rose-700 border border-rose-200 px-1.5 py-0.5 rounded">
                  Snort IDS Active
                </span>
              </div>

              <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto mt-2">
                {alerts.map((alt) => (
                  <div key={alt.id} className="py-2 text-left">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded uppercase ${
                        alt.severity === 'Critical' ? 'bg-rose-100 text-rose-800' :
                        alt.severity === 'High' ? 'bg-amber-100 text-amber-800' :
                        alt.severity === 'Medium' ? 'bg-sky-100 text-sky-800' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {alt.severity}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{alt.timestamp}</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-900 mt-1">{alt.title}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{alt.description}</p>
                    <div className="mt-1 flex items-center gap-2 text-[10px] font-mono text-slate-400">
                      <span>Source: {alt.sourceIp}</span>
                      <span>&bull;</span>
                      <span className="text-emerald-600 font-medium">{alt.status}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 mt-2 border-t border-slate-100 text-center">
                <button
                  onClick={() => {
                    setActiveTab('admin-dashboard');
                    setAlertsOpen(false);
                  }}
                  className="text-xs font-semibold text-medic-600 hover:text-medic-700"
                >
                  View All IDS & Firewall Telemetry &rarr;
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Info */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-8 h-8 rounded-full object-cover border-2 border-medic-500"
          />
          <div className="hidden md:block text-left">
            <p className="text-xs font-bold text-slate-800 leading-tight">{currentUser.name}</p>
            <p className="text-[10px] font-medium text-medic-600">{currentUser.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
