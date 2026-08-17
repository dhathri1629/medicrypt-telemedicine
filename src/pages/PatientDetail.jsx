import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import { DOCTOR_ASSIGNED_PATIENTS } from '../data/mockData';
import {
  User,
  Heart,
  AlertTriangle,
  FileText,
  FileCheck2,
  Lock,
  Shield,
  PlusCircle,
  Clock,
  CheckCircle2,
  Eye,
  Key,
  Calendar,
  MessageSquare,
  ShieldCheck,
  ChevronLeft
} from 'lucide-react';
import SecurityBadge from '../components/SecurityBadge';
import Modal from '../components/Modal';

export default function PatientDetail() {
  const { selectedPatientId, users, records, prescriptions, recentConsultations, setActiveTab, logSecurityEvent } = useSecurity();
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [clinicalNotes, setClinicalNotes] = useState(
    'Patient reports noticeable palpitations occurring 45 mins after morning espresso intake. 24-hr Holter ECG confirms sporadic premature atrial complexes (PACs) with normal QTc interval (412 ms). Echocardiogram demonstrates normal LV ejection fraction (62%) without structural valvular pathology.'
  );
  const [isSaved, setIsSaved] = useState(false);

  const patient = users.patient; // Asha Patel
  const assigned = DOCTOR_ASSIGNED_PATIENTS.find(p => p.id === selectedPatientId) || DOCTOR_ASSIGNED_PATIENTS[0];

  const handleSaveNotes = async () => {
    setIsSaved(true);
    await logSecurityEvent(
      'CLINICAL_NOTE_ENCRYPT',
      `Patient Note #${patient.id}`,
      'Encrypted note with AES-256-GCM and stored in patient cryptographic dossier'
    );
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Back navigation & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          onClick={() => setActiveTab('dashboard')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 self-start"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Assigned Patients</span>
        </button>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setActiveTab('messages')}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 border border-slate-300 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Encrypted Chat</span>
          </button>

          <button
            onClick={() => setActiveTab('prescription-create')}
            className="px-4 py-2 rounded-xl bg-medic-600 hover:bg-medic-700 text-white text-xs font-bold flex items-center gap-2 shadow-subtle-glow transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Issue Signed Prescription</span>
          </button>
        </div>
      </div>

      {/* Patient Dossier Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="flex items-start gap-4">
            <img
              src={patient.avatar}
              alt={patient.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-medic-500 shadow-sm"
            />
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl font-black text-slate-900">{patient.name}</h2>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-medic-50 text-medic-700 border border-medic-200">
                  ID: {patient.id}
                </span>
                <SecurityBadge type="tls" text="Client X.509 Verified" size="xs" />
              </div>
              <p className="text-xs text-slate-500 mt-1">
                DOB: {patient.dob} ({patient.age} yrs) &bull; Blood: <strong className="text-slate-800">{patient.bloodGroup}</strong> &bull; Address: {patient.address}
              </p>
              <div className="mt-2 flex items-center gap-2 font-mono text-[11px] text-slate-500 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                <Key className="w-3 h-3 text-indigo-600" />
                <span>Public Key Fingerprint: <strong>{patient.publicKeyFingerprint}</strong></span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
              <span className="text-[10px] text-slate-400 block font-semibold uppercase">Blood Pressure</span>
              <span className="text-xs font-bold text-slate-800">118/76 mmHg</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
              <span className="text-[10px] text-slate-400 block font-semibold uppercase">Heart Rate</span>
              <span className="text-xs font-bold text-slate-800">74 bpm (Sinus)</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
              <span className="text-[10px] text-slate-400 block font-semibold uppercase">SpO2</span>
              <span className="text-xs font-bold text-slate-800">99% Room Air</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
              <span className="text-[10px] text-slate-400 block font-semibold uppercase">Temperature</span>
              <span className="text-xs font-bold text-slate-800">98.4 °F</span>
            </div>
          </div>
        </div>

        {/* Clinical History & Allergies Bar */}
        <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3 bg-rose-50/70 border border-rose-200/80 rounded-xl flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-rose-900 block">Verified Drug Allergies:</span>
              <p className="text-xs text-rose-800 mt-0.5">
                {patient.allergies.join(', ')} (Documented in Immunology Registry)
              </p>
            </div>
          </div>

          <div className="p-3 bg-sky-50/70 border border-sky-200/80 rounded-xl flex items-start gap-2.5">
            <Heart className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-sky-900 block">Chronic Conditions & Monitoring:</span>
              <p className="text-xs text-sky-800 mt-0.5">
                {patient.chronicConditions.join(' &bull; ')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dossier Grid: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Encrypted Diagnostic Records & Lab Reports */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-medic-600" />
                <h3 className="text-sm font-bold text-slate-900">Encrypted Lab Reports & Scans</h3>
              </div>
              <span className="text-[10px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded">
                AES-256-GCM
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {records.map((rec) => (
                <div key={rec.id} className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-900">{rec.name}</p>
                      <p className="text-[11px] text-slate-500 font-mono">
                        {rec.category} &bull; {rec.date} &bull; {rec.size}
                      </p>
                    </div>
                    <button
                      onClick={() => setSelectedRecord(rec)}
                      className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:border-medic-500 text-medic-700 text-xs font-semibold flex items-center gap-1 shadow-sm"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect</span>
                    </button>
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 truncate bg-white p-1.5 rounded border border-slate-100">
                    SHA-256: {rec.sha256Hash}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Consultation History */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900">Encrypted Consultation History</h3>
              </div>
              <span className="text-[10px] font-mono text-slate-500">mTLS 1.3 Transcripts</span>
            </div>

            <div className="mt-4 space-y-3">
              {recentConsultations.map((c) => (
                <div key={c.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">{c.date} &bull; {c.doctor}</span>
                    <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                      {c.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{c.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Active Prescriptions & Encrypted Clinical Notes */}
        <div className="space-y-6">
          {/* Active Prescriptions Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-teal-600" />
                <h3 className="text-sm font-bold text-slate-900">Digitally Signed Prescriptions</h3>
              </div>
              <SecurityBadge type="signature" text="RSA-PSS-4096" size="xs" />
            </div>

            <div className="mt-4 space-y-3">
              {prescriptions.map((rx) => (
                <div key={rx.id} className="p-3.5 bg-teal-50/50 border border-teal-200/80 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-900">{rx.medication}</span>
                      <p className="text-[11px] text-slate-600">
                        {rx.dosage} &bull; {rx.frequency} &bull; {rx.duration}
                      </p>
                    </div>
                    <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">
                      VERIFIED
                    </span>
                  </div>
                  <div className="text-[10px] font-mono text-teal-800 bg-white/80 p-2 rounded border border-teal-100 space-y-0.5">
                    <p className="truncate">Sig: {rx.digitalSignature}</p>
                    <p className="truncate text-slate-500">Route: {rx.pharmacyRoute}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Encrypted Clinical Notes Editor */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-purple-600" />
                <h3 className="text-sm font-bold text-slate-900">Encrypted Physician Notes</h3>
              </div>
              <span className="text-[10px] font-mono text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                AES-256 Client-Encrypted
              </span>
            </div>

            <p className="text-[11px] text-slate-500">
              Notes are encrypted with the patient's public key before being committed to the database ledger.
            </p>

            <textarea
              rows={5}
              value={clinicalNotes}
              onChange={(e) => setClinicalNotes(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-sans text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500 transition-colors"
            />

            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] font-mono text-slate-400">
                Integrity tag computed upon save
              </span>
              <button
                onClick={handleSaveNotes}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
              >
                {isSaved ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    <span>Encrypted & Saved!</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>Encrypt & Commit Note</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Record Inspect Modal */}
      {selectedRecord && (
        <Modal
          isOpen={!!selectedRecord}
          onClose={() => setSelectedRecord(null)}
          title={`Diagnostic Inspection: ${selectedRecord.name}`}
          subtitle="Cryptographic Envelope Verification"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-900 text-slate-200 p-4 rounded-xl">
              <div>
                <span className="text-slate-400 text-[10px] block">Algorithm:</span>
                <span className="text-sky-300">{selectedRecord.encryptionAlgorithm}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block">Nonce / IV:</span>
                <span className="text-indigo-300">{selectedRecord.cipherIv}</span>
              </div>
              <div className="col-span-2">
                <span className="text-slate-400 text-[10px] block">GMAC Auth Tag:</span>
                <span className="text-emerald-300">{selectedRecord.authTag}</span>
              </div>
              <div className="col-span-2">
                <span className="text-slate-400 text-[10px] block">SHA-256 Digest:</span>
                <span className="text-amber-300 break-all">{selectedRecord.sha256Hash}</span>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700">
              <h5 className="font-bold text-slate-900 mb-1 uppercase tracking-wider text-[11px]">
                Decrypted Findings:
              </h5>
              <p>{selectedRecord.summaryText}</p>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setSelectedRecord(null)}
                className="px-4 py-2 rounded-xl bg-slate-200 text-slate-800 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
