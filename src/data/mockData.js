export const USERS = {
  patient: {
    id: 'usr_pat_8829',
    name: 'Asha Patel',
    role: 'Patient',
    email: 'asha.patel@healthmail.org',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    bloodGroup: 'B+',
    age: 28,
    dob: '1998-04-12',
    phone: '+1 (555) 382-9912',
    address: '442 Silicon Valley Blvd, San Jose, CA',
    allergies: ['Penicillin', 'Sulfa Drugs'],
    chronicConditions: ['Mild Asthma', 'Arrhythmia Monitoring'],
    publicKeyFingerprint: 'B4:8F:C2:91:0A:73:9E:D4:66:31:18:FC:49:EE:20:9A',
    clientCertSerial: 'MC-CERT-PAT-2026-0914',
    tlsSessionId: 'TLS13_ECDHE_RSA_AES_256_GCM_SHA384_SESS994'
  },
  doctor: {
    id: 'usr_doc_4011',
    name: 'Dr. Sarah Vance, MD',
    title: 'Chief of Interventional Cardiology',
    department: 'Cardiovascular Medicine',
    license: 'MED-CAL-883921-A',
    role: 'Doctor',
    email: 's.vance@stanfordhealth.med',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80',
    hospital: 'MediCrypt University Medical Center',
    publicKeyFingerprint: '8E:44:D1:60:FE:9A:33:02:C7:99:A5:1B:47:82:F0:39',
    signingKeyType: 'RSA-PSS-4096 / ECDSA-P384',
    clientCertSerial: 'MC-CERT-DOC-2026-4401',
    assignedPatientsCount: 24,
    consultationsTodayCount: 6
  },
  admin: {
    id: 'usr_adm_0019',
    name: 'Marcus Reed, CISSP',
    role: 'SecOps Administrator',
    title: 'Lead Information Security Officer',
    email: 'm.reed.secops@medicrypt.internal',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    clearanceLevel: 'LEVEL-4 ZERO KNOWLEDGE SECURITY AUDITOR',
    publicKeyFingerprint: '3C:99:17:F4:B8:2A:01:DF:AA:84:77:E1:92:4B:C8:10',
    rbacPolicy: 'RBAC-ZERO-KNOWLEDGE-V4 (No direct PHI decryption privileges)',
    hardwareToken: 'YubiKey 5 FIPS (FIDO2 / WebAuthn Active)'
  }
};

export const RECENT_CONSULTATIONS = [
  {
    id: 'cns-2026-901',
    doctor: 'Dr. Sarah Vance, MD',
    doctorSpecialty: 'Cardiology',
    patient: 'Asha Patel',
    date: '2026-08-16',
    time: '10:30 AM PST',
    duration: '25 mins',
    status: 'Completed',
    channel: 'End-to-End Encrypted HD Video (mTLS 1.3)',
    summary: 'Reviewed 24-hr Holter ECG monitor and lipid panel. Cardiac rhythm is stable with minor sinus arrhythmia during exertion.',
    followUp: 'Prescribed Propranolol 10mg PRN. Next review in 3 months.',
    encryptedNotesDigest: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    verified: true
  },
  {
    id: 'cns-2026-874',
    doctor: 'Dr. Robert Chen, MD',
    doctorSpecialty: 'Pulmonology',
    patient: 'Asha Patel',
    date: '2026-07-28',
    time: '02:15 PM PST',
    duration: '20 mins',
    status: 'Completed',
    channel: 'End-to-End Encrypted HD Video (mTLS 1.3)',
    summary: 'Routine asthma checkup. Spirometry FEV1 at 92% of predicted. Inhaler technique verified.',
    followUp: 'Continue Budesonide maintenance inhaler.',
    encryptedNotesDigest: '8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4',
    verified: true
  },
  {
    id: 'cns-2026-942',
    doctor: 'Dr. Sarah Vance, MD',
    doctorSpecialty: 'Cardiology',
    patient: 'Asha Patel',
    date: '2026-08-20',
    time: '11:00 AM PST',
    duration: '30 mins (Scheduled)',
    status: 'Upcoming',
    channel: 'Secure Scheduled Stream (Waiting Room Ready)',
    summary: 'Post-medication response follow-up and quarterly diagnostic review.',
    followUp: 'Pending consultation',
    encryptedNotesDigest: 'Pending Generation',
    verified: true
  }
];

export const MEDICAL_RECORDS = [
  {
    id: 'rec_88390',
    name: 'Holter_24hr_ECG_Analysis_Report.pdf',
    category: 'Diagnostic Cardiology',
    size: '3.4 MB',
    date: '2026-08-15',
    uploadedBy: 'MediCrypt Lab Services (Dr. Vance)',
    encryptionAlgorithm: 'AES-256-GCM',
    cipherIv: '0x9a4f21bc981274ab9012cd34',
    authTag: '0x7e8b91a2fc348120dca58912eb45a1c0',
    sha256Hash: '4a6f9821db7c82410a8e32904cba7719ef84120ca5b81201948ba281fc72a912',
    status: 'Encrypted at Rest & Transit',
    summaryText: 'Normal sinus rhythm with baseline rate 72 bpm. Maximum HR 128 bpm during morning treadmill test. No sustained ventricular arrhythmias or ST elevation detected.'
  },
  {
    id: 'rec_88391',
    name: 'Comprehensive_Metabolic_Lipid_Panel.pdf',
    category: 'Lab Report',
    size: '1.8 MB',
    date: '2026-08-14',
    uploadedBy: 'Quest Diagnostics Encrypted Gateway',
    encryptionAlgorithm: 'AES-256-GCM',
    cipherIv: '0x12c4819aa432fe871029ba33',
    authTag: '0x328901cba47721fd88910243bc12ef90',
    sha256Hash: '98e104ca8829bf41098a123fbc770198de341109a823901bcae5430291ba4409',
    status: 'Encrypted at Rest & Transit',
    summaryText: 'Total Cholesterol: 178 mg/dL, HDL: 58 mg/dL, LDL: 98 mg/dL, Triglycerides: 110 mg/dL. Fasting glucose: 89 mg/dL. All electrolytes within nominal clinical bounds.'
  },
  {
    id: 'rec_88392',
    name: 'Chest_HighRes_Spirometry_Scan.dicom',
    category: 'Pulmonary Imaging',
    size: '14.2 MB',
    date: '2026-07-25',
    uploadedBy: 'Dr. Robert Chen, MD',
    encryptionAlgorithm: 'AES-256-GCM',
    cipherIv: '0x88491023aae149021bc89431',
    authTag: '0x449012a9bcde8812304912ab550182fc',
    sha256Hash: 'fc12903487192ba019a84321de88904321bc8712903841293847102938471029',
    status: 'Encrypted at Rest & Transit',
    summaryText: 'High resolution digital DICOM imaging showing clear bilateral lung fields without consolidation, pleural effusion, or acute pneumothorax.'
  },
  {
    id: 'rec_88393',
    name: 'Allergy_ImmunoCap_Blood_Profile.pdf',
    category: 'Immunology',
    size: '890 KB',
    date: '2026-06-10',
    uploadedBy: 'Stanford Health Immunology Lab',
    encryptionAlgorithm: 'AES-256-GCM',
    cipherIv: '0x3344556677889900aabbccdd',
    authTag: '0xffee11223344556677889900aabbccdd',
    sha256Hash: 'bbaaccddee0011223344556677889900aabbccddeeff00112233445566778899',
    status: 'Encrypted at Rest & Transit',
    summaryText: 'Class 4 IgE antibody reactivity confirmed for Penicillin G & V. Non-reactive to cephalosporin test panel.'
  }
];

export const PRESCRIPTIONS = [
  {
    id: 'RX-2026-88902',
    patientName: 'Asha Patel',
    doctorName: 'Dr. Sarah Vance, MD',
    doctorLicense: 'MED-CAL-883921-A',
    doctorPublicKeyFingerprint: '8E:44:D1:60:FE:9A:33:02:C7:99:A5:1B:47:82:F0:39',
    dateIssued: '2026-08-16 11:15 AM PST',
    medication: 'Propranolol Hydrochloride (Hemangeol)',
    dosage: '10 mg',
    frequency: 'Once Daily in Morning',
    duration: '90 Days (with 2 Refills)',
    instructions: 'Take with food. Monitor resting heart rate. Do not abruptly discontinue.',
    pharmacyRoute: 'CVS Caremark Secure Gateway (#4091)',
    digitalSignature: 'MEQCIGv0wV8mJ...81f9xR+Z5lqH3N2s9K1p0X==[RSA-PSS-4096/SHA-384]',
    signatureAlgorithm: 'RSA-PSS-4096 / SHA-384 with MGF1 padding',
    payloadSha256: '7f9a8820c4391da4091bca772091e8432190840192a830192841029384710293',
    signatureStatus: 'VERIFIED_AUTHENTIC',
    tamperDetected: false
  },
  {
    id: 'RX-2026-81044',
    patientName: 'Asha Patel',
    doctorName: 'Dr. Robert Chen, MD',
    doctorLicense: 'MED-CAL-771902-P',
    doctorPublicKeyFingerprint: '41:99:8A:2C:11:00:DF:44:59:71:02:BA:93:CE:14:8F',
    dateIssued: '2026-07-28 02:45 PM PST',
    medication: 'Budesonide / Formoterol Inhaler (Symbicort)',
    dosage: '160 mcg / 4.5 mcg',
    frequency: '2 Puffs Twice Daily',
    duration: '30 Days (1 Inhaler, 3 Refills)',
    instructions: 'Rinse mouth with warm water after each use.',
    pharmacyRoute: 'Walgreens Secure Health Node (#1882)',
    digitalSignature: 'MEYCIQDf882...99a01xK991aBcDe48190234a==[ECDSA-P384/SHA-256]',
    signatureAlgorithm: 'ECDSA-P384 / SHA-256',
    payloadSha256: '9012384710293847102938471029384710293847102938471029384710293847',
    signatureStatus: 'VERIFIED_AUTHENTIC',
    tamperDetected: false
  }
];

export const DOCTOR_ASSIGNED_PATIENTS = [
  {
    id: 'usr_pat_8829',
    name: 'Asha Patel',
    age: 28,
    gender: 'Female',
    condition: 'Sinus Arrhythmia / Post-Viral Palpitations',
    lastConsult: '2026-08-16',
    status: 'Stable',
    recordsCount: 4,
    prescriptionsCount: 2,
    nextAppt: '2026-08-20',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    recentVitals: { bp: '118/76 mmHg', hr: '74 bpm', spo2: '99%', temp: '98.4 F' }
  },
  {
    id: 'usr_pat_4412',
    name: 'David Kowalski',
    age: 54,
    gender: 'Male',
    condition: 'Stage 2 Hypertension / Post-CABG',
    lastConsult: '2026-08-14',
    status: 'Needs Review',
    recordsCount: 7,
    prescriptionsCount: 4,
    nextAppt: '2026-08-18',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    recentVitals: { bp: '144/92 mmHg', hr: '82 bpm', spo2: '97%', temp: '98.6 F' }
  },
  {
    id: 'usr_pat_9901',
    name: 'Elena Rostova',
    age: 41,
    gender: 'Female',
    condition: 'Hypertrophic Cardiomyopathy Evaluation',
    lastConsult: '2026-08-11',
    status: 'Pending Lab',
    recordsCount: 3,
    prescriptionsCount: 1,
    nextAppt: '2026-08-25',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    recentVitals: { bp: '122/80 mmHg', hr: '68 bpm', spo2: '98%', temp: '98.2 F' }
  },
  {
    id: 'usr_pat_3308',
    name: 'Marcus Thorne',
    age: 63,
    gender: 'Male',
    condition: 'Atrial Fibrillation Management (Anticoagulated)',
    lastConsult: '2026-08-08',
    status: 'Stable',
    recordsCount: 9,
    prescriptionsCount: 3,
    nextAppt: '2026-09-02',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    recentVitals: { bp: '130/82 mmHg', hr: '76 bpm (INR 2.4)', spo2: '98%', temp: '98.5 F' }
  }
];

export const SECURITY_LAYERS = [
  {
    id: 'layer_1',
    level: 1,
    name: 'Network Security',
    shortName: 'Network',
    status: 'Active & Enforcing',
    protocols: ['Stateful Firewall', 'Snort IDS v3.1', 'mTLS Port 8443 Enforced', 'DDoS Rate Limiting'],
    description: 'Hardware firewall and Snort deep-packet inspection engine monitor all incoming and egress connections, detecting port scans, ARP spoofing, and abnormal packet floods.',
    metrics: '0 Dropped Malicious Packets (Last 1 hr) | IDS Active'
  },
  {
    id: 'layer_2',
    level: 2,
    name: 'Transport Layer Security',
    shortName: 'Transport',
    status: 'TLS 1.3 Strict',
    protocols: ['TLS 1.3 (RFC 8446)', 'TLS_AES_256_GCM_SHA384', 'Strict Transport Security (HSTS)', 'Certificate Transparency'],
    description: 'Mandatory zero-RTT fallback rejection, eliminating legacy weak ciphers (SSLv3, TLS 1.0/1.1/1.2 CBC suites) and enforcing authenticated encryption ciphersuites exclusively.',
    metrics: 'Cipher: TLS_AES_256_GCM_SHA384 | 0-RTT: Disabled (Anti-Replay)'
  },
  {
    id: 'layer_3',
    level: 3,
    name: 'Session Key Exchange',
    shortName: 'Session',
    status: 'Ephemeral Key Negotiated',
    protocols: ['ECDHE (Curve25519 / NIST P-384)', 'Perfect Forward Secrecy (PFS)', 'HKDF-SHA384 Key Derivation'],
    description: 'Every consultation and data exchange session negotiates short-lived ephemeral keypairs via Elliptic Curve Diffie-Hellman, ensuring historical sessions remain secure even if private keys are compromised.',
    metrics: 'PFS: Active | Session Re-key: Every 30 mins'
  },
  {
    id: 'layer_4',
    level: 4,
    name: 'Data Layer Cryptography',
    shortName: 'Data',
    status: 'AES-256-GCM Hardware Accelerated',
    protocols: ['AES-256-GCM Authenticated Encryption', '96-bit Nonce/IV', '128-bit Poly1305/GMAC Tag', 'RSA-4096 Key Wrapping (Envelope)'],
    description: 'Patient medical records, diagnostic scans, and clinical notes are encrypted client-side and at rest using AES-256-GCM. Decryption keys are envelope-wrapped with the patient/doctor public key.',
    metrics: 'Key Strength: 256-bit AES | Auth Tag: 128-bit GMAC'
  },
  {
    id: 'layer_5',
    level: 5,
    name: 'Integrity Verification',
    shortName: 'Integrity',
    status: 'Cryptographic Hash Digests Validated',
    protocols: ['SHA-256 / SHA-384 Digest', 'HMAC-SHA256 Token Auth', 'Constant-Time Comparison'],
    description: 'Every diagnostic document, prescription, and audit record generates a cryptographically sound SHA-256 digest upon generation to guarantee instant detection of bit-level data tampering.',
    metrics: 'Collision Resistance: 2^128 | Avalanche Effect: Verified'
  },
  {
    id: 'layer_6',
    level: 6,
    name: 'Identity & Authentication',
    shortName: 'Authentication',
    status: 'X.509 + Digital Signatures',
    protocols: ['RSA-PSS-4096 / ECDSA-P384 Signatures', 'X.509 v3 Client Certificates', 'FIDO2 / WebAuthn Hardware Tokens'],
    description: 'Doctors digitally sign all clinical orders and prescriptions using their dedicated private cryptographic keys. Signatures allow patients, pharmacies, and auditors to verify authentic origin without doubt.',
    metrics: 'CA Chain: MediCrypt Root CA $\\to$ Clinical Sub-CA $\\to$ Dr. Vance'
  },
  {
    id: 'layer_7',
    level: 7,
    name: 'Access Control (RBAC & ABAC)',
    shortName: 'Access Control',
    status: 'Zero-Knowledge RBAC Enforced',
    protocols: ['JWT with RS256 Signature', 'Role-Based Access (Patient, Doctor, Admin)', 'Attribute-Based Resource Grants', 'Claim Expiry (15m)'],
    description: 'Strict segregation of duties. Administrators possess access only to system telemetry and audit logs, with zero cryptographic capability to decrypt private patient medical content.',
    metrics: 'Policy: Zero-Knowledge PHI Protection | Token Expiry: 900s'
  },
  {
    id: 'layer_8',
    level: 8,
    name: 'Accountability & Audit Logging',
    shortName: 'Audit Chain',
    status: 'Hash-Chained Immutable Ledger',
    protocols: ['Merkle Hash Chain ($H_n = \\text{SHA256}(H_{n-1} \\parallel \\text{Data})$)', 'Append-Only Cryptographic Ledger', 'Continuous Integrity Prover'],
    description: 'Every system event, record access, signature creation, and login attempt is written into a continuous hash-chain where modifying any prior log immediately invalidates all downstream hashes.',
    metrics: 'Chain State: Valid (12 Blocks Linked) | Tamper Prover: Active'
  }
];

export const INITIAL_AUDIT_LOGS = [
  {
    id: 1,
    timestamp: '2026-08-16 10:14:02 UTC',
    actor: 'Dr. Sarah Vance, MD',
    role: 'Doctor',
    event: 'DOCUMENT_UPLOAD',
    resource: 'Holter_24hr_ECG_Analysis_Report.pdf',
    ipAddress: '198.51.100.45',
    status: 'SUCCESS',
    details: 'Uploaded AES-256-GCM encrypted cardiology telemetry',
    prevHash: '0000000000000000000000000000000000000000000000000000000000000000',
    currentHash: 'e14b8820f9a12c4488319a01cba9012384710293847102938471029384710293'
  },
  {
    id: 2,
    timestamp: '2026-08-16 10:30:15 UTC',
    actor: 'Asha Patel',
    role: 'Patient',
    event: 'CONSULTATION_START',
    resource: 'Session #cns-2026-901',
    ipAddress: '203.0.113.88',
    status: 'SUCCESS',
    details: 'Initiated TLS 1.3 mTLS video stream with Dr. Vance',
    prevHash: 'e14b8820f9a12c4488319a01cba9012384710293847102938471029384710293',
    currentHash: '992a01bcde884710293847102938471029384710293847102938471029384710'
  },
  {
    id: 3,
    timestamp: '2026-08-16 11:15:30 UTC',
    actor: 'Dr. Sarah Vance, MD',
    role: 'Doctor',
    event: 'PRESCRIPTION_DIGITAL_SIGN',
    resource: 'RX-2026-88902 (Propranolol 10mg)',
    ipAddress: '198.51.100.45',
    status: 'SUCCESS',
    details: 'RSA-PSS-4096 digital signature affixed & delivered to patient node',
    prevHash: '992a01bcde884710293847102938471029384710293847102938471029384710',
    currentHash: '4f99120ac4710293847102938471029384710293847102938471029384710293'
  },
  {
    id: 4,
    timestamp: '2026-08-16 11:22:40 UTC',
    actor: 'Asha Patel',
    role: 'Patient',
    event: 'RECORD_DECRYPT_VIEW',
    resource: 'Holter_24hr_ECG_Analysis_Report.pdf',
    ipAddress: '203.0.113.88',
    status: 'SUCCESS',
    details: 'Client-side ephemeral key decrypted medical report in browser memory',
    prevHash: '4f99120ac4710293847102938471029384710293847102938471029384710293',
    currentHash: '8b330192a4710293847102938471029384710293847102938471029384710293'
  },
  {
    id: 5,
    timestamp: '2026-08-16 11:45:00 UTC',
    actor: 'Marcus Reed, CISSP',
    role: 'Admin',
    event: 'POLICY_VERIFICATION',
    resource: 'RBAC Security Matrix',
    ipAddress: '192.0.2.10',
    status: 'SUCCESS',
    details: 'Executed cryptographic policy audit: Zero-Knowledge boundary intact',
    prevHash: '8b330192a4710293847102938471029384710293847102938471029384710293',
    currentHash: '3c881290a4710293847102938471029384710293847102938471029384710293'
  },
  {
    id: 6,
    timestamp: '2026-08-16 12:02:18 UTC',
    actor: 'Unknown Node (198.51.100.204)',
    role: 'Unauthenticated',
    event: 'SECURITY_ALERT_GENERATED',
    resource: 'Port 8443 mTLS Gateway',
    ipAddress: '198.51.100.204',
    status: 'BLOCKED',
    details: 'Snort Rule #3019: ARP Spoofing / MITM probe detected & isolated',
    prevHash: '3c881290a4710293847102938471029384710293847102938471029384710293',
    currentHash: '7a1190bc4710293847102938471029384710293847102938471029384710293'
  }
];

export const SECURITY_ALERTS = [
  {
    id: 'ALT-9901',
    severity: 'Critical',
    title: 'ARP Cache Poisoning Probe Detected',
    timestamp: '12 mins ago',
    sourceIp: '198.51.100.204',
    target: 'Gateway Router (198.51.100.1)',
    rule: 'SNORT-RULE-2026-ARP-SPOOF',
    status: 'Blocked & Quarantined',
    description: 'Gratuitous ARP reply flood attempted to associate gateway IP with unauthorized MAC address 00:14:22:01:23:45. Firewall dropped 420 frames and blacklisted IP.'
  },
  {
    id: 'ALT-9902',
    severity: 'High',
    title: 'Replay Attack Attempt Blocked',
    timestamp: '45 mins ago',
    sourceIp: '203.0.113.140',
    target: 'Prescription Verification API',
    rule: 'RFC-8446-ANTI-REPLAY-FAIL',
    status: 'Rejected',
    description: 'Captured TLS session ticket was re-submitted with duplicate nonce `0x918a...29a`. MediCrypt replay detection window rejected token with 401 Unauthorized.'
  },
  {
    id: 'ALT-9903',
    severity: 'Medium',
    title: 'Digital Signature Tampering Attempt',
    timestamp: '2 hours ago',
    sourceIp: '192.0.2.144',
    target: 'Prescription RX-2026-88902',
    rule: 'CRYPTO-INTEGRITY-MISMATCH',
    status: 'Logged & Quarantined',
    description: 'Modified dosage field caused SHA-256 payload digest mismatch against doctor RSA public key. Pharmacist portal alerted and dispensed medication blocked.'
  },
  {
    id: 'ALT-9904',
    severity: 'Low',
    title: 'Failed WebAuthn Biometric Prompt',
    timestamp: '3 hours ago',
    sourceIp: '198.51.100.45',
    target: 'Doctor Login Portal',
    rule: 'AUTH-FIDO2-TIMEOUT',
    status: 'Resolved',
    description: 'User failed FIDO2 security key challenge after 60s timeout. Secondary TOTP verification succeeded.'
  }
];

export const ATTACK_LAB_PACKETS = {
  insecure: [
    {
      no: 1,
      time: '0.000000',
      source: '192.168.1.105 (Patient Asha)',
      dest: '93.184.216.34 (Insecure Server)',
      protocol: 'HTTP',
      length: 842,
      info: 'POST /api/v1/patient/records/upload HTTP/1.1 (application/json)',
      hexDump: `0000  00 0c 29 1b e4 20 00 50 56 c0 00 08 08 00 45 00  ..) . PV......E.
0010  03 4a 41 82 40 00 40 06 b8 12 c0 a8 01 69 5d b8  .JA.@.@......i].
0020  d8 22 d0 12 00 50 a1 90 23 b1 10 24 81 29 50 18  ."...P..#..$).P.
0030  01 f5 b4 10 00 00 50 4f 53 54 20 2f 61 70 69 2f  ......POST /api/
0040  70 61 74 69 65 6e 74 20 48 54 54 50 2f 31 2e 31  patient HTTP/1.1
0050  0d 0a 48 6f 73 74 3a 20 74 65 6c 65 6d 65 64 2e  ..Host: telemed.
0060  69 6e 73 65 63 75 72 65 2e 63 6f 6d 0d 0a 0d 0a  insecure.com....
0070  7b 22 70 61 74 69 65 6e 74 22 3a 22 41 73 68 61  {"patient":"Asha
0080  20 50 61 74 65 6c 22 2c 22 64 69 61 67 6e 6f 73   Patel","diagnos
0090  69 73 22 3a 22 53 69 6e 75 73 20 41 72 72 68 79  is":"Sinus Arrhy
00a0  74 68 6d 69 61 22 2c 22 64 6f 73 61 67 65 22 3a  thmia","dosage":
00b0  22 31 30 6d 67 22 7d                               "10mg"}`
    },
    {
      no: 2,
      time: '0.002140',
      source: '192.168.1.199 (Attacker MITM)',
      dest: '192.168.1.105 (Patient Asha)',
      protocol: 'ARP',
      length: 42,
      info: 'ARP Reply: 192.168.1.1 is at 00:14:22:01:23:45 (POISONED SPOOF)',
      hexDump: `0000  ff ff ff ff ff ff 00 14 22 01 23 45 08 06 00 01  ........".#E....
0010  08 00 06 04 00 02 00 14 22 01 23 45 c0 a8 01 01  ........".#E....
0020  00 0c 29 1b e4 20 c0 a8 01 69                    ..).. ...i`
    }
  ],
  secure: [
    {
      no: 1,
      time: '0.000000',
      source: '192.168.1.105 (Patient Asha)',
      dest: '198.51.100.45 (MediCrypt TLS 1.3 Node)',
      protocol: 'TLSv1.3',
      length: 914,
      info: 'Application Data (AES-256-GCM Encrypted Payload | SHA-384 Tag)',
      hexDump: `0000  00 0c 29 1b e4 20 00 50 56 c0 00 08 08 00 45 00  ..) . PV......E.
0010  03 92 88 12 40 00 40 06 71 02 c0 a8 01 69 c6 33  ....@.@.q....i.3
0020  64 2d 1f 90 21 00 84 92 10 39 91 82 74 10 50 18  d-..!....9..t.P.
0030  02 00 99 41 00 00 17 03 03 03 40 7f 8a 91 2b 4c  ...A....@...+.L
0040  99 81 f2 0c 4e a1 33 09 bd 12 90 e4 71 29 8c b1  ....N.3.....q)..
0050  84 a2 ff 90 12 d3 48 91 aa 23 49 01 28 90 bc e4  ......H..#I.(...
0060  31 90 aa 81 29 c4 71 00 99 21 44 82 10 a9 cc 44  1...).q..!D....D
0070  48 10 29 38 47 10 29 38 47 10 29 38 47 10 29 38  H.)8G.)8G.)8G.)8
0080  [HIGH ENTROPY CIPHERTEXT — ZERO PLAINTEXT RECOVERABLE]`
    },
    {
      no: 2,
      time: '0.001920',
      source: 'MediCrypt IDS Engine',
      dest: 'SecOps Console',
      protocol: 'SNORT_ALERT',
      length: 128,
      info: '[**] [1:2026001:1] ATTACK_PREVENTED: Gratuitous ARP Spoof Dropped by Kernel [**]',
      hexDump: `0000  SNORT ALERT: [Classification: Attempted Information Leak]
0010  Priority: 1 (CRITICAL) | Signature: 2026-MEDICRYPT-EAVESDROP
0020  Action: Frame Drop & Threat Node Blacklisted for 86400s`
    }
  ]
};

export const CHAT_MESSAGES = [
  {
    id: 1,
    sender: 'Dr. Sarah Vance, MD',
    senderRole: 'Doctor',
    timestamp: '10:30 AM',
    text: 'Good morning Asha. I have reviewed your Holter monitor telemetry. The ECG rhythm is largely stable, but I noticed slight palpitations corresponding with elevated caffeine intake.',
    encrypted: true,
    cipherType: 'ECDHE-Session-Key-994 (AES-256-GCM)',
    hash: '3a8820c...91b'
  },
  {
    id: 2,
    sender: 'Asha Patel',
    senderRole: 'Patient',
    timestamp: '10:32 AM',
    text: 'Thank you Dr. Vance! Yes, I had coffee before my morning workout on Tuesday. Should I reduce caffeine intake?',
    encrypted: true,
    cipherType: 'ECDHE-Session-Key-994 (AES-256-GCM)',
    hash: '7b9910a...42c'
  },
  {
    id: 3,
    sender: 'Dr. Sarah Vance, MD',
    senderRole: 'Doctor',
    timestamp: '10:34 AM',
    text: 'Yes, please keep coffee to 1 cup maximum and take the 10mg Propranolol as prescribed if resting HR exceeds 95 bpm. I have just digitally signed and transmitted the electronic prescription to your pharmacy.',
    encrypted: true,
    cipherType: 'ECDHE-Session-Key-994 (AES-256-GCM)',
    hash: '0e44192...88f'
  },
  {
    id: 4,
    sender: 'Asha Patel',
    senderRole: 'Patient',
    timestamp: '10:35 AM',
    text: 'Received! The signature verification on my portal shows green and authentic. I will follow up in 3 months. Thank you!',
    encrypted: true,
    cipherType: 'ECDHE-Session-Key-994 (AES-256-GCM)',
    hash: '1a33490...dd9'
  }
];
