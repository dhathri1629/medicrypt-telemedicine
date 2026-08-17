# 🛡️ MediCrypt: End-to-End Encrypted Telemedicine Platform

[![Security: TLS 1.3](https://img.shields.io/badge/Security-TLS%201.3%20(RFC%208446)-emerald)](https://github.com/)
[![Cipher: AES-256-GCM](https://img.shields.io/badge/Cipher-AES--256--GCM-sky)](https://github.com/)
[![Signatures: RSA-PSS-4096](https://img.shields.io/badge/Digital%20Signatures-RSA--PSS--4096-teal)](https://github.com/)
[![Audit: SHA-256 Merkle Chain](https://img.shields.io/badge/Audit%20Ledger-SHA--256%20Merkle%20Chain-purple)](https://github.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**MediCrypt** is a security-focused, end-to-end encrypted telemedicine data-exchange platform for patients, doctors, and administrators. Designed as a production-grade healthcare cybersecurity architecture and a 7th-semester **Cryptography & Network Security (CNS)** project demonstration.

---

## 🌟 Key Cryptographic & Security Features

```
                                ┌────────────────────────────────────────────────────────┐
                                │                 MediCrypt Web Platform                 │
                                └────────────────────────────────────────────────────────┘
                                                            │
         ┌─────────────────────────┬────────────────────────┼────────────────────────┬─────────────────────────┐
         ▼                         ▼                        ▼                        ▼                         ▼
  ┌──────────────┐          ┌──────────────┐         ┌──────────────┐         ┌──────────────┐          ┌──────────────┐
  │ Patient View │          │ Doctor View  │         │ Attack Lab   │         │ Audit Ledger │          │ SecOps Admin │
  │ (Asha Patel) │          │  (Dr. Vance) │         │  (CNS Demo)  │         │ (Hash Chain) │          │ (Zero-Knowl) │
  └──────────────┘          └──────────────┘         └──────────────┘         └──────────────┘          └──────────────┘
```

1. **8-Layer Defense-in-Depth Architecture**:
   - **Network**: Stateful Firewall, Snort IDS v3.1, mTLS Port 8443 Enforced.
   - **Transport**: TLS 1.3 (RFC 8446), `TLS_AES_256_GCM_SHA384`, HSTS Strict.
   - **Session**: ECDHE (Curve25519 / NIST P-384) with Perfect Forward Secrecy (PFS).
   - **Data**: AES-256-GCM Authenticated Encryption with 96-bit IVs and 128-bit GMAC tags.
   - **Integrity**: SHA-256 / SHA-384 collision-resistant message digests.
   - **Authentication**: Asymmetric RSA-PSS-4096 / ECDSA-P384 digital signatures & X.509 client certs.
   - **Access Control**: Zero-Knowledge Role-Based Access Control (RBAC) preventing admins from decrypting patient PHI.
   - **Accountability**: Immutable Merkle Hash-Chained Audit Ledger ($H_n = \text{SHA256}(H_{n-1} \parallel \text{Event})$).

2. **Attack Simulation & Wireshark Defense Lab**:
   - Side-by-side comparison of **Insecure HTTP** (packet sniffing, plaintext patient data leakage) vs **MediCrypt TLS 1.3 + Snort IDS Defense**.
   - Interactive attack triggers for ARP cache poisoning, replay attacks, and MITM tampering.

3. **Public Prescription Verification & Tamper Simulator**:
   - Real-time signature verification against the physician's public key certificate.
   - Live 1-bit payload tamper simulator to demonstrate instant cryptographic integrity failure (`INTEGRITY_CHECK_FAILED`).

4. **5-Stage Document Upload Pipeline**:
   - Animated visual pipeline: $\text{File Selection} \to \text{AES-256-GCM} \to \text{SHA-256 Hash} \to \text{TLS 1.3 Stream} \to \text{Encrypted Storage}$.

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [npm](https://npmjs.com/)

### 1. Install Dependencies
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### 2. Start the Application
You can run the full-stack system using the one-click batch script or separately:

#### Option A: One-Click Startup (Windows)
Double-click **`start.bat`** or run:
```bash
.\start.bat
```

#### Option B: Manual Startup
**Terminal 1 (Backend Server):**
```bash
cd server
npm start
# Server live on http://localhost:5000
```

**Terminal 2 (Frontend UI):**
```bash
npm run dev
# Frontend live on http://localhost:3000
```

---

## 📁 Repository Structure

```text
medicrypt/
├── src/                         # React Frontend SPA
│   ├── components/              # Reusable UI components (Sidebar, Topbar, SecurityBadge, Modal, Toast)
│   ├── pages/                   # 16 Core UI Pages (PatientDashboard, DoctorDashboard, AttackLab, etc.)
│   ├── context/                 # Global SecurityContext & REST API client
│   └── data/                    # Clinical telemetry & crypto utilities
│
├── server/                      # Node.js Express Cryptographic Backend
│   ├── services/                # Real RSA-4096, AES-256-GCM, SHA-256 Merkle Chain engines
│   ├── routes/                  # REST API routes (Prescriptions, Records, Audits, Attacks, Telemetry)
│   ├── keys/                    # Generated 4096-bit RSA PEM private/public keys
│   ├── data/                    # Persistent database store (db.json)
│   └── server.js                # Express app entry point on port 5000
│
├── start.bat                    # One-click Windows startup script
├── CNS_VIVA_GUIDE.md            # Comprehensive Viva Defense Guide & Examiner Q&A
└── README.md                    # Project documentation
```

---

## 📚 Viva Defense Reference

For technical formulas, algorithm comparisons, and examiner Q&A, refer to [`CNS_VIVA_GUIDE.md`](./CNS_VIVA_GUIDE.md).

---

## 📄 License
This project is licensed under the MIT License.
