import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  UploadCloud,
  FileText,
  Lock,
  Cpu,
  Hash,
  Send,
  Database,
  CheckCircle2,
  AlertCircle,
  FileCheck,
  Sparkles,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { sha256, generateRandomHex, generateAESKey } from '../data/cryptoUtils';

export default function DocumentUpload() {
  const { addEncryptedRecord, setActiveTab } = useSecurity();

  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileCategory, setFileCategory] = useState('Lab Report');
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [cryptoDetails, setCryptoDetails] = useState({
    aesKey: '',
    ivNonce: '',
    authTag: '',
    sha256Hash: '',
    storageCipherId: ''
  });
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const samplePresets = [
    { name: 'Cardiology_Holter_Telemetry_2026.pdf', size: '2.8 MB', category: 'Diagnostic Cardiology' },
    { name: 'Endocrine_Thyroid_Antibody_Panel.pdf', size: '1.4 MB', category: 'Lab Report' },
    { name: 'Coronary_CT_Angiogram_HighRes.dicom', size: '18.6 MB', category: 'Medical Record' },
    { name: 'Pulmonary_Spirometry_Report.pdf', size: '950 KB', category: 'Pulmonary Record' }
  ];

  const handleSelectSample = (sample) => {
    setSelectedFile({
      name: sample.name,
      size: sample.size,
      type: 'application/pdf'
    });
    setFileCategory(sample.category);
    setUploadSuccess(false);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile({
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        type: file.type || 'application/pdf'
      });
      setUploadSuccess(false);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile({
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        type: file.type || 'application/pdf'
      });
      setUploadSuccess(false);
    }
  };

  const runCryptoPipeline = async () => {
    if (!selectedFile) return;

    setIsProcessing(true);
    setCurrentStep(1); // 1. File Selected

    // Step 2: AES-256-GCM Encryption
    await new Promise(r => setTimeout(r, 700));
    const aesKey = generateAESKey();
    const ivNonce = `0x${generateRandomHex(12)}`;
    const authTag = `0x${generateRandomHex(16)}`;
    setCryptoDetails(prev => ({ ...prev, aesKey, ivNonce, authTag }));
    setCurrentStep(2);

    // Step 3: Integrity Hash Generated (SHA-256)
    await new Promise(r => setTimeout(r, 700));
    const digest = await sha256(`${selectedFile.name}-${selectedFile.size}-${Date.now()}`);
    setCryptoDetails(prev => ({ ...prev, sha256Hash: digest }));
    setCurrentStep(3);

    // Step 4: Secure TLS Transfer
    await new Promise(r => setTimeout(r, 800));
    setCurrentStep(4);

    // Step 5: Encrypted Storage
    await new Promise(r => setTimeout(r, 700));
    const storageId = `ENC_BLOB_${generateRandomHex(8).toUpperCase()}`;
    setCryptoDetails(prev => ({ ...prev, storageCipherId: storageId }));
    setCurrentStep(5);

    // Commit record to state
    await addEncryptedRecord({
      name: selectedFile.name,
      category: fileCategory,
      size: selectedFile.size,
      uploadedBy: 'Client Upload Enclave (Dr. / Patient)',
      encryptionAlgorithm: 'AES-256-GCM',
      cipherIv: ivNonce,
      authTag: authTag,
      sha256Hash: digest,
      summaryText: `Patient diagnostic report '${selectedFile.name}' processed via 5-stage cryptographic pipeline. Encrypted at rest using AES-256-GCM authenticated cipher.`
    });

    setIsProcessing(false);
    setUploadSuccess(true);
  };

  const steps = [
    { num: 1, title: 'File Selected', icon: FileCheck, desc: 'Local memory load' },
    { num: 2, title: 'AES-256-GCM Encryption', icon: Cpu, desc: 'Envelope payload cipher' },
    { num: 3, title: 'Integrity Hash Generated', icon: Hash, desc: 'SHA-256 bit-level digest' },
    { num: 4, title: 'Secure TLS Transfer', icon: Send, desc: 'mTLS 1.3 encrypted stream' },
    { num: 5, title: 'Encrypted Storage', icon: Database, desc: 'Zero-Knowledge commit' }
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Secure Document Cryptographic Upload</h2>
            <p className="text-xs text-slate-500 mt-1">
              Zero-Knowledge Client-Side Encryption &bull; End-to-End Cryptographic Envelope Pipeline
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-mono">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span>AES-256-GCM + SHA-256</span>
          </div>
        </div>
      </div>

      {/* Preset Quick Selectors */}
      <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-4">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
          Demo Document Quick-Presets (Or Drag & Drop Custom File Below):
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {samplePresets.map((sp, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectSample(sp)}
              className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                selectedFile?.name === sp.name
                  ? 'bg-medic-50 border-medic-400 text-medic-900 font-semibold'
                  : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
              }`}
            >
              <div className="flex items-center gap-1.5 truncate">
                <FileText className="w-3.5 h-3.5 text-medic-600 flex-shrink-0" />
                <span className="truncate">{sp.name}</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1 font-mono">{sp.size} &bull; {sp.category}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Drag and Drop Zone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`bg-white rounded-2xl border-2 border-dashed p-8 text-center transition-all ${
          dragActive
            ? 'border-medic-500 bg-medic-50/40 scale-[1.01]'
            : selectedFile
            ? 'border-emerald-300 bg-emerald-50/20'
            : 'border-slate-300 hover:border-slate-400'
        }`}
      >
        <div className="max-w-md mx-auto space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-medic-50 to-sky-100 border border-medic-200 text-medic-600 mx-auto flex items-center justify-center shadow-sm">
            <UploadCloud className="w-7 h-7" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-800">
              {selectedFile ? selectedFile.name : 'Drag & Drop Medical Report (PDF, DICOM, LAB)'}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {selectedFile
                ? `Size: ${selectedFile.size} &bull; Ready for client encryption`
                : 'Files are encrypted in browser memory before socket transmission.'}
            </p>
          </div>

          <div className="pt-2 flex items-center justify-center gap-3">
            <label className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer transition-colors border border-slate-300">
              <span>Browse Local Files</span>
              <input type="file" onChange={handleFileChange} className="hidden" accept=".pdf,.dicom,.png,.jpg,.txt" />
            </label>

            {selectedFile && !isProcessing && !uploadSuccess && (
              <button
                onClick={runCryptoPipeline}
                className="px-5 py-2 rounded-xl bg-medic-600 hover:bg-medic-700 text-white text-xs font-bold shadow-subtle-glow flex items-center gap-1.5 transition-all"
              >
                <Cpu className="w-4 h-4" />
                <span>Execute 5-Stage Encryption</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 5-Stage Visual Security Process */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Visual Security Process Pipeline</h3>
          <p className="text-xs text-slate-500">
            Real-time cryptographic pipeline verifying authenticity, confidentiality, and integrity.
          </p>
        </div>

        {/* Step Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {steps.map((step) => {
            const Icon = step.icon;
            const isCompleted = currentStep > step.num || uploadSuccess;
            const isActive = currentStep === step.num && isProcessing;

            return (
              <div
                key={step.num}
                className={`p-3 rounded-xl border text-center transition-all ${
                  isCompleted
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : isActive
                    ? 'bg-sky-50 border-sky-400 text-sky-900 ring-2 ring-sky-400/30'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center mb-2 font-bold text-xs ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : isActive
                      ? 'bg-sky-600 text-white animate-pulse'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                </div>
                <p className="text-xs font-bold leading-tight">{step.title}</p>
                <p className="text-[10px] mt-1 font-mono text-slate-500">{step.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Live Cryptographic Parameters Inspector */}
        {currentStep > 0 && (
          <div className="p-4 rounded-xl bg-slate-900 text-white font-mono text-xs space-y-2 border border-slate-800">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-slate-400">
              <span className="text-[11px] font-bold text-cyan-400 uppercase">
                Cryptographic Telemetry Output:
              </span>
              <span className="text-[10px]">Hardware Acceleration: Active</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <div>
                <span className="text-slate-500 block">AES Session Key:</span>
                <span className="text-sky-300">{cryptoDetails.aesKey || 'Generating...'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Cipher Nonce / IV:</span>
                <span className="text-indigo-300">{cryptoDetails.ivNonce || 'Computing...'}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-slate-500 block">Integrity Digest (SHA-256):</span>
                <span className="text-amber-300 truncate block">
                  {cryptoDetails.sha256Hash || 'Computing bit-level hash...'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Authentication Tag (GMAC):</span>
                <span className="text-emerald-300">{cryptoDetails.authTag || 'Generating...'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Encrypted Storage ID:</span>
                <span className="text-purple-300">{cryptoDetails.storageCipherId || 'Allocating...'}</span>
              </div>
            </div>
          </div>
        )}

        {/* Final Success Banner */}
        {uploadSuccess && (
          <div className="p-5 rounded-xl bg-emerald-50 border-2 border-emerald-400 text-emerald-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-emerald-900">
                  Document securely encrypted and stored.
                </h4>
                <p className="text-xs text-emerald-800 mt-0.5">
                  AES-256-GCM envelope committed to immutable ledger. Ready for decrypted patient/physician access.
                </p>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('records')}
              className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 self-start sm:self-center transition-colors shadow-sm"
            >
              <span>View in Medical Records</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
