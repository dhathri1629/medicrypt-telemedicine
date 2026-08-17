import React from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  FileCheck2,
  ShieldCheck,
  CheckCircle2,
  PlusCircle,
  Key,
  ExternalLink,
  Building,
  User,
  ArrowRight
} from 'lucide-react';
import SecurityBadge from '../components/SecurityBadge';

export default function Prescriptions() {
  const { prescriptions, setActiveTab, currentRole } = useSecurity();

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">Prescription Cryptographic Management</h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 font-bold">
                RSA-PSS-4096 / ECDSA
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Digitally signed clinical orders &bull; Cryptographically verifiable by patients, pharmacies, and auditors
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {currentRole === 'doctor' && (
              <button
                onClick={() => setActiveTab('prescription-create')}
                className="px-4 py-2.5 rounded-xl bg-medic-600 hover:bg-medic-700 text-white text-xs font-bold flex items-center gap-2 shadow-subtle-glow transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Issue New Prescription</span>
              </button>
            )}

            <button
              onClick={() => setActiveTab('prescription-verify')}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Verify Rx Signature</span>
            </button>
          </div>
        </div>
      </div>

      {/* Prescriptions List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {prescriptions.map((rx) => (
          <div
            key={rx.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{rx.medication}</h3>
                    <p className="text-[11px] text-slate-500 font-mono">
                      {rx.id} &bull; {rx.dateIssued}
                    </p>
                  </div>
                </div>

                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                  VERIFIED
                </span>
              </div>

              {/* Dosing grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase block font-semibold">Dosage</span>
                  <span className="font-bold text-slate-800">{rx.dosage}</span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase block font-semibold">Frequency</span>
                  <span className="font-bold text-slate-800">{rx.frequency}</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                {rx.instructions}
              </p>

              {/* Crypto Signature Digest Box */}
              <div className="p-3 bg-slate-900 text-white rounded-xl font-mono text-[10px] space-y-1">
                <div className="flex items-center justify-between text-teal-300">
                  <span>Prescriber: {rx.doctorName}</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Valid Signature
                  </span>
                </div>
                <p className="text-slate-400 truncate">Fingerprint: {rx.doctorPublicKeyFingerprint}</p>
                <p className="text-amber-300 truncate">SHA-256: {rx.payloadSha256}</p>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 font-mono">
                Patient: <strong className="text-slate-800">{rx.patientName}</strong>
              </span>

              <button
                onClick={() => setActiveTab('prescription-verify')}
                className="px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold flex items-center gap-1 border border-teal-200 transition-colors"
              >
                <span>Verify Signature & Integrity</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
