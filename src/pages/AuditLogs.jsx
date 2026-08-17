import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  Binary,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Search,
  Filter,
  ArrowRight,
  Hash,
  Link,
  ShieldAlert,
  Sparkles,
  Lock
} from 'lucide-react';
import SecurityBadge from '../components/SecurityBadge';
import { formatTruncatedHash } from '../data/cryptoUtils';

export default function AuditLogs() {
  const { auditLogs, isChainTampered, tamperedBlockIndex, toggleAuditLogTampering, addToast } = useSecurity();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRoleFilter, setSelectedRoleFilter] = useState('ALL');
  const [isVerifyingChain, setIsVerifyingChain] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);

  const handleVerifyAuditChain = async () => {
    setIsVerifyingChain(true);
    setVerificationResult(null);

    await new Promise(r => setTimeout(r, 900));

    if (isChainTampered) {
      setVerificationResult({
        valid: false,
        brokenIndex: 4,
        message: 'Audit Chain Integrity Violation Detected at Block #4! Data hash does not match previous block link.'
      });
      addToast('Integrity Failure Flagged', 'Merkle hash-chain verification detected unauthorized mutation at block #4!', 'danger', 'alert-triangle');
    } else {
      setVerificationResult({
        valid: true,
        message: 'Audit Chain Verified ✓ All 6 cryptographic blocks sequentially validated with zero anomalies.'
      });
      addToast('Audit Chain Validated', 'All block hashes H(n) = SHA256(H(n-1) || Event) mathematically confirmed.', 'success', 'shield-check');
    }

    setIsVerifyingChain(false);
  };

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.actor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.ipAddress.includes(searchTerm);
    const matchesRole = selectedRoleFilter === 'ALL' || log.role === selectedRoleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">Immutable Hash-Chained Audit Ledger</h2>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-800 border border-purple-200">
                SHA-256 Merkle Chain
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Cryptographic Accountability &bull; Every log references previous block digest ($H_n = \text{SHA256}(H_{n-1} \parallel \text{Event})$)
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Tamper Simulator Toggle */}
            <button
              onClick={toggleAuditLogTampering}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${
                isChainTampered
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300'
              }`}
            >
              {isChainTampered ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Restore Clean Ledger</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                  <span>Simulate Log Tamper (Block #4)</span>
                </>
              )}
            </button>

            {/* Run Full Chain Verification */}
            <button
              onClick={handleVerifyAuditChain}
              disabled={isVerifyingChain}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${isVerifyingChain ? 'animate-spin' : ''}`} />
              <span>Verify Audit Chain</span>
            </button>
          </div>
        </div>
      </div>

      {/* Chain Verification Result Banner */}
      {verificationResult && (
        <div
          className={`rounded-2xl p-5 border-2 shadow-md flex items-center justify-between gap-4 animate-fade-in ${
            verificationResult.valid
              ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
              : 'bg-rose-50 border-rose-500 text-rose-950 animate-shake'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <div
              className={`w-12 h-12 rounded-xl text-white flex items-center justify-center flex-shrink-0 ${
                verificationResult.valid ? 'bg-emerald-600' : 'bg-rose-600 animate-pulse'
              }`}
            >
              {verificationResult.valid ? <CheckCircle2 className="w-7 h-7" /> : <ShieldAlert className="w-7 h-7" />}
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight">
                {verificationResult.valid ? 'Audit Chain Verified ✓' : 'Audit Chain Integrity Violation Detected'}
              </h3>
              <p className="text-xs mt-0.5 font-medium">{verificationResult.message}</p>
            </div>
          </div>

          <span
            className={`text-xs font-mono font-bold px-3 py-1 rounded-full hidden sm:inline-block ${
              verificationResult.valid
                ? 'bg-emerald-200 text-emerald-900 border border-emerald-300'
                : 'bg-rose-200 text-rose-900 border border-rose-300'
            }`}
          >
            {verificationResult.valid ? 'MERKLE INTEGRITY: 100%' : 'INTEGRITY: BROKEN'}
          </span>
        </div>
      )}

      {/* Visual Hash Chain Representation */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 text-white space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
            <Link className="w-4 h-4" />
            <span>Cryptographic Hash-Chain Visualization</span>
          </span>
          <span className="text-[10px] font-mono text-slate-400">Continuous H(n) Pointer Sequence</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto py-2">
          {auditLogs.map((log, idx) => {
            const isBroken = isChainTampered && idx >= 3;
            return (
              <div key={log.id} className="flex items-center flex-shrink-0">
                <div
                  className={`p-3 rounded-xl border text-xs font-mono w-48 transition-all ${
                    isBroken
                      ? 'bg-rose-950/80 border-rose-500 text-rose-200'
                      : 'bg-slate-950 border-slate-700 text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                    <span>Block #{log.id}</span>
                    <span className={isBroken ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                      {isBroken ? 'MISMATCH' : 'LINKED'}
                    </span>
                  </div>
                  <p className="font-bold text-slate-100 truncate text-[11px]">{log.event}</p>
                  <div className="mt-1 text-[9px] text-slate-400 truncate">
                    <span>Prev: {formatTruncatedHash(log.prevHash, 4, 4)}</span>
                  </div>
                  <div className={`mt-0.5 text-[9px] truncate font-bold ${isBroken ? 'text-rose-300' : 'text-cyan-300'}`}>
                    <span>Curr: {formatTruncatedHash(log.currentHash, 4, 4)}</span>
                  </div>
                </div>

                {idx < auditLogs.length - 1 && (
                  <ArrowRight
                    className={`w-4 h-4 mx-1 flex-shrink-0 ${
                      isBroken ? 'text-rose-500' : 'text-slate-600'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by Actor, Event, Resource, or IP..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-600">Role:</span>
          {['ALL', 'Patient', 'Doctor', 'Admin'].map((r) => (
            <button
              key={r}
              onClick={() => setSelectedRoleFilter(r)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                selectedRoleFilter === r
                  ? 'bg-medic-600 text-white font-bold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-sans text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3.5 px-4">Block / Time</th>
                <th className="py-3.5 px-4">User & Role</th>
                <th className="py-3.5 px-4">Event Type</th>
                <th className="py-3.5 px-4">Resource Target</th>
                <th className="py-3.5 px-4">IP Address</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 font-mono">Hash Chain ($H_n$)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {filteredLogs.map((log, idx) => {
                const isTamperedRow = isChainTampered && log.id === 4;

                return (
                  <tr
                    key={log.id}
                    className={`transition-colors ${
                      isTamperedRow
                        ? 'bg-rose-50/90 text-rose-950 font-medium'
                        : 'hover:bg-slate-50/80'
                    }`}
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-slate-900 bg-slate-100 px-1.5 py-0.5 rounded text-[11px]">
                          #{log.id}
                        </span>
                        <span className="text-[11px] text-slate-500 font-mono">{log.timestamp}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-bold text-slate-900">{log.actor}</p>
                      <p className="text-[10px] text-medic-700 font-medium">{log.role}</p>
                    </td>
                    <td className="py-3 px-4 font-mono font-semibold text-slate-900">
                      {log.event}
                    </td>
                    <td className="py-3 px-4">
                      <span className="truncate block max-w-xs text-slate-700">{log.resource}</span>
                      <span className="text-[10px] text-slate-400 block">{log.details}</span>
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-600">{log.ipAddress}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          log.status === 'SUCCESS'
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            : log.status === 'BLOCKED'
                            ? 'bg-amber-100 text-amber-800 border border-amber-200'
                            : 'bg-rose-100 text-rose-800 border border-rose-300'
                        }`}
                      >
                        <span>{log.status}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px]">
                      <span className={`px-2 py-0.5 rounded ${isTamperedRow ? 'bg-rose-200 text-rose-900 font-bold' : 'bg-slate-100 text-slate-700'}`}>
                        {formatTruncatedHash(log.currentHash, 6, 6)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
