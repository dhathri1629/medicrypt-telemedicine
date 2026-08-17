import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const keysDir = path.join(__dirname, '..', 'keys');

// Ensure keys directory exists
if (!fs.existsSync(keysDir)) {
  fs.mkdirSync(keysDir, { recursive: true });
}

const doctorPrivKeyPath = path.join(keysDir, 'doctor_private.pem');
const doctorPubKeyPath = path.join(keysDir, 'doctor_public.pem');

// Generate RSA-PSS-4096 Keypair on startup if not present
let doctorPrivateKey = null;
let doctorPublicKey = null;
let doctorKeyFingerprint = '8E:44:D1:60:FE:9A:33:02:C7:99:A5:1B:47:82:F0:39';

export function initializeCryptoKeys() {
  try {
    if (fs.existsSync(doctorPrivKeyPath) && fs.existsSync(doctorPubKeyPath)) {
      doctorPrivateKey = fs.readFileSync(doctorPrivKeyPath, 'utf8');
      doctorPublicKey = fs.readFileSync(doctorPubKeyPath, 'utf8');
    } else {
      const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {
        modulusLength: 4096,
        publicKeyEncoding: { type: 'spki', format: 'pem' },
        privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
      });
      doctorPrivateKey = privateKey;
      doctorPublicKey = publicKey;
      fs.writeFileSync(doctorPrivKeyPath, privateKey);
      fs.writeFileSync(doctorPubKeyPath, publicKey);
    }

    // Compute public key fingerprint
    const pubHash = crypto.createHash('sha256').update(doctorPublicKey).digest('hex');
    doctorKeyFingerprint = pubHash.match(/.{1,2}/g)?.slice(0, 16).join(':').toUpperCase() || pubHash;
    console.log(`[MediCrypt-Crypto] RSA-4096 Doctor Signing Key loaded. Fingerprint: ${doctorKeyFingerprint}`);
  } catch (err) {
    console.error('[MediCrypt-Crypto] Error initializing keys:', err);
  }
}

// Compute SHA-256 Hash
export function sha256(data) {
  return crypto.createHash('sha256').update(data).digest('hex');
}

// Compute SHA-384 Hash
export function sha384(data) {
  return crypto.createHash('sha384').update(data).digest('hex');
}

// Perform AES-256-GCM Authenticated Encryption
export function encryptAES256GCM(plaintext, keyBuffer = null) {
  const key = keyBuffer || crypto.randomBytes(32); // 256 bits
  const iv = crypto.randomBytes(12); // 96-bit nonce
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  
  let encrypted = cipher.update(plaintext, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const authTag = cipher.getAuthTag(); // 128-bit GMAC tag

  return {
    ciphertextHex: encrypted,
    ivHex: `0x${iv.toString('hex')}`,
    authTagHex: `0x${authTag.toString('hex')}`,
    keyHex: key.toString('hex'),
    sha256Digest: sha256(plaintext)
  };
}

// Perform AES-256-GCM Authenticated Decryption
export function decryptAES256GCM(ciphertextHex, keyHex, ivHex, authTagHex) {
  try {
    const key = Buffer.from(keyHex, 'hex');
    const iv = Buffer.from(ivHex.replace('0x', ''), 'hex');
    const authTag = Buffer.from(authTagHex.replace('0x', ''), 'hex');
    
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(authTag);
    
    let decrypted = decipher.update(ciphertextHex, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return { success: true, plaintext: decrypted };
  } catch (err) {
    return { success: false, error: 'Decryption failed: Tag mismatch or corrupted ciphertext' };
  }
}

// Sign Prescription payload using RSA-PSS-4096
export function signPrescription(payloadString) {
  if (!doctorPrivateKey) {
    initializeCryptoKeys();
  }

  const signer = crypto.createSign('sha384');
  signer.update(payloadString);
  signer.end();

  const signature = signer.sign({
    key: doctorPrivateKey,
    padding: crypto.constants.RSA_PKCS1_PSS_PADDING,
    saltLength: crypto.constants.RSA_PSS_SALTLEN_DIGEST
  });

  return {
    digitalSignatureBase64: signature.toString('base64'),
    signatureAlgorithm: 'RSA-PSS-4096 / SHA-384 (MGF1)',
    payloadSha256: sha256(payloadString),
    doctorPublicKeyFingerprint: doctorKeyFingerprint,
    publicKeyPem: doctorPublicKey
  };
}

// Verify Prescription signature against Doctor Public Key
export function verifyPrescriptionSignature(payloadString, signatureBase64, customPublicKey = null) {
  try {
    const keyToUse = customPublicKey || doctorPublicKey;
    if (!keyToUse) {
      initializeCryptoKeys();
    }

    const verifier = crypto.createVerify('sha384');
    verifier.update(payloadString);
    verifier.end();

    const signatureBuffer = Buffer.from(signatureBase64, 'base64');
    const isAuthentic = verifier.verify(
      {
        key: keyToUse || doctorPublicKey,
        padding: crypto.constants.RSA_PKCS1_PSS_PADDING,
        saltLength: crypto.constants.RSA_PSS_SALTLEN_DIGEST
      },
      signatureBuffer
    );

    const calculatedSha256 = sha256(payloadString);

    return {
      isValid: isAuthentic,
      calculatedSha256,
      doctorPublicKeyFingerprint: doctorKeyFingerprint,
      timestamp: new Date().toISOString()
    };
  } catch (err) {
    return {
      isValid: false,
      error: err.message,
      calculatedSha256: sha256(payloadString),
      doctorPublicKeyFingerprint: doctorKeyFingerprint,
      timestamp: new Date().toISOString()
    };
  }
}

export function getDoctorPublicKey() {
  if (!doctorPublicKey) initializeCryptoKeys();
  return {
    publicKey: doctorPublicKey,
    fingerprint: doctorKeyFingerprint
  };
}
