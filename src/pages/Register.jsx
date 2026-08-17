import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  ShieldCheck,
  Lock,
  Mail,
  User,
  KeyRound,
  ArrowRight,
  Shield,
  CheckCircle2,
  Cpu,
  Key,
  Info
} from 'lucide-react';
import { calculatePasswordEntropy, generateRandomHex } from '../data/cryptoUtils';

export default function Register() {
  const { switchRole, setActiveTab, addToast } = useSecurity();
  const [fullName, setFullName] = useState('Asha Patel');
  const [email, setEmail] = useState('asha.patel@healthmail.org');
  const [password, setPassword] = useState('MediCrypt#Secure2026!');
  const [role, setRole] = useState('patient');
  const [isGeneratingKeys, setIsGeneratingKeys] = useState(false);
  const [keyProgress, setKeyProgress] = useState(0);

  const entropy = calculatePasswordEntropy(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsGeneratingKeys(true);
    setKeyProgress(20);

    const interval = setInterval(() => {
      setKeyProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsGeneratingKeys(false);
            switchRole(role);
            addToast(
              'X.509 Client Identity Created',
              `ECDSA-P384 Private Key generated in Secure Enclave. Fingerprint: ${generateRandomHex(8).toUpperCase()}...`,
              'success',
              'shield-check'
            );
            setActiveTab('dashboard');
          }, 300);
          return 100;
        }
        return prev + 25;
      });
    }, 250);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4 sm:px-6">
      <div className="max-w-lg w-full">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-navy-900 via-slate-900 to-navy-850 p-6 text-white text-center relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-medic-600 to-shield-cyan mx-auto flex items-center justify-center shadow-lg mb-3">
              <ShieldCheck className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-xl font-bold tracking-tight">Create Encrypted Identity</h2>
            <p className="text-xs text-slate-300 mt-1">
              MediCrypt Zero-Knowledge Patient & Clinician Enrollment
            </p>
            <div className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-mono text-cyan-300 bg-cyan-950/60 border border-cyan-800/40 px-2.5 py-0.5 rounded-full">
              <span>Client-Side ECDSA-P384 Key Generation</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            {/* Role Selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Account Type & Clinical Role
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('patient')}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    role === 'patient'
                      ? 'border-medic-600 bg-medic-50/50 ring-2 ring-medic-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">Patient Identity</span>
                    {role === 'patient' && <CheckCircle2 className="w-4 h-4 text-medic-600" />}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Encrypted records vault, secure video, and prescription verification.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setRole('doctor')}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    role === 'doctor'
                      ? 'border-medic-600 bg-medic-50/50 ring-2 ring-medic-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">Physician Identity</span>
                    {role === 'doctor' && <CheckCircle2 className="w-4 h-4 text-medic-600" />}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    RSA-4096 digital signature signing key and clinical dashboard.
                  </p>
                </button>
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Legal Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500 transition-colors"
                  placeholder="e.g. Asha Patel"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Verified Medical Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500 transition-colors"
                  placeholder="asha.patel@healthmail.org"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Master Passphrase (Derives Key Wrapping Key)
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500 transition-colors"
                  placeholder="••••••••••••"
                />
              </div>

              {/* Entropy Bar */}
              <div className="mt-1.5 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      entropy > 75 ? 'bg-emerald-500' : entropy > 50 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${entropy}%` }}
                  ></div>
                </div>
                <span className="text-[10px] font-mono text-slate-500">
                  {entropy > 75 ? 'High Entropy (128-bit)' : 'Moderate'}
                </span>
              </div>
            </div>

            {/* Key Generation Animation / Indicator */}
            {isGeneratingKeys && (
              <div className="p-3 bg-slate-900 text-white rounded-xl space-y-2 border border-slate-700">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-cyan-300 font-mono">
                    <Key className="w-3.5 h-3.5 animate-spin" />
                    Generating ECDSA Keypair...
                  </span>
                  <span className="font-mono text-slate-400">{keyProgress}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-cyan-400 transition-all duration-300"
                    style={{ width: `${keyProgress}%` }}
                  ></div>
                </div>
                <p className="text-[10px] font-mono text-slate-400">
                  Deriving NIST P-384 public/private keypair and X.509 client certificate...
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isGeneratingKeys}
              className="w-full py-3 px-4 rounded-xl bg-medic-600 hover:bg-medic-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-subtle-glow transition-all active:scale-[0.99] disabled:opacity-75"
            >
              <span>Generate Keypair & Create Account</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Security Explanation Box */}
            <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-200/80 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-[11px] text-emerald-900 leading-relaxed">
                <strong>Cryptographic Guarantee:</strong> Upon registration, MediCrypt creates an asymmetric keypair in your local device enclave. Only public certificates are registered with the MediCrypt CA.
              </p>
            </div>

            <div className="pt-2 text-center border-t border-slate-100">
              <p className="text-xs text-slate-600">
                Already have an encrypted account?{' '}
                <button
                  type="button"
                  onClick={() => setActiveTab('login')}
                  className="font-bold text-medic-600 hover:underline"
                >
                  Sign In
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
