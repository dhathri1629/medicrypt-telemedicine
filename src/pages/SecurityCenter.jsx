import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import { SECURITY_LAYERS } from '../data/mockData';
import {
  Shield,
  Lock,
  Cpu,
  Key,
  Hash,
  FileCheck2,
  Users,
  Binary,
  CheckCircle2,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Activity,
  Flame
} from 'lucide-react';
import SecurityBadge from '../components/SecurityBadge';

export default function SecurityCenter() {
  const { setActiveTab } = useSecurity();
  const [selectedLayerId, setSelectedLayerId] = useState('layer_4'); // default Data layer

  const selectedLayer = SECURITY_LAYERS.find(l => l.id === selectedLayerId) || SECURITY_LAYERS[3];

  const getLayerIcon = (level) => {
    switch (level) {
      case 1: return Shield;
      case 2: return Lock;
      case 3: return Key;
      case 4: return Cpu;
      case 5: return Hash;
      case 6: return FileCheck2;
      case 7: return Users;
      case 8: return Binary;
      default: return ShieldCheck;
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-navy-900 via-navy-850 to-slate-900 rounded-2xl p-6 lg:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-xs font-mono text-emerald-300 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>8-Layer Defense-in-Depth Architecture Active</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">
              MediCrypt Cybersecurity Center
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              End-to-End Cryptographic Framework &bull; Zero-Knowledge Telemedicine Architecture
            </p>
          </div>

          <button
            onClick={() => setActiveTab('attack-lab')}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold flex items-center gap-2 shadow-subtle-glow transition-all self-start md:self-auto"
          >
            <Flame className="w-4 h-4" />
            <span>Launch Attack Simulation Lab</span>
          </button>
        </div>
      </div>

      {/* Layer Architecture Visual Grid: Left (Layer Stack) & Right (Deep Dive) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Layered Stack Selector (5 Cols) */}
        <div className="lg:col-span-5 space-y-2.5">
          <div className="flex items-center justify-between pb-2 px-1">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-medic-600" />
              <span>Defense-in-Depth Layer Stack</span>
            </span>
            <span className="text-[10px] font-mono text-slate-500">8 of 8 Active</span>
          </div>

          {SECURITY_LAYERS.map((layer) => {
            const Icon = getLayerIcon(layer.level);
            const isSelected = selectedLayerId === layer.id;

            return (
              <button
                key={layer.id}
                onClick={() => setSelectedLayerId(layer.id)}
                className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                  isSelected
                    ? 'bg-navy-900 text-white border-medic-500 shadow-md ring-2 ring-medic-500/30'
                    : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                      isSelected ? 'bg-medic-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    L{layer.level}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold leading-tight">{layer.name}</h4>
                    <p className={`text-[10px] font-mono mt-0.5 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                      {layer.status}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-emerald-400' : 'bg-emerald-500'}`}></span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isSelected ? 'text-medic-400' : 'text-slate-300'}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Layer Inspector Dossier (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-medic-50 border border-medic-200 text-medic-600 flex items-center justify-center shadow-sm">
                {React.createElement(getLayerIcon(selectedLayer.level), { className: 'w-6 h-6' })}
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-medic-600">
                  Layer {selectedLayer.level} Specification
                </span>
                <h3 className="text-lg font-black text-slate-900">{selectedLayer.name}</h3>
              </div>
            </div>

            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
              {selectedLayer.status}
            </span>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Architectural Function & Protection Mechanism:
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200/80">
              {selectedLayer.description}
            </p>
          </div>

          {/* Protocols Enforced */}
          <div>
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Cryptographic Standards & Active Protocols:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {selectedLayer.protocols.map((proto, idx) => (
                <div
                  key={idx}
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2 text-xs font-mono text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="font-semibold truncate">{proto}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Real-time Telemetry Bar */}
          <div className="p-4 bg-slate-900 text-white rounded-xl font-mono text-xs space-y-1.5 border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 text-[10px]">
              <span className="text-cyan-400 font-bold uppercase">Active Hardware Status:</span>
              <span className="text-emerald-400 font-bold">100% Enforced</span>
            </div>
            <p className="text-slate-200 text-[11px]">{selectedLayer.metrics}</p>
          </div>

          {/* Quick Action to test this layer */}
          <div className="pt-2 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              Simulate packet tampering or attack against Layer {selectedLayer.level}:
            </span>
            <button
              onClick={() => setActiveTab('attack-lab')}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <span>Test in Attack Lab</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
