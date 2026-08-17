import express from 'express';
import { inspectPacketForAttacks, SNORT_RULES } from '../services/idsService.js';
import { appendAuditLog } from '../services/auditChainService.js';

const router = express.Router();

// POST /api/attack/simulate
router.post('/simulate', (req, res) => {
  const { vector } = req.body; // 'arp' | 'sniff' | 'tamper' | 'replay'
  const analysis = inspectPacketForAttacks(vector || 'arp');

  if (analysis.detected) {
    appendAuditLog(
      'Threat Actor (198.51.100.204)',
      'Unauthenticated',
      'SECURITY_ATTACK_DETECTED',
      'Port 8443 mTLS Gateway',
      req.ip,
      `Snort Rule #${analysis.ruleTriggered?.id || '2026001'} - ${analysis.attack} blocked`,
      'BLOCKED'
    );
  }

  res.json({
    success: true,
    vector,
    analysis,
    defenseEngine: 'Snort IDS v3.1 + MediCrypt TLS 1.3 Kernel Gateway',
    timestamp: new Date().toISOString()
  });
});

// GET /api/attack/rules
router.get('/rules', (req, res) => {
  res.json({
    success: true,
    rules: SNORT_RULES
  });
});

export default router;
