import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  Video,
  Calendar,
  Lock,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  User,
  Activity,
  Mic,
  MicOff,
  VideoOff,
  PhoneOff
} from 'lucide-react';
import SecurityBadge from '../components/SecurityBadge';
import Modal from '../components/Modal';

export default function Consultations() {
  const { recentConsultations, logSecurityEvent, currentUser } = useSecurity();
  const [selectedConsult, setSelectedConsult] = useState(null);
  const [inCall, setInCall] = useState(false);

  const handleStartCall = async (consult) => {
    setSelectedConsult(consult);
    setInCall(true);
    await logSecurityEvent('CONSULTATION_START', `mTLS Video Session #${consult.id}`, 'Negotiated TLS 1.3 video stream with DTLS-SRTP encryption');
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">Encrypted Telemedicine Consultations</h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold">
                DTLS-SRTP / TLS 1.3
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Real-time end-to-end encrypted audio/video channels &bull; Ephemeral DTLS session negotiation
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs bg-slate-900 text-slate-200 px-3 py-1.5 rounded-xl">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Port 8443 (mTLS Strict)</span>
          </div>
        </div>
      </div>

      {/* Consultations List */}
      <div className="grid grid-cols-1 gap-4">
        {recentConsultations.map((consult) => (
          <div
            key={consult.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-medic-50 text-medic-600 flex items-center justify-center flex-shrink-0">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-900">{consult.doctor}</h3>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-sky-100 text-sky-800">
                      {consult.doctorSpecialty}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      #{consult.id}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {consult.date} at {consult.time} ({consult.duration})
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-600 pl-1">{consult.summary}</p>

              <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500 pl-1">
                <span className="flex items-center gap-1 text-emerald-700 font-bold">
                  <Lock className="w-2.5 h-2.5" />
                  <span>{consult.channel}</span>
                </span>
                <span>&bull;</span>
                <span>Digest: {consult.encryptedNotesDigest?.slice(0, 14)}...</span>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start md:self-center">
              <button
                onClick={() => handleStartCall(consult)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm transition-all ${
                  consult.status === 'Upcoming'
                    ? 'bg-medic-600 hover:bg-medic-700 text-white shadow-subtle-glow animate-pulse'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>{consult.status === 'Upcoming' ? 'Join Encrypted Room' : 'Review Session Recording'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Simulated Live Video Consultation Modal */}
      {inCall && selectedConsult && (
        <Modal
          isOpen={inCall}
          onClose={() => setInCall(false)}
          title={`Encrypted Telemedicine Session: ${selectedConsult.doctor}`}
          subtitle={`Channel: DTLS 1.3 / SRTP &bull; Latency: 14ms &bull; 0 Packet Loss`}
          maxWidth="max-w-4xl"
        >
          <div className="space-y-4">
            {/* Video Placeholder Box with Security HUD */}
            <div className="relative bg-slate-950 rounded-2xl h-80 overflow-hidden flex items-center justify-center border border-slate-800">
              <div className="absolute top-3 left-3 flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-slate-700 text-xs font-mono text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>DTLS-SRTP 256-bit Encrypted Stream</span>
              </div>

              <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-slate-700 text-xs font-mono text-slate-300">
                <span>REC &bull; 04:18</span>
              </div>

              <div className="text-center text-slate-400 space-y-2">
                <div className="w-16 h-16 rounded-full bg-medic-900/60 border border-medic-500/40 mx-auto flex items-center justify-center text-medic-400">
                  <Video className="w-8 h-8" />
                </div>
                <p className="text-xs font-semibold text-slate-300">
                  Connected to Dr. Sarah Vance, MD (Chief Cardiologist)
                </p>
                <p className="text-[11px] font-mono text-slate-500">
                  Cipher: TLS_AES_256_GCM_SHA384 &bull; WebRTC E2EE Enclave Active
                </p>
              </div>

              {/* Bottom Video Controls */}
              <div className="absolute bottom-4 flex items-center gap-3">
                <button className="p-3 rounded-full bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 transition-colors">
                  <Mic className="w-4 h-4" />
                </button>
                <button className="p-3 rounded-full bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 transition-colors">
                  <Video className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setInCall(false)}
                  className="px-5 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-colors"
                >
                  <PhoneOff className="w-4 h-4" />
                  <span>End Encrypted Call</span>
                </button>
              </div>
            </div>

            {/* Session Notes */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Real-time Encrypted Clinical Notes & Vital Feed
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Patient resting heart rate 72 bpm. 24-hr Holter ECG analysis verified. Digital prescription for 10mg Propranolol transmitted via RSA-4096 signature enclave.
              </p>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
