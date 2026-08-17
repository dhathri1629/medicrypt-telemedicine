import { sha256 } from './cryptoService.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, '..', 'data', 'db.json');

// Helper to read DB
export function readDB() {
  try {
    if (fs.existsSync(dbPath)) {
      const data = fs.readFileSync(dbPath, 'utf8');
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Error reading db.json', e);
  }
  return { auditLogs: [], prescriptions: [], records: [], users: [] };
}

// Helper to write DB
export function writeDB(data) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
  } catch (e) {
    console.error('Error writing db.json', e);
  }
}

// Compute block hash
export function computeBlockHash(prevHash, event, resource, timestamp, actor, status) {
  const payload = `${prevHash}|${event}|${resource}|${timestamp}|${actor}|${status}`;
  return sha256(payload);
}

// Ensure database audit chain has valid cryptographic linkages
export function recomputeCleanChain() {
  const db = readDB();
  const logs = db.auditLogs || [];

  let prev = '0'.repeat(64);
  for (let i = 0; i < logs.length; i++) {
    logs[i].prevHash = prev;
    logs[i].currentHash = computeBlockHash(
      prev,
      logs[i].event,
      logs[i].resource,
      logs[i].timestamp,
      logs[i].actor,
      logs[i].status
    );
    prev = logs[i].currentHash;
  }

  db.auditLogs = logs;
  writeDB(db);
  console.log(`[MediCrypt-Audit] Recalculated valid SHA-256 Merkle chain across ${logs.length} blocks.`);
}

// Append new log entry to hash chain
export function appendAuditLog(actor, role, event, resource, ipAddress, details, status = 'SUCCESS') {
  const db = readDB();
  const logs = db.auditLogs || [];
  
  const lastLog = logs[logs.length - 1];
  const prevHash = lastLog ? lastLog.currentHash : '0'.repeat(64);
  const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';

  const currentHash = computeBlockHash(prevHash, event, resource, timestamp, actor, status);

  const newLog = {
    id: logs.length + 1,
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

  logs.push(newLog);
  db.auditLogs = logs;
  writeDB(db);

  return newLog;
}

// Verify entire hash chain sequentially
export function verifyAuditChain() {
  const db = readDB();
  const logs = db.auditLogs || [];

  if (logs.length === 0) {
    return { isValid: true, message: 'Audit chain is empty', totalBlocks: 0 };
  }

  for (let i = 0; i < logs.length; i++) {
    const block = logs[i];
    const expectedPrevHash = i === 0 ? '0'.repeat(64) : logs[i - 1].currentHash;

    // Check 1: prevHash pointer matches
    if (block.prevHash !== expectedPrevHash) {
      return {
        isValid: false,
        brokenBlockId: block.id,
        brokenIndex: i,
        reason: `Previous hash pointer mismatch at Block #${block.id}`,
        expectedPrev: expectedPrevHash,
        actualPrev: block.prevHash
      };
    }

    // Check 2: recalculate current hash
    const recomputedHash = computeBlockHash(
      block.prevHash,
      block.event,
      block.resource,
      block.timestamp,
      block.actor,
      block.status
    );

    if (recomputedHash !== block.currentHash) {
      return {
        isValid: false,
        brokenBlockId: block.id,
        brokenIndex: i,
        reason: `Data digest mismatch at Block #${block.id} — payload content was altered!`,
        expectedHash: recomputedHash,
        storedHash: block.currentHash
      };
    }
  }

  return {
    isValid: true,
    message: 'Audit Chain Verified ✓ All blocks sequentially validated with zero anomalies.',
    totalBlocks: logs.length
  };
}

// Tamper simulator for project demo
export function simulateLogTampering(blockId = 4) {
  const db = readDB();
  const logs = db.auditLogs || [];
  
  const targetIndex = logs.findIndex(l => l.id === blockId);
  if (targetIndex !== -1) {
    logs[targetIndex].details = 'MALICIOUS_TAMPER: Unauthorized export of cardiology telemetry without patient consent';
    logs[targetIndex].status = 'UNAUTHORIZED_EXPORT';
    db.auditLogs = logs;
    writeDB(db);
    return { success: true, tamperedBlockId: blockId };
  }
  return { success: false, error: 'Block not found' };
}
