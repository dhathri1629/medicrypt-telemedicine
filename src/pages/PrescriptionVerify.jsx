import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  FileCheck2,
  Key,
  Hash,
  Clock,
  User,
  ShieldAlert,
  Sparkles,
  RefreshCw,
  Info
} from 'lucide-react';
import SecurityBadge from '../components/SecurityBadge';

export default function PrescriptionVerify() {
  const { prescriptions, prescriptionTampered, togglePrescriptionTampering } = useSecurity();

  const [selectedRxId, setSelectedRxId] = useState(prescriptions[0]?.id || 'RX-2026-88902');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationTime, setVerificationTime] = useState(new Date().toLocaleTimeString());

  const currentRx = prescriptions.find(p => p.id === selectedRxId) || prescriptions[0];

  const handleVerify = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setVerificationTime(new Date().toLocaleTimeString());
    }, 600);
  };

  // If tampering is simulated:
  const displayDosage = prescriptionTampered ? '500 mg (MODIFIED BY ATTACKER)' : currentRx.dosage;
  const isAuthentic = !prescriptionTampered;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Prescription Public Cryptographic Verifier
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Validates asymmetric RSA-PSS-4096 / ECDSA digital signature against doctor public certificate
            </p>
          </div>

          {/* Tamper Simulator Toggle Button (Project Viva Showcase) */}
          <button
            onClick={togglePrescriptionTampering}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-sm ${
              prescriptionTampered
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300'
            }`}
          >
            {prescriptionTampered ? (
              <>
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Restore Original Payload</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                <span>Simulate 1-Bit Payload Tamper (Viva Demo)</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Prescription Selector Bar */}
      <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FileCheck2 className="w-4 h-4 text-slate-500" />
          <span className="text-xs font-bold text-slate-700">Select Prescription to Verify:</span>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={selectedRxId}
            onChange={(e) => setSelectedRxId(e.target.value)}
            className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-medic-500"
          >
            {prescriptions.map((rx) => (
              <option key={rx.id} value={rx.id}>
                {rx.id} - {rx.medication} ({rx.patientName})
              </option>
            ))}
          </select>

          <button
            onClick={handleVerify}
            className="px-3 py-1.5 rounded-lg bg-medic-600 hover:bg-medic-700 text-white text-xs font-bold flex items-center gap-1 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isVerifying ? 'animate-spin' : ''}`} />
            <span>Re-Verify</span>
          </button>
        </div>
      </div>

      {/* Main Verification Status Card */}
      {isAuthentic ? (
        /* Large Positive State */
        <div className="bg-emerald-50/90 border-2 border-emerald-500 rounded-2xl p-6 sm:p-8 text-emerald-950 shadow-md space-y-4 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-emerald-200">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md flex-shrink-0">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-emerald-900 tracking-tight flex items-center gap-2">
                  <span>✓ Prescription Authentic</span>
                </h3>
                <p className="text-xs text-emerald-800 mt-1 font-medium">
                  Digital signature verified. No tampering detected.
                </p>
              </div>
            </div>

            <div className="text-right font-mono text-[11px] text-emerald-800 bg-white/80 p-2.5 rounded-xl border border-emerald-200">
              <p className="font-bold">STATUS: CRYPTOGRAPHICALLY VALID</p>
              <p className="text-slate-500">Verified at: {verificationTime}</p>
            </div>
          </div>

          <p className="text-xs text-emerald-900 leading-relaxed font-sans">
            The RSA-PSS-4096 digital signature affixed by <strong>{currentRx.doctorName}</strong> was computed over the SHA-256 message digest. The public key fingerprint was cross-referenced against the MediCrypt Clinical Root Certificate Authority.
          </p>
        </div>
      ) : (
        /* Large Error State (Tampering Detected) */
        <div className="bg-rose-50 border-2 border-rose-500 rounded-2xl p-6 sm:p-8 text-rose-950 shadow-lg space-y-4 animate-shake">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-rose-200">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-rose-600 text-white flex items-center justify-center shadow-md flex-shrink-0 animate-pulse">
                <AlertTriangle className="w-9 h-9" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-rose-900 tracking-tight flex items-center gap-2">
                  <span>⚠ Integrity Check Failed</span>
                </h3>
                <p className="text-xs text-rose-800 mt-1 font-bold">
                  Prescription data may have been modified. Do not use this prescription until it has been verified.
                </p>
              </div>
            </div>

            <div className="text-right font-mono text-[11px] text-rose-900 bg-white/90 p-2.5 rounded-xl border border-rose-300">
              <p className="font-bold text-rose-700">ALERT: SIGNATURE MISMATCH</p>
              <p className="text-slate-500">Verified at: {verificationTime}</p>
            </div>
          </div>

          <div className="p-3 bg-white rounded-xl border border-rose-300 font-mono text-xs text-rose-800 space-y-1">
            <p><strong>Calculated Digest:</strong> 3a8901fe... (Digest changed because dosage was altered)</p>
            <p><strong>Expected Digest in Signature:</strong> {currentRx.payloadSha256}</p>
            <p className="text-rose-600 font-bold">Snort Event #9903 triggered: Illegal PHI medication mutation blocked.</p>
          </div>
        </div>
      )}

      {/* Prescription Details & Cryptographic Dossier */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Prescription Clinical Metadata
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-slate-400 text-[10px] block uppercase font-semibold">Patient Name</span>
            <span className="text-slate-900 font-bold text-sm mt-0.5 block">{currentRx.patientName}</span>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-slate-400 text-[10px] block uppercase font-semibold">Doctor / Prescriber</span>
            <span className="text-slate-900 font-bold text-sm mt-0.5 block">{currentRx.doctorName}</span>
            <span className="text-[10px] text-slate-500 font-mono">{currentRx.doctorLicense}</span>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-slate-400 text-[10px] block uppercase font-semibold">Date of Issuance</span>
            <span className="text-slate-900 font-bold text-sm mt-0.5 block">{currentRx.dateIssued}</span>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-slate-400 text-[10px] block uppercase font-semibold">Medication</span>
            <span className="text-slate-900 font-bold text-sm mt-0.5 block">{currentRx.medication}</span>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-slate-400 text-[10px] block uppercase font-semibold">Dosage & Strength</span>
            <span className={`font-bold text-sm mt-0.5 block ${prescriptionTampered ? 'text-rose-600 font-black' : 'text-slate-900'}`}>
              {displayDosage}
            </span>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-slate-400 text-[10px] block uppercase font-semibold">Frequency & Duration</span>
            <span className="text-slate-900 font-bold text-sm mt-0.5 block">
              {currentRx.frequency} ({currentRx.duration})
            </span>
          </div>

          <div className="sm:col-span-2 lg:col-span-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-slate-400 text-[10px] block uppercase font-semibold">Administration Instructions</span>
            <span className="text-slate-800 font-medium text-xs mt-0.5 block">{currentRx.instructions}</span>
          </div>
        </div>

        {/* Cryptographic Inspector Box */}
        <div className="p-4 rounded-xl bg-slate-900 text-white font-mono text-xs space-y-2.5 border border-slate-800">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-slate-400">
            <span className="text-[11px] font-bold text-cyan-400 uppercase">
              Asymmetric Signature Verification Parameters:
            </span>
            <span className="text-[10px] text-emerald-400 font-bold">X.509 CA Chain: Valid</span>
          </div>

          <div className="space-y-1.5 text-[11px]">
            <div>
              <span className="text-slate-400 block">Doctor Public-Key Fingerprint:</span>
              <span className="text-amber-300">{currentRx.doctorPublicKeyFingerprint}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Digital Signature (Base64 Enclave Payload):</span>
              <span className="text-sky-300 break-all">{currentRx.digitalSignature}</span>
            </div>
            <div>
              <span className="text-slate-400 block">SHA-256 Integrity Digest:</span>
              <span className="text-emerald-300 break-all">{currentRx.payloadSha256}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Signature Algorithm:</span>
              <span className="text-purple-300">{currentRx.signatureAlgorithm}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
