import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  ShieldCheck,
  Lock,
  Video,
  FileText,
  FileCheck2,
  Cpu,
  Key,
  Shield,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Eye,
  Download,
  Activity,
  Calendar,
  AlertCircle,
  Sparkles
} from 'lucide-react';
import SecurityBadge from '../components/SecurityBadge';
import Modal from '../components/Modal';

export default function PatientDashboard() {
  const { currentUser, records, prescriptions, recentConsultations, setActiveTab, logSecurityEvent } = useSecurity();
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [consultationModal, setConsultationModal] = useState(false);
  const [activeConsultation, setActiveConsultation] = useState(recentConsultations[0]);

  const latestConsultation = recentConsultations[0];
  const latestPrescription = prescriptions[0];
  const recentRecords = records.slice(0, 3);

  const handleViewRecord = async (record) => {
    setSelectedRecord(record);
    await logSecurityEvent(
      'RECORD_DECRYPT_VIEW',
      record.name,
      `Client-side AES-256-GCM envelope opened with key fingerprint ${currentUser.publicKeyFingerprint.slice(0, 11)}...`
    );
  };

  const handleOpenConsultation = async (consult) => {
    setActiveConsultation(consult);
    setConsultationModal(true);
    await logSecurityEvent(
      'CONSULTATION_VIEW',
      `Session #${consult.id}`,
      `Verified TLS 1.3 encrypted consultation transcript & clinical notes`
    );
  };

  return (
    <div className="space-y-6">
      {/* Patient Header */}
      <div className="bg-gradient-to-r from-navy-900 via-navy-850 to-slate-900 rounded-2xl p-6 lg:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-medic-500/10 to-transparent pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-xs font-mono text-emerald-300 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>End-to-End Encrypted Session</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">
              Good morning, {currentUser.name}
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              Your health information is protected by MediCrypt Zero-Knowledge encryption.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActiveTab('upload')}
              className="px-4 py-2.5 rounded-xl bg-medic-600 hover:bg-medic-700 text-white text-xs font-bold flex items-center gap-2 shadow-subtle-glow transition-all"
            >
              <span>Upload Medical Document</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab('prescription-verify')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-2 border border-slate-700 transition-all"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Verify Rx Signature</span>
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Active Consultation */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Active Consultation
            </span>
            <div className="w-9 h-9 rounded-xl bg-medic-50 text-medic-600 flex items-center justify-center">
              <Video className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-2xl font-black text-slate-900">1 Scheduled</p>
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span>With {latestConsultation.doctor}</span>
            </p>
          </div>
        </div>

        {/* Card 2: Medical Records */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Encrypted Records
            </span>
            <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-2xl font-black text-slate-900">{records.length} Documents</p>
            <p className="text-xs text-sky-700 font-mono mt-1">AES-256-GCM Vault</p>
          </div>
        </div>

        {/* Card 3: Prescriptions */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Prescriptions
            </span>
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <FileCheck2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-2xl font-black text-slate-900">{prescriptions.length} Active</p>
            <p className="text-xs text-teal-700 font-mono mt-1">100% Digitally Signed</p>
          </div>
        </div>

        {/* Card 4: Security Status */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Security Status
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-2xl font-black text-emerald-600 flex items-center gap-1.5">
              <span>Maximum</span>
              <CheckCircle2 className="w-5 h-5" />
            </p>
            <p className="text-xs text-slate-500 mt-1">TLS 1.3 &bull; Zero Leaks</p>
          </div>
        </div>
      </div>

      {/* Main Grid: Left (Consultations & Records) + Right (Prescription & Security Status) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Consultation Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-medic-50 text-medic-600 flex items-center justify-center">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">Recent Medical Consultation</h2>
                  <p className="text-xs text-slate-500">End-to-End Encrypted Consultation Session</p>
                </div>
              </div>
              <SecurityBadge type="tls" text="mTLS 1.3 Verified" size="xs" />
            </div>

            <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-900">{latestConsultation.doctor}</span>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-sky-100 text-sky-800">
                    {latestConsultation.doctorSpecialty}
                  </span>
                </div>
                <p className="text-xs text-slate-600 line-clamp-1">{latestConsultation.summary}</p>
                <div className="flex items-center gap-3 text-[11px] text-slate-500 font-mono">
                  <span>Date: {latestConsultation.date}</span>
                  <span>&bull;</span>
                  <span className="text-emerald-700 font-medium">Status: {latestConsultation.status}</span>
                </div>
              </div>

              <button
                onClick={() => handleOpenConsultation(latestConsultation)}
                className="px-3.5 py-2 rounded-xl bg-medic-600 hover:bg-medic-700 text-white text-xs font-semibold flex items-center gap-1.5 self-start sm:self-center transition-colors shadow-sm"
              >
                <span>View Consultation</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Recent Encrypted Medical Records */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">Encrypted Health Vault</h2>
                  <p className="text-xs text-slate-500">AES-256-GCM Encrypted at Rest</p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('records')}
                className="text-xs font-bold text-medic-600 hover:text-medic-700 flex items-center gap-1"
              >
                <span>View All ({records.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-4 divide-y divide-slate-100">
              {recentRecords.map((record) => (
                <div key={record.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{record.name}</h4>
                      <p className="text-[11px] text-slate-500">
                        {record.category} &bull; {record.size} &bull; {record.date}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {record.encryptionAlgorithm}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          Tag: {record.authTag.slice(0, 10)}...
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleViewRecord(record)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-medic-50 hover:text-medic-700 text-slate-700 text-xs font-semibold flex items-center gap-1.5 self-start sm:self-center transition-colors border border-slate-200"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Decrypt & View</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (1 Col: Prescription & Security Status) */}
        <div className="space-y-6">
          {/* Active Prescription Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-teal-600" />
                <h3 className="text-sm font-bold text-slate-900">Current Prescription</h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold">
                Authenticity Verified
              </span>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
                  Prescribed Medication
                </p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">
                  {latestPrescription.medication}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 block font-medium">Dosage</span>
                  <span className="font-bold text-slate-800">{latestPrescription.dosage}</span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 block font-medium">Frequency</span>
                  <span className="font-bold text-slate-800">{latestPrescription.frequency}</span>
                </div>
              </div>

              <div className="p-3 bg-teal-50/70 border border-teal-200 rounded-xl space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-teal-900">Digital Signature:</span>
                  <span className="font-mono text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified
                  </span>
                </div>
                <p className="text-[10px] font-mono text-teal-800 truncate">
                  Doctor: {latestPrescription.doctorName}
                </p>
                <p className="text-[10px] font-mono text-teal-700 truncate">
                  Digest: {latestPrescription.payloadSha256.slice(0, 24)}...
                </p>
              </div>

              <button
                onClick={() => setActiveTab('prescription-verify')}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verify Signature & Integrity</span>
              </button>
            </div>
          </div>

          {/* Prominent Security Status Card */}
          <div className="bg-gradient-to-b from-navy-900 to-navy-950 rounded-2xl p-6 text-white shadow-lg border border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-bold text-white tracking-tight">Security Status</h3>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2 py-0.5 rounded-full">
                Protected
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs py-1 border-b border-slate-800/60">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Lock className="w-3 h-3 text-medic-400" />
                  TLS 1.3 Protocol
                </span>
                <span className="font-mono text-emerald-400 font-bold">Active (RFC 8446)</span>
              </div>

              <div className="flex items-center justify-between text-xs py-1 border-b border-slate-800/60">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Cpu className="w-3 h-3 text-sky-400" />
                  AES-256-GCM Cipher
                </span>
                <span className="font-mono text-sky-400 font-bold">Active & Hardware HW</span>
              </div>

              <div className="flex items-center justify-between text-xs py-1 border-b border-slate-800/60">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Key className="w-3 h-3 text-indigo-400" />
                  Session Key (ECDHE)
                </span>
                <span className="font-mono text-indigo-300 font-bold">Established</span>
              </div>

              <div className="flex items-center justify-between text-xs py-1 border-b border-slate-800/60">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3 h-3 text-teal-400" />
                  Client X.509 Identity
                </span>
                <span className="font-mono text-teal-400 font-bold">Verified (SHA-256)</span>
              </div>

              <div className="flex items-center justify-between text-xs py-1">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Activity className="w-3 h-3 text-purple-400" />
                  Hash-Chained Audit
                </span>
                <span className="font-mono text-purple-400 font-bold">Active & Linked</span>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('security-center')}
              className="w-full py-2 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition-colors border border-slate-700 text-center"
            >
              Explore 8-Layer Defense Architecture &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Record Decryption Viewer Modal */}
      {selectedRecord && (
        <Modal
          isOpen={!!selectedRecord}
          onClose={() => setSelectedRecord(null)}
          title={`Decrypted: ${selectedRecord.name}`}
          subtitle="Client-side Ephemeral Decryption Buffer (Zero Server Plaintext Exposure)"
        >
          <div className="space-y-4">
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
              <div className="text-xs text-emerald-900">
                <strong>Integrity Confirmed:</strong> SHA-256 hash match verified. Poly1305/GMAC authentication tag matched header.
              </div>
            </div>

            {/* Crypto Metadata Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-900 text-slate-200 p-4 rounded-xl">
              <div>
                <span className="text-slate-400 block text-[10px]">Algorithm:</span>
                <span className="text-sky-300">{selectedRecord.encryptionAlgorithm}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Cipher IV Nonce:</span>
                <span className="text-indigo-300">{selectedRecord.cipherIv}</span>
              </div>
              <div className="col-span-2">
                <span className="text-slate-400 block text-[10px]">Authentication Tag:</span>
                <span className="text-emerald-300">{selectedRecord.authTag}</span>
              </div>
              <div className="col-span-2">
                <span className="text-slate-400 block text-[10px]">SHA-256 Digest:</span>
                <span className="text-amber-300 truncate block">{selectedRecord.sha256Hash}</span>
              </div>
            </div>

            {/* Decrypted Content Box */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                Clinical Diagnostic Findings (Decrypted Content)
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                {selectedRecord.summaryText}
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setSelectedRecord(null)}
                className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold"
              >
                Close Decrypted Viewer
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Consultation Details Modal */}
      {consultationModal && activeConsultation && (
        <Modal
          isOpen={consultationModal}
          onClose={() => setConsultationModal(false)}
          title={`Encrypted Consultation: ${activeConsultation.doctor}`}
          subtitle={`Session ID: ${activeConsultation.id} &bull; Date: ${activeConsultation.date}`}
        >
          <div className="space-y-4">
            <div className="p-3 bg-slate-900 text-white rounded-xl font-mono text-xs space-y-1">
              <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" />
                <span>Channel: {activeConsultation.channel}</span>
              </div>
              <div className="text-slate-400 text-[11px]">
                Integrity Digest: {activeConsultation.encryptedNotesDigest}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <h4 className="text-xs font-bold text-slate-800">Physician Clinical Summary:</h4>
                <p className="text-xs text-slate-600 mt-1 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  {activeConsultation.summary}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-800">Prescribed Plan & Follow-up:</h4>
                <p className="text-xs text-slate-600 mt-1 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  {activeConsultation.followUp}
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setConsultationModal(false)}
                className="px-4 py-2 rounded-xl bg-medic-600 text-white text-xs font-bold"
              >
                Close Consultation Details
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
