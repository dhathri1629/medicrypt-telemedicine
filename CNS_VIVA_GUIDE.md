# MediCrypt: Cryptography & Network Security (CNS) Viva Defense Guide

This guide summarizes the cryptographic algorithms, network security defenses, and design decisions in **MediCrypt** for evaluators and students during the 7th-semester project demonstration.

---

## 1. Cryptographic Algorithms & Parameters

| Security Objective | Algorithm & Specification | Standard / RFC | Function in MediCrypt |
| :--- | :--- | :--- | :--- |
| **Transport Encryption** | `TLS 1.3 (RFC 8446)` with `TLS_AES_256_GCM_SHA384` | RFC 8446 | Eliminates legacy weak ciphers; prevents downgrade attacks and provides authenticated channel. |
| **Key Exchange** | `ECDHE` (Curve25519 & NIST P-384) | RFC 7748 | Provides **Perfect Forward Secrecy (PFS)**; session keys are ephemeral and discarded after consultation. |
| **Data Encryption at Rest** | `AES-256-GCM` (Authenticated Encryption) | NIST SP 800-38D | Encrypts medical records with unique 96-bit IVs and 128-bit GMAC authentication tags for integrity. |
| **Digital Signatures** | `RSA-PSS-4096 / SHA-384` & `ECDSA-P384` | PKCS #1 v2.2 | Doctors sign electronic prescriptions; provides non-repudiation and instant tamper detection. |
| **Integrity & Hashing** | `SHA-256` & `SHA-384` | FIPS PUB 180-4 | Generates payload collision-resistant digests; prevents bit-flip attacks. |
| **Accountability & Ledger** | Sequential Merkle Hash Chain | Merkle Chain | Every audit entry hashes the prior block: $H_n = \text{SHA256}(H_{n-1} \parallel \text{Event} \parallel \text{Timestamp})$. |
| **Access Control** | Zero-Knowledge RBAC with `RS256` JWTs | RFC 7519 | Segregates duties: Admins can monitor IDS telemetry but cannot decrypt patient PHI data. |

---

## 2. Attack Simulation & Defense Scenarios (Lab Demo)

### A. ARP Cache Poisoning / Spoofing
- **Attack Vector**: Attacker floods gratuitous ARP replies claiming the default gateway IP (`192.168.1.1`) is associated with attacker MAC (`00:14:22:01:23:45`).
- **Insecure Baseline**: All unencrypted HTTP traffic routes through attacker; plaintext patient diagnosis and dosage are intercepted in Wireshark.
- **MediCrypt Defense**: Snort Rule #2026001 detects abnormal ARP flood and drops rogue frames. Even if the network is tapped, TLS 1.3 ensures only high-entropy ciphertext is visible.

### B. Man-in-the-Middle (MITM) Prescription Tampering
- **Attack Vector**: Attacker intercepts prescription and modifies dosage from `10mg` to `500mg`.
- **Insecure Baseline**: Insecure web application accepts altered field because there is no cryptographic signature.
- **MediCrypt Defense**: Altering 1 bit changes the calculated SHA-256 digest (avalanche effect), causing the Doctor's RSA-PSS-4096 signature verification to fail immediately with `INTEGRITY_CHECK_FAILED`.

### C. Replay Attack
- **Attack Vector**: Attacker records a valid session ticket and resends it later to duplicate a transaction.
- **MediCrypt Defense**: TLS 1.3 anti-replay window checks timestamp nonces and rejects duplicates with `401 Unauthorized`.

---

## 3. Frequent Viva Questions & Answers

**Q1: Why use AES-GCM instead of AES-CBC?**
> *Answer*: AES-CBC is malleable and requires a separate MAC (Encrypt-then-MAC) to prevent padding oracle attacks (e.g., POODLE, Lucky13). AES-GCM is an Authenticated Encryption with Associated Data (AEAD) mode that simultaneously provides confidentiality and integrity using a Galois Hash (GHASH) authentication tag.

**Q2: What is Perfect Forward Secrecy (PFS)?**
> *Answer*: PFS ensures that even if a server's long-term private key is compromised in the future, past recorded session traffic cannot be decrypted. MediCrypt achieves PFS via Ephemeral Elliptic Curve Diffie-Hellman (`ECDHE`).

**Q3: How does the Hash-Chained Audit Log detect tampering?**
> *Answer*: Each block $n$ stores $H_n = \text{SHA256}(H_{n-1} \parallel \text{Data}_n)$. If an adversary modifies data in block #4, $\text{SHA256}(H_3 \parallel \text{Tampered Data})$ will not equal $H_4$, immediately breaking all subsequent hash pointers in the chain.

**Q4: How is Zero-Knowledge RBAC enforced for Administrators?**
> *Answer*: MediCrypt uses client-side envelope encryption. Decryption keys are wrapped using public keys of authorized physicians and patients. Administrative accounts do not possess private key access, allowing them to audit logs and manage accounts without reading protected health information.
