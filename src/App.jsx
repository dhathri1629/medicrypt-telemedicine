import React, { useState } from 'react';
import { SecurityProvider, useSecurity } from './context/SecurityContext';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import ToastContainer from './components/ToastContainer';

// Page Views
import Login from './pages/Login';
import Register from './pages/Register';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDetail from './pages/PatientDetail';
import Consultations from './pages/Consultations';
import MedicalRecords from './pages/MedicalRecords';
import DocumentUpload from './pages/DocumentUpload';
import PrescriptionCreate from './pages/PrescriptionCreate';
import PrescriptionVerify from './pages/PrescriptionVerify';
import SecureMessages from './pages/SecureMessages';
import SecurityCenter from './pages/SecurityCenter';
import AttackLab from './pages/AttackLab';
import AuditLogs from './pages/AuditLogs';
import AdminDashboard from './pages/AdminDashboard';
import ProfileSettings from './pages/ProfileSettings';

function MainLayout() {
  const { currentRole, activeTab, setActiveTab } = useSecurity();
  const [mobileOpen, setMobileOpen] = useState(false);

  // If in standalone Auth screens, render dedicated auth page with quick back button
  if (activeTab === 'login' || activeTab === 'register') {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col justify-between">
        <div className="p-4 flex items-center justify-between max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-slate-900">Medi<span className="text-medic-600">Crypt</span></span>
            <span className="text-xs font-mono bg-slate-200 text-slate-700 px-2 py-0.5 rounded">Auth Gateway</span>
          </div>
          <button
            onClick={() => setActiveTab(currentRole === 'admin' ? 'admin-dashboard' : 'dashboard')}
            className="text-xs font-bold text-medic-600 hover:text-medic-700 hover:underline"
          >
            &larr; Back to Active Session ({currentRole.toUpperCase()})
          </button>
        </div>

        <main className="flex-1 flex items-center justify-center p-4">
          {activeTab === 'login' ? <Login /> : <Register />}
        </main>

        <footer className="py-4 text-center text-xs text-slate-500 font-mono">
          MediCrypt Secure Telemedicine UI &bull; TLS 1.3 &bull; AES-256-GCM &bull; RSA-PSS-4096
        </footer>
        <ToastContainer />
      </div>
    );
  }

  // Render the appropriate main content view
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return currentRole === 'doctor' ? <DoctorDashboard /> : <PatientDashboard />;
      case 'admin-dashboard':
        return <AdminDashboard />;
      case 'consultations':
        return <Consultations />;
      case 'records':
        return <MedicalRecords />;
      case 'prescriptions':
        return <Prescriptions />;
      case 'prescription-create':
        return <PrescriptionCreate />;
      case 'prescription-verify':
        return <PrescriptionVerify />;
      case 'upload':
        return <DocumentUpload />;
      case 'messages':
        return <SecureMessages />;
      case 'security-center':
        return <SecurityCenter />;
      case 'attack-lab':
        return <AttackLab />;
      case 'audit-logs':
        return <AuditLogs />;
      case 'patient-detail':
        return <PatientDetail />;
      case 'profile':
      case 'settings':
        return <ProfileSettings />;
      default:
        return currentRole === 'doctor' ? <DoctorDashboard /> : <PatientDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Persistent Sidebar Navigation */}
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-72">
        <Topbar setMobileOpen={setMobileOpen} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fade-in">
          {renderContent()}
        </main>

        {/* Global Footer */}
        <footer className="border-t border-slate-200 bg-white/60 py-4 px-6 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2 max-w-7xl w-full mx-auto">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800">MediCrypt</span>
            <span>&bull;</span>
            <span>End-to-End Encrypted Telemedicine Platform</span>
          </div>
          <div className="font-mono text-[11px] text-slate-400">
            FIPS 140-3 Compliant &bull; Zero-Knowledge RBAC &bull; CNS 7th Sem Project Demo
          </div>
        </footer>
      </div>

      {/* Global Toast Notifications */}
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <SecurityProvider>
      <MainLayout />
    </SecurityProvider>
  );
}
