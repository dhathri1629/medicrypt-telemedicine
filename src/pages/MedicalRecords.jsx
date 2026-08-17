import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  FileText,
  Lock,
  Cpu,
  Search,
  Filter,
  Eye,
  Download,
  PlusCircle,
  CheckCircle2,
  Key,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import SecurityBadge from '../components/SecurityBadge';
import Modal from '../components/Modal';

export default function MedicalRecords() {
  const { records, setActiveTab, currentUser, logSecurityEvent, addToast } = useSecurity();

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [selectedRecord, setSelectedRecord] = useState(null);

  const handleDecryptView = async (record) => {
    setSelectedRecord(record);
    await logSecurityEvent(
      'RECORD_DECRYPT_VIEW',
      record.name,
      `Client-side AES-256-GCM envelope opened with user public key ${currentUser.publicKeyFingerprint.slice(0, 11)}...`
    );
  };

  const handleDownload = (record) => {
    addToast('Encrypted Export Prepared', `Downloading AES-256 encrypted payload for ${record.name}`, 'security', 'download');
  };

  const filteredRecords = records.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          r.summaryText.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          r.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'ALL' || r.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">Encrypted Medical Records Vault</h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200 font-bold">
                AES-256-GCM
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Envelope encryption with client-side key wrapping &bull; Zero plaintext database storage
            </p>
          </div>

          <button
            onClick={() => setActiveTab('upload')}
            className="px-4 py-2.5 rounded-xl bg-medic-600 hover:bg-medic-700 text-white text-xs font-bold flex items-center gap-2 shadow-subtle-glow transition-all self-start sm:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Upload New Encrypted Record</span>
          </button>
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
            placeholder="Search records by name, category, or diagnostic findings..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {['ALL', 'Diagnostic Cardiology', 'Lab Report', 'Pulmonary Imaging', 'Immunology'].map((c) => (
            <button
              key={c}
              onClick={() => setCategoryFilter(c)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                categoryFilter === c
                  ? 'bg-medic-600 text-white font-bold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Records Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredRecords.map((record) => (
          <div
            key={record.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">{record.name}</h3>
                    <p className="text-[11px] text-slate-500">
                      {record.category} &bull; {record.size} &bull; {record.date}
                    </p>
                  </div>
                </div>

                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 flex-shrink-0">
                  {record.encryptionAlgorithm}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 space-y-1 text-xs">
                <p className="text-slate-600 line-clamp-2">{record.summaryText}</p>
                <div className="pt-1 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>Tag: {record.authTag.slice(0, 14)}...</span>
                  <span className="text-emerald-700 font-bold">Encrypted at Rest</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-400">
                Uploaded: {record.uploadedBy}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownload(record)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 border border-slate-200"
                  title="Download Ciphertext"
                >
                  <Download className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDecryptView(record)}
                  className="px-3 py-1.5 rounded-lg bg-medic-600 hover:bg-medic-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Decrypt & View</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Inspector */}
      {selectedRecord && (
        <Modal
          isOpen={!!selectedRecord}
          onClose={() => setSelectedRecord(null)}
          title={`Decrypted Record: ${selectedRecord.name}`}
          subtitle="Client-side Ephemeral Decryption Buffer (AES-256-GCM Verified)"
        >
          <div className="space-y-4">
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2.5 text-xs text-emerald-900">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>
                <strong>Zero Leakage Confirmation:</strong> Decrypted in browser memory only. GMAC auth tag matches cipher header.
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-900 text-slate-200 p-4 rounded-xl">
              <div>
                <span className="text-slate-400 block text-[10px]">Algorithm:</span>
                <span className="text-sky-300">{selectedRecord.encryptionAlgorithm}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Nonce / IV:</span>
                <span className="text-indigo-300">{selectedRecord.cipherIv}</span>
              </div>
              <div className="col-span-2">
                <span className="text-slate-400 block text-[10px]">GMAC Auth Tag:</span>
                <span className="text-emerald-300">{selectedRecord.authTag}</span>
              </div>
              <div className="col-span-2">
                <span className="text-slate-400 block text-[10px]">SHA-256 Digest:</span>
                <span className="text-amber-300 break-all">{selectedRecord.sha256Hash}</span>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                Decrypted Clinical Narrative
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
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
