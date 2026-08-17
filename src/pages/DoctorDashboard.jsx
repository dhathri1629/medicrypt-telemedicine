import React from 'react';
import { useSecurity } from '../context/SecurityContext';
import { DOCTOR_ASSIGNED_PATIENTS } from '../data/mockData';
import {
  Users,
  Calendar,
  FileCheck2,
  FileText,
  ShieldCheck,
  ArrowRight,
  Eye,
  PlusCircle,
  Stethoscope,
  Clock,
  CheckCircle2,
  Video,
  Key
} from 'lucide-react';
import SecurityBadge from '../components/SecurityBadge';

export default function DoctorDashboard() {
  const { currentUser, setActiveTab, setSelectedPatientId, prescriptions } = useSecurity();

  const handleOpenPatientDetail = (patientId) => {
    setSelectedPatientId(patientId);
    setActiveTab('patient-detail');
  };

  return (
    <div className="space-y-6">
      {/* Doctor Header Banner */}
      <div className="bg-gradient-to-r from-navy-900 via-navy-850 to-slate-900 rounded-2xl p-6 lg:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-medic-950/90 border border-medic-500/40 text-xs font-mono text-medic-300 mb-2">
              <Key className="w-3 h-3 text-medic-400" />
              <span>RSA-PSS-4096 Physician Signature Enclave Active</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">
              Clinical Portal &bull; {currentUser.name}
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              {currentUser.title} &bull; {currentUser.hospital}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('prescription-create')}
              className="px-4 py-2.5 rounded-xl bg-medic-600 hover:bg-medic-700 text-white text-xs font-bold flex items-center gap-2 shadow-subtle-glow transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Issue Digital Prescription</span>
            </button>
            <button
              onClick={() => setActiveTab('upload')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-2 border border-slate-700 transition-all"
            >
              <FileText className="w-4 h-4 text-sky-400" />
              <span>Upload Lab PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1: Today's Consultations */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Today's Consults
            </span>
            <div className="w-8 h-8 rounded-xl bg-medic-50 text-medic-600 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-2xl font-black text-slate-900">6 Sessions</p>
            <p className="text-xs text-medic-600 font-medium mt-1">2 Remaining</p>
          </div>
        </div>

        {/* Card 2: Assigned Patients */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Assigned Patients
            </span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-2xl font-black text-slate-900">24 Patients</p>
            <p className="text-xs text-purple-700 font-medium mt-1">E2EE Channels Active</p>
          </div>
        </div>

        {/* Card 3: Pending Reports */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Pending Reports
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-2xl font-black text-slate-900">3 Reports</p>
            <p className="text-xs text-amber-700 font-medium mt-1">Requires Review</p>
          </div>
        </div>

        {/* Card 4: Prescriptions Issued */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Prescriptions Issued
            </span>
            <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <FileCheck2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-2xl font-black text-slate-900">{prescriptions.length} Signed</p>
            <p className="text-xs text-teal-700 font-medium mt-1">RSA-4096 Validated</p>
          </div>
        </div>

        {/* Card 5: Security Status */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Crypto Status
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-2xl font-black text-emerald-600">Hardware HSM</p>
            <p className="text-xs text-slate-500 mt-1 font-mono">FIPS 140-3 Level 3</p>
          </div>
        </div>
      </div>

      {/* Patient List Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">Assigned Patient Panel</h2>
            <p className="text-xs text-slate-500">
              Zero-Knowledge Client-Side Access &bull; End-to-End Encrypted Telemetry
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-mono">Filter: All Active</span>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3 px-4">Patient Name</th>
                <th className="py-3 px-4">Condition & Vitals</th>
                <th className="py-3 px-4">Consultation Status</th>
                <th className="py-3 px-4">Last Consult</th>
                <th className="py-3 px-4">Encrypted Records</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {DOCTOR_ASSIGNED_PATIENTS.map((pt) => (
                <tr key={pt.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={pt.avatar}
                        alt={pt.name}
                        className="w-9 h-9 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <p className="font-bold text-slate-900">{pt.name}</p>
                        <p className="text-[11px] text-slate-500">
                          {pt.age} yrs &bull; {pt.gender}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-slate-800">{pt.condition}</p>
                    <p className="text-[11px] font-mono text-slate-500">
                      BP: {pt.recentVitals.bp} | HR: {pt.recentVitals.hr}
                    </p>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        pt.status === 'Stable'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : pt.status === 'Needs Review'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-sky-50 text-sky-700 border border-sky-200'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                      <span>{pt.status}</span>
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-600">{pt.lastConsult}</td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1 font-mono text-slate-700 bg-slate-100 px-2 py-0.5 rounded text-[11px]">
                      <FileText className="w-3 h-3 text-slate-500" />
                      <span>{pt.recordsCount} Encrypted</span>
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleOpenPatientDetail(pt.id)}
                      className="px-3 py-1.5 rounded-lg bg-medic-50 hover:bg-medic-100 text-medic-700 text-xs font-bold inline-flex items-center gap-1 border border-medic-200 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Dossier</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
