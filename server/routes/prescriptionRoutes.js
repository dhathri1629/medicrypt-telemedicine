import express from 'express';
import { readDB, writeDB, appendAuditLog } from '../services/auditChainService.js';
import { signPrescription, verifyPrescriptionSignature, getDoctorPublicKey } from '../services/cryptoService.js';

const router = express.Router();

// GET /api/prescriptions
router.get('/', (req, res) => {
  const db = readDB();
  res.json({ success: true, prescriptions: db.prescriptions || [] });
});

// POST /api/prescriptions/sign
router.post('/sign', (req, res) => {
  const {
    patientName,
    doctorName,
    medication,
    dosage,
    frequency,
    duration,
    instructions,
    pharmacyRoute
  } = req.body;

  if (!medication || !dosage) {
    return res.status(400).json({ error: 'Medication and Dosage are required fields' });
  }

  // Canonical payload string to sign
  const payloadString = `${patientName || 'Asha Patel'}|${medication}|${dosage}|${frequency}|${duration}|${doctorName || 'Dr. Sarah Vance, MD'}`;
  
  // Real RSA-PSS-4096 digital signature
  const cryptoOutput = signPrescription(payloadString);

  const newRx = {
    id: `RX-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`,
    patientName: patientName || 'Asha Patel',
    doctorName: doctorName || 'Dr. Sarah Vance, MD',
    doctorLicense: 'MED-CAL-883921-A',
    doctorPublicKeyFingerprint: cryptoOutput.doctorPublicKeyFingerprint,
    dateIssued: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
    medication,
    dosage,
    frequency,
    duration,
    instructions,
    pharmacyRoute: pharmacyRoute || 'CVS Caremark Secure Gateway (#4091)',
    digitalSignature: cryptoOutput.digitalSignatureBase64,
    signatureAlgorithm: cryptoOutput.signatureAlgorithm,
    payloadSha256: cryptoOutput.payloadSha256,
    signatureStatus: 'VERIFIED_AUTHENTIC',
    tamperDetected: false,
    payloadCanonical: payloadString
  };

  const db = readDB();
  db.prescriptions = [newRx, ...(db.prescriptions || [])];
  writeDB(db);

  appendAuditLog(
    newRx.doctorName,
    'Doctor',
    'PRESCRIPTION_DIGITAL_SIGN',
    `${newRx.id} (${newRx.medication})`,
    req.ip,
    `RSA-PSS-4096 digital signature created over digest ${newRx.payloadSha256.slice(0, 16)}...`
  );

  res.status(201).json({
    success: true,
    prescription: newRx,
    message: 'Prescription digitally signed and securely delivered.'
  });
});

// POST /api/prescriptions/verify
router.post('/verify', (req, res) => {
  const { prescriptionId, payloadString, digitalSignature, tamperedDosage } = req.body;
  const db = readDB();
  const rx = db.prescriptions?.find(p => p.id === prescriptionId) || db.prescriptions?.[0];

  let testPayload = payloadString || rx?.payloadCanonical;
  if (tamperedDosage && testPayload) {
    testPayload = testPayload.replace(rx.dosage, tamperedDosage);
  }

  const sigToTest = digitalSignature || rx?.digitalSignature;
  const verification = verifyPrescriptionSignature(testPayload || '', sigToTest || '');

  res.json({
    success: true,
    verificationResult: {
      isValid: verification.isValid,
      status: verification.isValid ? 'VERIFIED_AUTHENTIC' : 'INTEGRITY_CHECK_FAILED',
      message: verification.isValid
        ? 'Digital signature verified. No tampering detected.'
        : 'Prescription data may have been modified. Do not use this prescription until it has been verified.',
      payloadSha256: verification.calculatedSha256,
      doctorPublicKeyFingerprint: verification.doctorPublicKeyFingerprint,
      timestamp: verification.timestamp
    }
  });
});

// GET /api/prescriptions/public-key
router.get('/public-key', (req, res) => {
  const keyInfo = getDoctorPublicKey();
  res.json({ success: true, ...keyInfo });
});

export default router;
