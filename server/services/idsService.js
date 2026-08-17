export const SNORT_RULES = [
  {
    id: 2026001,
    name: 'SNORT-RULE-2026-ARP-SPOOF',
    description: 'Detect gratuitous ARP reply flood with mismatched IP-to-MAC mapping',
    action: 'DROP_FRAME_AND_BLACKLIST',
    severity: 'CRITICAL'
  },
  {
    id: 2026002,
    name: 'RFC-8446-ANTI-REPLAY-FAIL',
    description: 'Detect duplicated TLS 1.3 session ticket nonce or replayed handshake',
    action: 'RETURN_401_UNAUTHORIZED',
    severity: 'HIGH'
  },
  {
    id: 2026003,
    name: 'CRYPTO-INTEGRITY-MISMATCH',
    description: 'Detect SHA-256 digest or RSA-4096 signature failure on clinical payload',
    action: 'QUARANTINE_RECORD',
    severity: 'MEDIUM'
  }
];

export function inspectPacketForAttacks(vectorType) {
  switch (vectorType) {
    case 'arp':
      return {
        attack: 'ARP Cache Poisoning',
        detected: true,
        ruleTriggered: SNORT_RULES[0],
        frameAction: 'DROPPED',
        sourceMac: '00:14:22:01:23:45',
        sourceIp: '198.51.100.204',
        mitigation: 'Kernel dropped 420 spoofed frames. Gateway IP 198.51.100.1 integrity maintained via certificate pinning.'
      };
    case 'replay':
      return {
        attack: 'Session Ticket Replay',
        detected: true,
        ruleTriggered: SNORT_RULES[1],
        frameAction: 'REJECTED_401',
        mitigation: 'Anti-replay window identified duplicate nonce 0x918a...29a. Replay attempt neutralized.'
      };
    case 'tamper':
      return {
        attack: 'MITM Prescription Alteration',
        detected: true,
        ruleTriggered: SNORT_RULES[2],
        frameAction: 'QUARANTINED',
        mitigation: 'Bit-level tampering invalidated SHA-256 payload digest. Doctor RSA-PSS-4096 signature failed check.'
      };
    default:
      return {
        attack: 'Passive Sniffing Probe',
        detected: false,
        mitigation: 'TLS 1.3 authenticated encryption ensured sniffer captured high-entropy ciphertext only.'
      };
  }
}
