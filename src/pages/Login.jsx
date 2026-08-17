import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  ShieldCheck,
  Lock,
  Mail,
  KeyRound,
  ArrowRight,
  Shield,
  CheckCircle2,
  Cpu,
  UserCheck,
  Fingerprint,
  Info
} from 'lucide-react';
import { calculatePasswordEntropy } from '../data/cryptoUtils';

export default function Login() {
  const { switchRole, setActiveTab, addToast } = useSecurity();
  const [selectedRole, setSelectedRole] = useState('patient');
  const [email, setEmail] = useState('asha.patel@healthmail.org');
  const [password, setPassword] = useState('MediCrypt#Secure2026!');
  const [rememberMe, setRememberMe] = useState(true);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const entropy = calculatePasswordEntropy(password);

  const handleRoleChange = (role) => {
    setSelectedRole(role);
    if (role === 'patient') {
      setEmail('asha.patel@healthmail.org');
    } else if (role === 'doctor') {
      setEmail('s.vance@stanfordhealth.med');
    } else {
      setEmail('m.reed.secops@medicrypt.internal');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsAuthenticating(true);
    
    setTimeout(() => {
      setIsAuthenticating(false);
      switchRole(selectedRole);
      addToast(
        'Authentication Successful',
        `TLS 1.3 session negotiated. Ephemeral ECDHE key derived for ${selectedRole.toUpperCase()}.`,
        'success',
        'shield-check'
      );
      if (selectedRole === 'admin') {
        setActiveTab('admin-dashboard');
      } else {
        setActiveTab('dashboard');
      }
    }, 900);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4 sm:px-6">
      <div className="max-w-md w-full">
        {/* Security Header Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-navy-900 via-slate-900 to-navy-850 p-6 text-white text-center relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-medic-500/10 rounded-full blur-2xl"></div>
            
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-medic-600 to-shield-cyan mx-auto flex items-center justify-center shadow-lg mb-3">
              <ShieldCheck className="w-7 h-7 text-white" />
            </div>

            <h2 className="text-xl font-bold tracking-tight">MediCrypt Secure Access</h2>
            <p className="text-xs text-slate-300 mt-1">End-to-End Encrypted Telemedicine Gateway</p>

            {/* TLS 1.3 Badge */}
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-emerald-500/40 text-[11px] text-emerald-300 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>TLS 1.3 (RFC 8446) Authenticated Channel</span>
            </div>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            {/* Role Switcher Tab */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Select Identity Role
              </label>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => handleRoleChange('patient')}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                    selectedRole === 'patient'
                      ? 'bg-white text-medic-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Patient
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleChange('doctor')}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                    selectedRole === 'doctor'
                      ? 'bg-white text-medic-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Doctor
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleChange('admin')}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                    selectedRole === 'admin'
                      ? 'bg-white text-medic-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  SecOps Admin
                </button>
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Medical Identifier / Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500 focus:border-medic-500 transition-colors"
                  placeholder="name@healthmail.org"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-700">
                  Cryptographic Passphrase
                </label>
                <span className="text-[11px] text-medic-600 hover:underline cursor-pointer">
                  Forgot passphrase?
                </span>
              </div>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500 focus:border-medic-500 transition-colors"
                  placeholder="••••••••••••"
                />
              </div>

              {/* Password Entropy Meter */}
              <div className="mt-1.5 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      entropy > 75
                        ? 'bg-emerald-500'
                        : entropy > 50
                        ? 'bg-amber-500'
                        : 'bg-rose-500'
                    }`}
                    style={{ width: `${entropy}%` }}
                  ></div>
                </div>
                <span className="text-[10px] font-mono text-slate-500">
                  {entropy > 75 ? 'Strong Key (128-bit)' : 'Moderate Key'}
                </span>
              </div>
            </div>

            {/* Remember Me & Hardware Token */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded text-medic-600 focus:ring-medic-500 w-4 h-4 border-slate-300"
                />
                <span className="text-xs text-slate-600">Remember on this secure device</span>
              </label>

              <div className="flex items-center gap-1 text-[11px] text-slate-500 font-mono">
                <Fingerprint className="w-3.5 h-3.5 text-slate-400" />
                <span>WebAuthn Ready</span>
              </div>
            </div>

            {/* Login Submit Button */}
            <button
              type="submit"
              disabled={isAuthenticating}
              className="w-full py-3 px-4 rounded-xl bg-medic-600 hover:bg-medic-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-subtle-glow transition-all active:scale-[0.99] disabled:opacity-75"
            >
              {isAuthenticating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Negotiating TLS 1.3 ECDHE Handshake...</span>
                </>
              ) : (
                <>
                  <span>Authenticate & Establish Session</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Security Explanation Box */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-medic-600 flex-shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-600 leading-relaxed">
                <strong className="text-slate-800">Zero-Knowledge Guarantee:</strong> Your medical records are encrypted on your local client with AES-256-GCM before transport. Keys are never exposed in plaintext to intermediate servers or unprivileged administrators.
              </p>
            </div>

            {/* Switch to Register */}
            <div className="pt-2 text-center border-t border-slate-100">
              <p className="text-xs text-slate-600">
                Need a new encrypted medical identity?{' '}
                <button
                  type="button"
                  onClick={() => setActiveTab('register')}
                  className="font-bold text-medic-600 hover:underline"
                >
                  Create MediCrypt Account
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
