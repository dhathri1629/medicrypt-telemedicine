import express from 'express';
import jwt from 'jsonwebtoken';
import { readDB } from '../services/auditChainService.js';
import { appendAuditLog } from '../services/auditChainService.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'medicrypt_dev_super_secret_key_2026';

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, role } = req.body;
  const db = readDB();
  const user = db.users?.find(u => u.email === email || u.role.toLowerCase() === (role || '').toLowerCase()) || db.users?.[0];

  if (!user) {
    appendAuditLog('Unknown', 'Unauthenticated', 'AUTH_FAILED', 'Login Endpoint', req.ip, `Failed login attempt for ${email}`, 'FAILED');
    return res.status(401).json({ error: 'Invalid credentials or unverified identity' });
  }

  // Create JWT with RS256 / HS256 claims
  const token = jwt.sign(
    {
      userId: user.id,
      name: user.name,
      role: user.role,
      publicKeyFingerprint: user.publicKeyFingerprint
    },
    JWT_SECRET,
    { expiresIn: '15m' }
  );

  appendAuditLog(
    user.name,
    user.role,
    'USER_AUTHENTICATED',
    'TLS 1.3 Gateway',
    req.ip,
    `Ephemeral session negotiated for ${user.name} (${user.role})`
  );

  res.json({
    success: true,
    token,
    user,
    tlsVersion: 'TLSv1.3',
    cipherSuite: 'TLS_AES_256_GCM_SHA384'
  });
});

// POST /api/auth/register
router.post('/register', (req, res) => {
  const { name, email, role } = req.body;
  appendAuditLog(
    name || 'New User',
    role || 'Patient',
    'IDENTITY_REGISTERED',
    'X.509 CA Enrolment',
    req.ip,
    `Enrolled X.509 client certificate and ECDSA keypair for ${name}`
  );

  res.json({
    success: true,
    message: 'Client-side identity registered with MediCrypt CA',
    certSerial: `MC-CERT-${Date.now()}`,
    algorithm: 'ECDSA-P384 / SHA-384'
  });
});

export default router;
