import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  ShieldAlert,
  Users,
  ShieldCheck,
  Activity,
  AlertTriangle,
  Lock,
  EyeOff,
  Flame,
  Radio,
  FileCheck2,
  CheckCircle2,
  Server,
  ArrowRight
} from 'lucide-react';
import SecurityBadge from '../components/SecurityBadge';

export default function AdminDashboard() {
  const { alerts, isChainTampered, setActiveTab, logSecurityEvent, addToast } = useSecurity();

  const [quarantinedIps, setQuarantinedIps] = useState(['198.51.100.204', '203.0.113.140']);

  const handleQuarantine = (ip) => {
    if (!quarantinedIps.includes(ip)) {
      setQuarantinedIps(prev => [...prev, ip]);
      addToast('IP Blacklisted by Snort IDS', `Firewall rule committed: Dropping all frames from ${ip}`, 'danger', 'shield-alert');
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Admin Header with Strict Zero-Knowledge Privacy Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-900 rounded-2xl p-6 lg:p-8 text-white shadow-xl relative overflow-hidden border border-slate-800">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/90 border border-purple-500/50 text-xs font-mono text-purple-300 mb-2">
              <EyeOff className="w-3.5 h-3.5 text-purple-400" />
              <span>Zero-Knowledge RBAC Enforcement Active</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-black tracking-tight">
              SecOps Security Operations & Telemetry
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              Administrator clearance: Telemetry, audit integrity, and IDS firewall monitoring only.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('audit-logs')}
            className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all self-start md:self-auto"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Verify Audit Chain Ledger</span>
          </button>
        </div>

        {/* Mandatory Zero-Knowledge Privacy Banner */}
        <div className="mt-4 p-3.5 bg-purple-900/40 border border-purple-700/50 rounded-xl flex items-start gap-3">
          <Lock className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-purple-200 leading-relaxed">
            <strong>Privacy Policy MED-SEC-04:</strong> Administrators do not possess cryptographic decryption keys for Protected Health Information (PHI). Clinical records and consultation videos remain client-side encrypted at all times.
          </p>
        </div>
      </div>

      {/* Admin KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Total User Identities</span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900">1,420</span>
            <span className="text-[11px] text-emerald-600 font-bold">+18 today</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">84 Doctors &bull; 1,336 Patients</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Encrypted Sessions</span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900">3,890</span>
            <span className="text-[11px] text-sky-600 font-bold">100% TLS 1.3</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">0 Fallbacks to TLS 1.2</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">IDS & Snort Alerts</span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-black text-rose-600">{alerts.length} Flagged</span>
            <span className="text-[11px] text-rose-700 font-bold bg-rose-50 px-1.5 py-0.5 rounded">Active</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">1 Critical &bull; 1 High</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Audit Ledger Status</span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className={`text-2xl font-black ${isChainTampered ? 'text-rose-600' : 'text-emerald-600'}`}>
              {isChainTampered ? 'Tamper Alert' : '100% Intact'}
            </span>
            <span className="text-[11px] font-mono text-purple-700 font-bold">SHA-256</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">6 Blocks Sequentially Verified</p>
        </div>
      </div>

      {/* Security Telemetry & Charts Visualization Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Security Events Over Time */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Security Telemetry (Last 24 Hours)</h3>
              <p className="text-xs text-slate-500">Hourly volume of authentic vs. blocked requests</p>
            </div>
            <span className="text-[10px] font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
              Real-time Ingestion
            </span>
          </div>

          {/* Bar Chart Representation */}
          <div className="h-48 flex items-end justify-between gap-2 pt-6 px-2">
            {[
              { time: '00:00', ok: 45, bad: 2 },
              { time: '04:00', ok: 20, bad: 1 },
              { time: '08:00', ok: 95, bad: 6 },
              { time: '12:00', ok: 130, bad: 14 },
              { time: '16:00', ok: 110, bad: 4 },
              { time: '20:00', ok: 65, bad: 2 }
            ].map((bar, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <div className="w-full max-w-[32px] flex flex-col gap-0.5">
                  <div
                    className="w-full bg-rose-500 rounded-t"
                    style={{ height: `${bar.bad * 4}px` }}
                    title={`Blocked: ${bar.bad}`}
                  ></div>
                  <div
                    className="w-full bg-medic-500 rounded-b"
                    style={{ height: `${bar.ok}px` }}
                    title={`Authenticated: ${bar.ok}`}
                  ></div>
                </div>
                <span className="text-[10px] font-mono text-slate-400">{bar.time}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-6 pt-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-medic-500"></span>
              <span className="text-slate-600 font-medium">Authenticated TLS Sessions (98.2%)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-rose-500"></span>
              <span className="text-slate-600 font-medium">Blocked Threat Probes (1.8%)</span>
            </div>
          </div>
        </div>

        {/* Chart 2: Attack Attempts by Vector */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Attack Attempts by Vector</h3>
              <p className="text-xs text-slate-500">Categorized by Snort Deep Packet Engine</p>
            </div>
            <span className="text-[10px] font-mono bg-rose-50 text-rose-700 border border-rose-200 px-2 py-0.5 rounded">
              IDS Enforced
            </span>
          </div>

          <div className="space-y-3 pt-2">
            {[
              { name: 'ARP Spoofing / Gateway Poisoning', count: 420, percent: 64, color: 'bg-rose-500' },
              { name: 'Replay Attack Nonce Collision', count: 112, percent: 18, color: 'bg-amber-500' },
              { name: 'Prescription Digital Signature Tamper', count: 58, percent: 10, color: 'bg-purple-500' },
              { name: 'Unauthenticated Handshake Probe', count: 48, percent: 8, color: 'bg-sky-500' }
            ].map((v, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-800">{v.name}</span>
                  <span className="font-mono text-slate-500 font-bold">{v.count} dropped ({v.percent}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${v.color}`} style={{ width: `${v.percent}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Security Alerts Console & Threat Isolation */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Active Security Incident Queue</h3>
            <p className="text-xs text-slate-500">Real-time threat containment and IP blacklisting</p>
          </div>
          <button
            onClick={() => setActiveTab('attack-lab')}
            className="text-xs font-bold text-medic-600 hover:text-medic-700 flex items-center gap-1"
          >
            <span>Simulate Attacks in Lab</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {alerts.map((alt) => (
            <div key={alt.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      alt.severity === 'Critical'
                        ? 'bg-rose-100 text-rose-800'
                        : alt.severity === 'High'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-sky-100 text-sky-800'
                    }`}
                  >
                    {alt.severity}
                  </span>
                  <span className="font-bold text-xs text-slate-900">{alt.title}</span>
                  <span className="text-[10px] text-slate-400 font-mono">({alt.timestamp})</span>
                </div>
                <p className="text-xs text-slate-600">{alt.description}</p>
                <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500">
                  <span>Source IP: {alt.sourceIp}</span>
                  <span>&bull;</span>
                  <span>Rule: {alt.rule}</span>
                  <span>&bull;</span>
                  <span className="text-emerald-600 font-bold">{alt.status}</span>
                </div>
              </div>

              <button
                onClick={() => handleQuarantine(alt.sourceIp)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors self-start sm:self-center ${
                  quarantinedIps.includes(alt.sourceIp)
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    : 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm'
                }`}
              >
                {quarantinedIps.includes(alt.sourceIp) ? 'Quarantined ✓' : 'Quarantine Source IP'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
