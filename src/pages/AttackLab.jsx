import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import { ATTACK_LAB_PACKETS } from '../data/mockData';
import {
  Flame,
  ShieldCheck,
  AlertTriangle,
  Radio,
  RadioTower,
  Terminal,
  ShieldAlert,
  Play,
  RotateCcw,
  CheckCircle2,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Cpu,
  Binary,
  Layers,
  ArrowRight
} from 'lucide-react';
import SecurityBadge from '../components/SecurityBadge';

export default function AttackLab() {
  const { addToast, logSecurityEvent } = useSecurity();
  const [activeMode, setActiveMode] = useState('comparison'); // 'comparison' | 'insecure' | 'secure'
  const [selectedAttack, setSelectedAttack] = useState('arp'); // 'arp' | 'sniff' | 'mitm' | 'tamper'
  const [isAttackRunning, setIsAttackRunning] = useState(false);
  const [attackOutput, setAttackOutput] = useState(null);
  const [selectedPacketIndex, setSelectedPacketIndex] = useState(0);

  const runAttackSimulation = async (type) => {
    setSelectedAttack(type);
    setIsAttackRunning(true);
    setAttackOutput(null);

    await new Promise(r => setTimeout(r, 1200));

    if (type === 'arp') {
      setAttackOutput({
        name: 'ARP Cache Poisoning & Gratuitous Spoof',
        insecureResult: 'POISONING SUCCEEDED: Attacker MAC (00:14:22:01:23:45) forged gateway IP 192.168.1.1. Insecure HTTP traffic routed directly through sniffer. Patient Asha Patel diagnosis & dosage captured in plaintext!',
        secureResult: 'ATTACK MITIGATED & BLOCKED: MediCrypt mTLS certificate pinning and Snort Rule #2026-ARP detected rogue ARP replies. Kernel dropped 420 spoofed frames. TLS 1.3 payload remained 100% unreadable (ciphertext only).',
        status: 'DEFENSE_SUCCESS'
      });
      await logSecurityEvent('SECURITY_ALERT_GENERATED', 'Port 8443 mTLS Gateway', 'Snort IDS: Gratuitous ARP Poisoning detected & blacklisted (Simulation)');
    } else if (type === 'sniff') {
      setAttackOutput({
        name: 'Passive Promiscuous Wireshark Packet Sniffing',
        insecureResult: 'PLAINTEXT LEAKED: Attacker wireshark dump captured `{"patient":"Asha Patel", "diagnosis":"Sinus Arrhythmia", "dosage":"10mg"}` without encryption.',
        secureResult: 'CIPHERTEXT PROTECTED: Sniffer captured 914 bytes of high-entropy TLS 1.3 payload. Zero PII or medical data revealed. Key exchange ECDHE-P384 nonces resistant to offline cryptanalysis.',
        status: 'DEFENSE_SUCCESS'
      });
    } else if (type === 'tamper') {
      setAttackOutput({
        name: 'Active Man-in-the-Middle (MITM) Prescription Tampering',
        insecureResult: 'UNNOTICED FORGERY: Attacker intercepted HTTP stream and edited prescription dosage from "10mg" to "500mg". Insecure client accepted dangerous modified dosage without integrity check!',
        secureResult: 'TAMPER DETECTED: Attacker modified 1 byte in payload. MediCrypt SHA-256 integrity digest failed and Doctor RSA-4096 digital signature was invalidated. Prescription quarantined with critical warning.',
        status: 'DEFENSE_SUCCESS'
      });
    } else if (type === 'replay') {
      setAttackOutput({
        name: 'Session Ticket Replay Attack',
        insecureResult: 'REPLAY ACCEPTED: Attacker captured unauthenticated HTTP session cookie and re-sent request, successfully executing unauthorized duplicate transaction.',
        secureResult: 'REPLAY REJECTED: MediCrypt TLS 1.3 RFC 8446 anti-replay window detected duplicate timestamp & nonce. Gateway returned 401 Unauthorized.',
        status: 'DEFENSE_SUCCESS'
      });
    }

    setIsAttackRunning(false);
    addToast('CNS Attack Simulation Completed', `Evaluated ${type.toUpperCase()} vector: MediCrypt defense-in-depth validated!`, 'success', 'shield-check');
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-950 via-navy-900 to-slate-900 rounded-2xl p-6 lg:p-8 text-white shadow-xl relative overflow-hidden border border-slate-800">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/50 text-xs font-mono text-amber-300 mb-2">
              <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>7th Sem CNS Project Demonstration & Viva Lab</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-black tracking-tight">
              MediCrypt Attack & Defense Simulation Lab
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              Comparative Analysis: Insecure Telemedicine Baseline vs. MediCrypt Cryptographic Defense
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-900 rounded-xl border border-slate-700">
            <button
              onClick={() => setActiveMode('comparison')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeMode === 'comparison' ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Side-by-Side Comparison
            </button>
            <button
              onClick={() => setActiveMode('insecure')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeMode === 'insecure' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Insecure HTTP Demo
            </button>
            <button
              onClick={() => setActiveMode('secure')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeMode === 'secure' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              MediCrypt E2EE Demo
            </button>
          </div>
        </div>
      </div>

      {/* Attack Vector Interactive Trigger Console */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Select Attack Vector to Execute
            </h3>
            <p className="text-xs text-slate-500">
              Live simulation of active network eavesdropping, ARP poisoning, and MITM tampering.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-400">Target: Telemedicine Gateway :8443</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={() => runAttackSimulation('arp')}
            disabled={isAttackRunning}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              selectedAttack === 'arp'
                ? 'bg-amber-50/70 border-amber-400 ring-2 ring-amber-400/30'
                : 'bg-slate-50 border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">ARP Cache Poisoning</span>
              <Radio className="w-4 h-4 text-amber-600" />
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Gratuitous ARP spoof to hijack default gateway.</p>
          </button>

          <button
            onClick={() => runAttackSimulation('sniff')}
            disabled={isAttackRunning}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              selectedAttack === 'sniff'
                ? 'bg-amber-50/70 border-amber-400 ring-2 ring-amber-400/30'
                : 'bg-slate-50 border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">Packet Sniffing</span>
              <Eye className="w-4 h-4 text-rose-600" />
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Wireshark promiscuous mode deep inspection.</p>
          </button>

          <button
            onClick={() => runAttackSimulation('tamper')}
            disabled={isAttackRunning}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              selectedAttack === 'tamper'
                ? 'bg-amber-50/70 border-amber-400 ring-2 ring-amber-400/30'
                : 'bg-slate-50 border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">MITM Payload Tampering</span>
              <Unlock className="w-4 h-4 text-rose-600" />
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Modify dosage from 10mg to 500mg in transit.</p>
          </button>

          <button
            onClick={() => runAttackSimulation('replay')}
            disabled={isAttackRunning}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              selectedAttack === 'replay'
                ? 'bg-amber-50/70 border-amber-400 ring-2 ring-amber-400/30'
                : 'bg-slate-50 border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">Replay Attack</span>
              <RotateCcw className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Re-transmitting intercepted session nonces.</p>
          </button>
        </div>

        {isAttackRunning && (
          <div className="p-4 bg-slate-900 rounded-xl text-amber-300 font-mono text-xs flex items-center justify-center gap-3 border border-amber-500/30">
            <div className="w-4 h-4 border-2 border-amber-400/30 border-t-amber-400 rounded-full animate-spin"></div>
            <span>Executing simulation against simulated network tap...</span>
          </div>
        )}
      </div>

      {/* Live Simulation Evaluation Result Box */}
      {attackOutput && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          {/* Insecure Outcome */}
          <div className="bg-rose-50 border-2 border-rose-400 rounded-2xl p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-rose-200">
              <span className="text-xs font-black uppercase tracking-wider text-rose-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                Before MediCrypt (Insecure Baseline)
              </span>
              <span className="text-[10px] font-mono bg-rose-200 text-rose-900 px-2 py-0.5 rounded font-bold">
                COMPROMISED
              </span>
            </div>
            <h4 className="text-sm font-bold text-rose-950">{attackOutput.name}</h4>
            <p className="text-xs text-rose-900 leading-relaxed font-sans">{attackOutput.insecureResult}</p>
          </div>

          {/* Secure Outcome */}
          <div className="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-emerald-200">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                After MediCrypt (Defended & Encrypted)
              </span>
              <span className="text-[10px] font-mono bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded font-bold">
                DEFENDED ✓
              </span>
            </div>
            <h4 className="text-sm font-bold text-emerald-950">{attackOutput.name}</h4>
            <p className="text-xs text-emerald-900 leading-relaxed font-sans">{attackOutput.secureResult}</p>
          </div>
        </div>
      )}

      {/* Large Side-by-Side Wireshark Packet Sniffer Comparison */}
      {(activeMode === 'comparison' || activeMode === 'insecure') && (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl text-white space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-rose-950 text-rose-400 border border-rose-800 flex items-center justify-center">
                <Unlock className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>Insecure Telemedicine Protocol (Wireshark Capture #1)</span>
                  <span className="text-[10px] font-mono bg-rose-900/80 text-rose-200 px-2 py-0.5 rounded">
                    Plain HTTP / Unencrypted
                  </span>
                </h3>
                <p className="text-[11px] text-slate-400">Captured by Attacker via Promiscuous ARP Spoof</p>
              </div>
            </div>
            <span className="text-xs font-mono text-rose-400 font-bold">PATIENT DATA EXPOSED</span>
          </div>

          {/* Wireshark Table 1 */}
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="bg-slate-950 text-slate-400 border-b border-slate-800 text-[11px]">
                  <th className="py-2 px-3">No.</th>
                  <th className="py-2 px-3">Time</th>
                  <th className="py-2 px-3">Source</th>
                  <th className="py-2 px-3">Destination</th>
                  <th className="py-2 px-3">Protocol</th>
                  <th className="py-2 px-3">Length</th>
                  <th className="py-2 px-3">Info</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-[11px]">
                {ATTACK_LAB_PACKETS.insecure.map((pkt) => (
                  <tr key={pkt.no} className="bg-rose-950/20 text-rose-200 hover:bg-rose-950/40">
                    <td className="py-2 px-3">{pkt.no}</td>
                    <td className="py-2 px-3">{pkt.time}</td>
                    <td className="py-2 px-3 text-slate-300">{pkt.source}</td>
                    <td className="py-2 px-3 text-slate-300">{pkt.dest}</td>
                    <td className="py-2 px-3 font-bold text-rose-400">{pkt.protocol}</td>
                    <td className="py-2 px-3">{pkt.length}</td>
                    <td className="py-2 px-3 font-bold text-white">{pkt.info}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Raw Hex & ASCII Dump (Insecure) */}
          <div className="p-4 bg-slate-950 rounded-xl border border-rose-900/60 font-mono text-[11px] text-rose-200 overflow-x-auto">
            <p className="text-[10px] uppercase font-bold text-rose-400 mb-1">
              Decoded ASCII Payload (Vulnerability: Plaintext Patient Records Leaked):
            </p>
            <pre className="text-slate-300 leading-tight whitespace-pre-wrap">
              {ATTACK_LAB_PACKETS.insecure[0].hexDump}
            </pre>
          </div>
        </div>
      )}

      {/* MediCrypt Defense Wireshark Stream */}
      {(activeMode === 'comparison' || activeMode === 'secure') && (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl text-white space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center justify-center">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>MediCrypt Encrypted Defense Protocol (Wireshark Capture #2)</span>
                  <span className="text-[10px] font-mono bg-emerald-900/80 text-emerald-200 px-2 py-0.5 rounded">
                    TLS 1.3 / AES-256-GCM
                  </span>
                </h3>
                <p className="text-[11px] text-slate-400">Authenticated & Encrypted Channel with Snort IDS Rule Enforced</p>
              </div>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold">ENCRYPTED & PROTECTED</span>
          </div>

          {/* Wireshark Table 2 */}
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="bg-slate-950 text-slate-400 border-b border-slate-800 text-[11px]">
                  <th className="py-2 px-3">No.</th>
                  <th className="py-2 px-3">Time</th>
                  <th className="py-2 px-3">Source</th>
                  <th className="py-2 px-3">Destination</th>
                  <th className="py-2 px-3">Protocol</th>
                  <th className="py-2 px-3">Length</th>
                  <th className="py-2 px-3">Info</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-[11px]">
                {ATTACK_LAB_PACKETS.secure.map((pkt) => (
                  <tr key={pkt.no} className="bg-emerald-950/20 text-emerald-200 hover:bg-emerald-950/40">
                    <td className="py-2 px-3">{pkt.no}</td>
                    <td className="py-2 px-3">{pkt.time}</td>
                    <td className="py-2 px-3 text-slate-300">{pkt.source}</td>
                    <td className="py-2 px-3 text-slate-300">{pkt.dest}</td>
                    <td className="py-2 px-3 font-bold text-emerald-400">{pkt.protocol}</td>
                    <td className="py-2 px-3">{pkt.length}</td>
                    <td className="py-2 px-3 font-bold text-white">{pkt.info}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Raw Hex & Ciphertext Dump (Secure) */}
          <div className="p-4 bg-slate-950 rounded-xl border border-emerald-900/60 font-mono text-[11px] text-emerald-200 overflow-x-auto">
            <p className="text-[10px] uppercase font-bold text-emerald-400 mb-1">
              Encrypted Payload Stream (Defense: High Entropy Hex — Zero Plaintext Exposure):
            </p>
            <pre className="text-slate-300 leading-tight whitespace-pre-wrap">
              {ATTACK_LAB_PACKETS.secure[0].hexDump}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
