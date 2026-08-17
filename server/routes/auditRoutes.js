import express from 'express';
import { readDB, writeDB, verifyAuditChain, simulateLogTampering, appendAuditLog } from '../services/auditChainService.js';

const router = express.Router();

// GET /api/audit-chain
router.get('/', (req, res) => {
  const db = readDB();
  res.json({
    success: true,
    totalBlocks: (db.auditLogs || []).length,
    auditLogs: db.auditLogs || []
  });
});

// POST /api/audit-chain/verify
router.post('/verify', (req, res) => {
  const result = verifyAuditChain();
  res.json({
    success: true,
    ...result
  });
});

// POST /api/audit-chain/tamper (Simulate tampering for CNS viva)
router.post('/tamper', (req, res) => {
  const { blockId } = req.body;
  const result = simulateLogTampering(blockId || 4);
  res.json({
    success: true,
    message: 'Block #4 data altered in database. Run /verify to observe hash-chain mismatch.',
    ...result
  });
});

// POST /api/audit-chain/log
router.post('/log', (req, res) => {
  const { actor, role, event, resource, details, status } = req.body;
  const newLog = appendAuditLog(
    actor || 'System',
    role || 'Service',
    event || 'SECURITY_EVENT',
    resource || 'Core',
    req.ip,
    details || 'Event logged',
    status || 'SUCCESS'
  );

  res.status(201).json({
    success: true,
    log: newLog
  });
});

export default router;
