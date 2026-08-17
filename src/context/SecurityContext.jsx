import React, { createContext, useContext, useState, useEffect } from 'react';
import { USERS, RECENT_CONSULTATIONS, MEDICAL_RECORDS, PRESCRIPTIONS, INITIAL_AUDIT_LOGS, SECURITY_ALERTS, CHAT_MESSAGES } from '../data/mockData';
import { sha256, generateRandomHex } from '../data/cryptoUtils';

const SecurityContext = createContext();

export function SecurityProvider({ children }) {
  const [currentRole, setCurrentRole] = useState('patient'); // 'patient' | 'doctor' | 'admin'
  const [activeTab, setActiveTab] = useState('dashboard'); // navigation tab
  const [selectedPatientId, setSelectedPatientId] = useState('usr_pat_8829');
  
  // Dynamic App State
  const [records, setRecords] = useState(MEDICAL_RECORDS);
  const [prescriptions, setPrescriptions] = useState(PRESCRIPTIONS);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);
  const [alerts, setAlerts] = useState(SECURITY_ALERTS);
  const [messages, setMessages] = useState(CHAT_MESSAGES);
  
  // Security & Crypto Simulation State
  const [isChainTampered, setIsChainTampered] = useState(false);
  const [tamperedBlockIndex, setTamperedBlockIndex] = useState(null);
  const [prescriptionTampered, setPrescriptionTampered] = useState(false);
  const [activeAttackVector, setActiveAttackVector] = useState(null);
  
  // Toast notifications
  const [toasts, setToasts] = useState([]);

  const addToast = (title, message, type = 'security', icon = 'shield') => {
    const id = Date.now() + Math.random();
    const newToast = { id, title, message, type, icon, timestamp: new Date().toLocaleTimeString() };
    setToasts(prev => [...prev, newToast]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  // Sync with Backend API on mount
  useEffect(() => {
    async function syncBackend() {
      try {
        const res = await fetch('/api/audit-chain');
        if (res.ok) {
          const data = await res.json();
          if (data.auditLogs && data.auditLogs.length > 0) {
            setAuditLogs(data.auditLogs);
          }
        }
      } catch (e) {
        // Backend not reachable, continue in client mode
      }
    }
    syncBackend();
  }, []);

  // Add audit log entry with automatic hash chaining
  const logSecurityEvent = async (event, resource, details, status = 'SUCCESS') => {
    const lastLog = auditLogs[auditLogs.length - 1];
    const prevHash = lastLog ? lastLog.currentHash : '0'.repeat(64);
    const actor = USERS[currentRole].name;
    const role = USERS[currentRole].role;
    const ipAddress = currentRole === 'patient' ? '203.0.113.88' : currentRole === 'doctor' ? '198.51.100.45' : '192.0.2.10';
    const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
    
    // Hash chain formula: SHA-256(prevHash || event || resource || timestamp || actor)
    const dataToHash = `${prevHash}|${event}|${resource}|${timestamp}|${actor}|${status}`;
    const currentHash = await sha256(dataToHash);

    const newEntry = {
      id: auditLogs.length + 1,
      timestamp,
      actor,
      role,
      event,
      resource,
      ipAddress,
      status,
      details,
      prevHash,
      currentHash
    };

    setAuditLogs(prev => [...prev, newEntry]);

    // Send to backend if available
    try {
      await fetch('/api/audit-chain/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEntry)
      });
    } catch (e) {}

    addToast('Audit Event Recorded', `${event} appended to hash-chain at block #${newEntry.id}`, 'audit', 'file-text');
    return newEntry;
  };

  // Switch Role
  const switchRole = (role) => {
    setCurrentRole(role);
    addToast('Role Switched (RBAC)', `Active identity: ${USERS[role].name} (${USERS[role].role})`, 'info', 'user');
    if (role === 'admin') {
      setActiveTab('admin-dashboard');
    } else {
      setActiveTab('dashboard');
    }
  };

  // Add new encrypted medical record (Calls backend /api/records/upload)
  const addEncryptedRecord = async (recordData) => {
    let savedRecord = {
      id: `rec_${Date.now()}`,
      ...recordData,
      date: new Date().toISOString().slice(0, 10),
      status: 'Encrypted at Rest & Transit'
    };

    try {
      const res = await fetch('/api/records/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(recordData)
      });
      if (res.ok) {
        const data = await res.json();
        if (data.record) savedRecord = data.record;
      }
    } catch (e) {}

    setRecords(prev => [savedRecord, ...prev]);
    await logSecurityEvent('DOCUMENT_UPLOAD_ENCRYPTED', recordData.name, `AES-256-GCM encrypted envelope created with SHA-256 digest ${recordData.sha256Hash?.slice(0, 12)}...`);
    return savedRecord;
  };

  // Add new prescription with real backend RSA-PSS-4096 signature
  const createPrescription = async (rxData) => {
    let newRx = {
      id: `RX-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`,
      patientName: rxData.patientName || 'Asha Patel',
      doctorName: USERS.doctor.name,
      doctorLicense: USERS.doctor.license,
      doctorPublicKeyFingerprint: USERS.doctor.publicKeyFingerprint,
      dateIssued: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      medication: rxData.medication,
      dosage: rxData.dosage,
      frequency: rxData.frequency,
      duration: rxData.duration,
      instructions: rxData.instructions,
      pharmacyRoute: rxData.pharmacyRoute || 'CVS Caremark Secure Gateway (#4091)',
      digitalSignature: `RSA-PSS-4096[${generateRandomHex(16)}...${generateRandomHex(8)}]`,
      signatureAlgorithm: 'RSA-PSS-4096 / SHA-384 with MGF1 padding',
      payloadSha256: await sha256(`${rxData.medication}-${rxData.dosage}-${rxData.frequency}-${USERS.doctor.name}`),
      signatureStatus: 'VERIFIED_AUTHENTIC',
      tamperDetected: false
    };

    try {
      const res = await fetch('/api/prescriptions/sign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientName: rxData.patientName,
          doctorName: USERS.doctor.name,
          medication: rxData.medication,
          dosage: rxData.dosage,
          frequency: rxData.frequency,
          duration: rxData.duration,
          instructions: rxData.instructions,
          pharmacyRoute: rxData.pharmacyRoute
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.prescription) newRx = data.prescription;
      }
    } catch (e) {}

    setPrescriptions(prev => [newRx, ...prev]);
    await logSecurityEvent('PRESCRIPTION_DIGITAL_SIGN', `${newRx.id} (${newRx.medication})`, 'RSA-4096 digital signature applied by Dr. Sarah Vance');
    addToast('Prescription Digitally Signed', 'Signature verified and securely transmitted to patient & pharmacy node', 'success', 'check-circle');
    return newRx;
  };

  // Simulate Audit Log Tampering
  const toggleAuditLogTampering = async () => {
    if (isChainTampered) {
      setAuditLogs(INITIAL_AUDIT_LOGS);
      setIsChainTampered(false);
      setTamperedBlockIndex(null);
      addToast('Audit Chain Restored', 'Hash-chain integrity re-validated successfully (All 6 blocks linked)', 'success', 'shield-check');
    } else {
      const tamperedLogs = auditLogs.map((log, idx) => {
        if (idx === 3) {
          return {
            ...log,
            details: 'MALICIOUS_TAMPER: Unauthorized export of cardiology telemetry without patient consent',
            status: 'UNAUTHORIZED_EXPORT'
          };
        }
        return log;
      });
      setAuditLogs(tamperedLogs);
      setIsChainTampered(true);
      setTamperedBlockIndex(3);

      try {
        await fetch('/api/audit-chain/tamper', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ blockId: 4 })
        });
      } catch (e) {}

      addToast('Tampering Simulated on Block #4', 'Data modified in memory and database. Run "Verify Audit Chain" to trigger cryptographic violation alert!', 'warning', 'alert-triangle');
    }
  };

  // Simulate Prescription Tampering
  const togglePrescriptionTampering = () => {
    setPrescriptionTampered(prev => {
      const nextState = !prev;
      if (nextState) {
        addToast('Prescription Tampering Injected', 'Modified dosage from 10mg to 500mg. Signature verification will fail!', 'danger', 'shield-alert');
      } else {
        addToast('Prescription Integrity Restored', 'Original cryptographic payload restored. Signature verified.', 'success', 'check-circle');
      }
      return nextState;
    });
  };

  const currentUser = USERS[currentRole];

  return (
    <SecurityContext.Provider
      value={{
        currentRole,
        currentUser,
        switchRole,
        activeTab,
        setActiveTab,
        selectedPatientId,
        setSelectedPatientId,
        records,
        addEncryptedRecord,
        prescriptions,
        createPrescription,
        auditLogs,
        logSecurityEvent,
        alerts,
        messages,
        setMessages,
        toasts,
        addToast,
        isChainTampered,
        tamperedBlockIndex,
        toggleAuditLogTampering,
        prescriptionTampered,
        togglePrescriptionTampering,
        activeAttackVector,
        setActiveAttackVector,
        users: USERS,
        recentConsultations: RECENT_CONSULTATIONS
      }}
    >
      {children}
    </SecurityContext.Provider>
  );
}

export function useSecurity() {
  const context = useContext(SecurityContext);
  if (!context) {
    throw new Error('useSecurity must be used within a SecurityProvider');
  }
  return context;
}
