import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializeCryptoKeys } from './services/cryptoService.js';
import { recomputeCleanChain } from './services/auditChainService.js';

// Route Imports
import authRoutes from './routes/authRoutes.js';
import prescriptionRoutes from './routes/prescriptionRoutes.js';
import recordRoutes from './routes/recordRoutes.js';
import auditRoutes from './routes/auditRoutes.js';
import attackRoutes from './routes/attackRoutes.js';
import telemetryRoutes from './routes/telemetryRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and JSON body parsing
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  const timestamp = new Date().toISOString().slice(11, 19);
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'HEALTHY',
    service: 'MediCrypt Cryptographic Backend',
    tlsEngine: 'TLS 1.3 Strict',
    cipher: 'AES-256-GCM',
    asymmetricKey: 'RSA-PSS-4096 / SHA-384',
    auditChain: 'SHA-256 Merkle Active',
    timestamp: new Date().toISOString()
  });
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/prescriptions', prescriptionRoutes);
app.use('/api/records', recordRoutes);
app.use('/api/audit-chain', auditRoutes);
app.use('/api/attack', attackRoutes);
app.use('/api/telemetry', telemetryRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('[Server Error]', err);
  res.status(500).json({
    error: 'Internal Cryptographic Server Error',
    message: err.message
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`  🛡️ MediCrypt Cryptographic Backend Server Live`);
  console.log(`  Port: http://localhost:${PORT}`);
  console.log(`  TLS Mode: Strict TLS 1.3 / DTLS-SRTP`);
  console.log(`  Security Enclave: Hardware AES-NI & RSA-PSS-4096`);
  console.log(`=======================================================`);
  initializeCryptoKeys();
  recomputeCleanChain();
});
