import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  UserCheck,
  Shield,
  Key,
  Lock,
  Cpu,
  Fingerprint,
  RefreshCw,
  Download,
  CheckCircle2,
  AlertTriangle,
  Sliders,
  Sparkles,
  Server
} from 'lucide-react';
import SecurityBadge from '../components/SecurityBadge';
import { generateRandomHex } from '../data/cryptoUtils';

export default function ProfileSettings() {
  const { currentUser, currentRole, addToast, logSecurityEvent } = useSecurity();

  const [sessionTimeout, setSessionTimeout] = useState('15');
  const [hstsStrict, setHstsStrict] = useState(true);
  const [auditLogging, setAuditLogging] = useState(true);
  const [isRotating, setIsRotating] = useState(false);

  const handleRotateSessionKeys = async () => {
    setIsRotating(true);
    await new Promise(r => setTimeout(r, 800));
    await logSecurityEvent('SESSION_KEY_ROTATION', `User #${currentUser.id}`, 'Diffie-Hellman ephemeral keypair regenerated. Previous keys purged from memory.');
    setIsRotating(false);
    addToast('Ephemeral Keys Rotated', `New ECDHE-P384 Session Key derived: 0x${generateRandomHex(8)}...`, 'success', 'key');
  };

  const handleExportCert = () => {
    addToast('X.509 Certificate Exported', `Downloaded PEM certificate for ${currentUser.name}`, 'security', 'download');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-medic-500 shadow-sm"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900">{currentUser.name}</h2>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-medic-50 text-medic-700 border border-medic-200">
                  {currentUser.role}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">{currentUser.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCert}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 border border-slate-300 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export X.509 Certificate</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Left (Cryptographic Identity & Keys) + Right (Security Policies) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: X.509 Client Certificate Details */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Key className="w-4 h-4 text-medic-600" />
              <h3 className="text-sm font-bold text-slate-900">X.509 v3 Client Certificate</h3>
            </div>
            <span className="text-[10px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-bold">
              VALID
            </span>
          </div>

          <div className="space-y-2.5 font-mono text-xs text-slate-800 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
            <div>
              <span className="text-slate-400 block text-[10px]">Subject DN:</span>
              <span className="font-semibold text-slate-900">CN={currentUser.name}, O=MediCrypt Health, C=US</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Issuing CA:</span>
              <span className="text-medic-700">MediCrypt Clinical Intermediate CA G3</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Public Key Fingerprint (SHA-256):</span>
              <span className="text-amber-700 break-all">{currentUser.publicKeyFingerprint}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
              <div>
                <span className="text-slate-400 block text-[10px]">Algorithm:</span>
                <span>ECDSA-P384 / SHA-384</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Certificate Serial:</span>
                <span>{currentUser.clientCertSerial || 'MC-CERT-2026-9901'}</span>
              </div>
            </div>
          </div>

          {/* Ephemeral Key Rotation Trigger */}
          <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-400 font-mono">
                Ephemeral Session Key Management
              </span>
              <span className="text-[10px] font-mono text-emerald-400">PFS Active</span>
            </div>
            <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
              Force an immediate re-key of Diffie-Hellman session secrets. This purges in-memory keys and negotiates a new shared secret over TLS 1.3.
            </p>
            <button
              onClick={handleRotateSessionKeys}
              disabled={isRotating}
              className="mt-1 px-3.5 py-2 rounded-lg bg-medic-600 hover:bg-medic-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin' : ''}`} />
              <span>Rotate ECDHE Session Keys</span>
            </button>
          </div>
        </div>

        {/* Right: Security & Policy Settings */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-purple-600" />
              <h3 className="text-sm font-bold text-slate-900">Security & Privacy Policy Settings</h3>
            </div>
            <span className="text-[10px] font-mono text-slate-400">Zero-Knowledge Mode</span>
          </div>

          <div className="space-y-4 text-xs">
            {/* Session Timeout */}
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
              <div>
                <p className="font-bold text-slate-900">Session Inactivity Timeout</p>
                <p className="text-[11px] text-slate-500">Auto-purge ephemeral keys after idle duration</p>
              </div>
              <select
                value={sessionTimeout}
                onChange={(e) => setSessionTimeout(e.target.value)}
                className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg font-mono text-xs font-semibold text-slate-800"
              >
                <option value="5">5 Minutes</option>
                <option value="15">15 Minutes</option>
                <option value="30">30 Minutes</option>
                <option value="60">60 Minutes</option>
              </select>
            </div>

            {/* Strict Transport Security */}
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
              <div>
                <p className="font-bold text-slate-900">Strict Transport Security (HSTS & Pinning)</p>
                <p className="text-[11px] text-slate-500">Reject all non-TLS 1.3 socket connections</p>
              </div>
              <input
                type="checkbox"
                checked={hstsStrict}
                onChange={(e) => setHstsStrict(e.target.checked)}
                className="w-4 h-4 rounded text-medic-600 focus:ring-medic-500"
              />
            </div>

            {/* Continuous Audit Logging */}
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
              <div>
                <p className="font-bold text-slate-900">Hash-Chained Audit Ledger Stream</p>
                <p className="text-[11px] text-slate-500">Append every crypto interaction to Merkle ledger</p>
              </div>
              <input
                type="checkbox"
                checked={auditLogging}
                onChange={(e) => setAuditLogging(e.target.checked)}
                className="w-4 h-4 rounded text-medic-600 focus:ring-medic-500"
              />
            </div>

            {/* Hardware WebAuthn Token */}
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Fingerprint className="w-5 h-5 text-emerald-700" />
                <div>
                  <p className="font-bold text-emerald-950">FIDO2 / WebAuthn Hardware Enclave</p>
                  <p className="text-[11px] text-emerald-800">YubiKey 5 FIPS hardware token registered</p>
                </div>
              </div>
              <span className="text-[10px] font-mono bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded font-bold">
                ENROLLED
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
