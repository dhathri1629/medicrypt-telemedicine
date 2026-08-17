import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  FileCheck2,
  Key,
  ShieldCheck,
  CheckCircle2,
  Send,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Lock,
  User,
  Building
} from 'lucide-react';
import SecurityBadge from '../components/SecurityBadge';

export default function PrescriptionCreate() {
  const { currentUser, createPrescription, setActiveTab } = useSecurity();

  const [patientName, setPatientName] = useState('Asha Patel');
  const [medication, setMedication] = useState('Propranolol Hydrochloride');
  const [dosage, setDosage] = useState('10 mg');
  const [frequency, setFrequency] = useState('Once daily in morning');
  const [duration, setDuration] = useState('90 Days (2 Refills)');
  const [instructions, setInstructions] = useState('Take with food. Monitor resting heart rate. Do not abruptly discontinue.');
  const [pharmacyRoute, setPharmacyRoute] = useState('CVS Caremark Secure Gateway (#4091)');
  const [isSigning, setIsSigning] = useState(false);
  const [signedResult, setSignedResult] = useState(null);

  const presets = [
    {
      med: 'Propranolol Hydrochloride',
      dose: '10 mg',
      freq: 'Once daily in morning',
      dur: '90 Days (2 Refills)',
      inst: 'Take with food. Monitor resting heart rate.'
    },
    {
      med: 'Atorvastatin Calcium (Lipitor)',
      dose: '20 mg',
      freq: 'Once daily at bedtime',
      dur: '90 Days (3 Refills)',
      inst: 'Avoid grapefruit products during therapy.'
    },
    {
      med: 'Metoprolol Succinate ER',
      dose: '25 mg',
      freq: 'Once daily',
      dur: '60 Days (1 Refill)',
      inst: 'Do not crush or chew extended-release tablets.'
    }
  ];

  const handleApplyPreset = (p) => {
    setMedication(p.med);
    setDosage(p.dose);
    setFrequency(p.freq);
    setDuration(p.dur);
    setInstructions(p.inst);
    setSignedResult(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSigning(true);

    // Simulate cryptographic RSA-PSS-4096 signature calculation
    await new Promise((r) => setTimeout(r, 1000));

    const result = await createPrescription({
      patientName,
      medication,
      dosage,
      frequency,
      duration,
      instructions,
      pharmacyRoute
    });

    setIsSigning(false);
    setSignedResult(result);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">Issue Digitally Signed Prescription</h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 font-bold">
                RSA-PSS-4096
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Physician Signature Enclave &bull; Asymmetric Cryptographic Authentication & Tamper-Proof Delivery
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs bg-slate-900 text-slate-200 px-3 py-2 rounded-xl">
            <Key className="w-3.5 h-3.5 text-amber-400" />
            <span>Signing Key: <strong>{currentUser.publicKeyFingerprint?.slice(0, 14)}...</strong></span>
          </div>
        </div>
      </div>

      {/* Preset Pickers */}
      <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-4">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
          Clinical Presets (Or Customize Dosage Below):
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {presets.map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleApplyPreset(p)}
              className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                medication === p.med
                  ? 'bg-teal-50 border-teal-400 text-teal-900 font-semibold'
                  : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
              }`}
            >
              <p className="font-bold truncate">{p.med}</p>
              <p className="text-[10px] text-slate-400 mt-0.5">{p.dose} &bull; {p.freq}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Patient Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Patient Identity
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                required
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500"
              />
            </div>
          </div>

          {/* Pharmacy Gateway Route */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Dispensing Pharmacy Endpoint
            </label>
            <div className="relative">
              <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                required
                value={pharmacyRoute}
                onChange={(e) => setPharmacyRoute(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500"
              />
            </div>
          </div>

          {/* Medication Name */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Medication (Generic & Brand Formulation)
            </label>
            <input
              type="text"
              required
              value={medication}
              onChange={(e) => setMedication(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500"
              placeholder="e.g. Propranolol Hydrochloride"
            />
          </div>

          {/* Dosage */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Dosage & Strength</label>
            <input
              type="text"
              required
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500"
              placeholder="e.g. 10 mg"
            />
          </div>

          {/* Frequency */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Dosing Frequency</label>
            <input
              type="text"
              required
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500"
              placeholder="e.g. Once daily in morning"
            />
          </div>

          {/* Duration */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">Duration & Refill Quantity</label>
            <input
              type="text"
              required
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500"
              placeholder="e.g. 90 Days (2 Refills)"
            />
          </div>

          {/* Instructions */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Physician Administration Instructions & Warnings
            </label>
            <textarea
              rows={3}
              required
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500"
              placeholder="Instructions..."
            />
          </div>
        </div>

        {/* Cryptographic Signing Mechanism Card */}
        <div className="p-4 bg-slate-900 text-white rounded-xl space-y-2 font-mono text-xs border border-slate-800">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold text-teal-400 uppercase">
              Asymmetric Signature Guarantee:
            </span>
            <span className="text-emerald-400 flex items-center gap-1 text-[10px]">
              <CheckCircle2 className="w-3 h-3" />
              Private Key Hardware Protected
            </span>
          </div>
          <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
            By clicking <strong>Sign & Send</strong>, your private RSA-PSS-4096 key creates an unforgeable digital signature over the payload digest: <span className="text-amber-300 font-mono">SHA256(Patient + Medication + Dosage + Doctor)</span>. Any bit modified downstream in transit will trigger an authenticity failure.
          </p>
        </div>

        {/* Submit Button */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="submit"
            disabled={isSigning}
            className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-subtle-glow flex items-center gap-2 transition-all active:scale-[0.99] disabled:opacity-75"
          >
            {isSigning ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Computing RSA-PSS-4096 Digital Signature...</span>
              </>
            ) : (
              <>
                <FileCheck2 className="w-4 h-4" />
                <span>Sign & Send Prescription</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Confirmation Card After Submission */}
      {signedResult && (
        <div className="bg-emerald-50 border-2 border-emerald-400 rounded-2xl p-6 text-emerald-950 space-y-4 animate-fade-in">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-black text-emerald-900">
                Prescription digitally signed and securely delivered.
              </h3>
              <p className="text-xs text-emerald-800 mt-0.5">
                The cryptographic digital signature enables the patient and pharmacist to verify authentic origin and immediately detect any data tampering.
              </p>
            </div>
          </div>

          <div className="p-4 bg-white/90 rounded-xl border border-emerald-200 font-mono text-xs space-y-1.5 text-slate-800">
            <div className="flex justify-between">
              <span className="text-slate-500">Prescription ID:</span>
              <span className="font-bold text-slate-900">{signedResult.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Doctor Signature Digest:</span>
              <span className="text-teal-700 truncate max-w-xs">{signedResult.payloadSha256}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Digital Signature Algorithm:</span>
              <span className="text-emerald-700">{signedResult.signatureAlgorithm}</span>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-1">
            <button
              onClick={() => setActiveTab('prescription-verify')}
              className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <span>Test Public Verification Engine</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
