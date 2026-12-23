import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import crypto from 'crypto';

function sessionHash(value) {
  return crypto.createHash('sha256').update(String(value || '')).digest('hex');
}

export function markCurrentSessionDead() {
  try {
    if (!global._amonDeadSessionHashes) global._amonDeadSessionHashes = new Set();
    const envSession = String(process.env.SESSION || '').trim();
    if (envSession) global._amonDeadSessionHashes.add(sessionHash(envSession));
    const sessionFile = path.join(process.cwd(), 'session.json');
    if (fs.existsSync(sessionFile)) {
      const raw = fs.readFileSync(sessionFile, 'utf8').trim();
      if (raw) {
        global._amonDeadSessionHashes.add(sessionHash(raw));
        try {
          const parsed = JSON.parse(raw);
          const sid = parsed.SESSION_ID || parsed.session || parsed.SESSION || '';
          if (sid) global._amonDeadSessionHashes.add(sessionHash(String(sid).trim()));
        } catch {}
      }
    }
  } catch {}
}

function parseJsonText(text) {
  try {
    const obj = JSON.parse(String(text || '').trim());
    if (obj && typeof obj === 'object') return obj;
  } catch {}
  return null;
}

function decodeBase64Any(s) {
  const norm = String(s || '').replace(/-/g, '+').replace(/_/g, '/').replace(/\s+/g, '');
  if (!norm) return Buffer.alloc(0);
  const pad = norm.length % 4 ? '='.repeat(4 - (norm.length % 4)) : '';
  try {
    return Buffer.from(norm + pad, 'base64');
  } catch {
    return Buffer.alloc(0);
  }
}

function looksLikeCreds(creds) {
  return !!creds && typeof creds === 'object' && (creds.noiseKey || creds.signedIdentityKey || creds.me || creds.pairingEphemeralKeyPair || creds.signedPreKey);
}

function extractCreds(obj) {
  if (!obj || typeof obj !== 'object') return null;
  let creds = obj;
  if (obj.creds && typeof obj.creds === 'object') creds = obj.creds;
  else if (obj.data && typeof obj.data === 'object') creds = obj.data.creds || obj.data;
  if (!looksLikeCreds(creds)) return null;
  return creds;
}

function extractPayload(obj) {
  if (!obj || typeof obj !== 'object') return null;
  if (obj.files && typeof obj.files === 'object' && !Array.isArray(obj.files)) {
    let credsObj = null;
    if (typeof obj.files['creds.json'] === 'string') {
      try {
        credsObj = parseJsonText(Buffer.from(obj.files['creds.json'], 'base64').toString('utf8'));
      } catch {}
    }
    if (!looksLikeCreds(credsObj)) credsObj = extractCreds(obj);
    if (!looksLikeCreds(credsObj)) return null;
    return { creds: credsObj, files: obj.files };
  }
  const creds = extractCreds(obj);
  if (!creds) return null;
  return { creds, files: null };
}

function isSafeFileName(name) {
  return typeof name === 'string' && name.length > 0 && name.length <= 128 && !name.includes('/') && !name.includes('\\') && !name.includes('..');
}

export function parseSessionId(raw) {
  let s = String(raw ?? '').trim();
  if (!s) return null;

  if (s.startsWith('{')) {
    const direct = parseJsonText(s);
    if (direct) return extractPayload(direct);
  }

  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    s = s.slice(1, -1).trim();
  }

  // Common format: PREFIX~base64 (like AMON-XMD~...)
  const typedParts = s.split(/[~|]/);
  if (typedParts.length > 1) {
    const tail = typedParts[typedParts.length - 1].trim();
    if (tail.length >= 16) s = tail;
  }

  // Common format: PREFIX:base64
  if (!s.startsWith('{') && s.includes(':')) {
    const tail = s.split(':').pop().trim();
    if (tail.length >= 16) s = tail;
  }

  let current = s;
  for (let round = 0; round < 3; round++) {
    if (current.startsWith('{')) {
      const obj = parseJsonText(current);
      if (obj) return extractPayload(obj);
    }

    let buf = decodeBase64Any(current);
    if (!buf || !buf.length) break;

    if (buf[0] === 0x1f && buf[1] === 0x8b) {
      try { buf = zlib.gunzipSync(buf); } catch {}
    }

    let text = buf.toString('utf8').trim();
    if (!text.startsWith('{') && text.includes('%7B')) {
      try { text = decodeURIComponent(text); } catch {}
    }

    if (text.startsWith('{')) {
      const obj = parseJsonText(text);
      if (obj) return extractPayload(obj);
    }

    try {
      const inflated = zlib.inflateSync(buf).toString('utf8').trim();
      const obj = parseJsonText(inflated);
      if (obj) return extractPayload(obj);
    } catch {}

    // Some generators encode the base64 text twice
    if (/^[A-Za-z0-9+/=_\-\s]+$/.test(text) && text.length > 20 && text !== current) {
      current = text;
      continue;
    }

    break;
  }

  return null;
}

function readSessionFile(sessionFile) {
  try {
    if (!fs.existsSync(sessionFile)) return '';
    const data = JSON.parse(fs.readFileSync(sessionFile, 'utf8'));
    const value = data?.SESSION_ID || data?.SESSION || data?.session || data?.sessionId || data?.session_id || '';
    return String(value || '').trim();
  } catch {
    return '';
  }
}

export function loadSessionFromSources(sessionDir, envSession) {
  try {
    if (!sessionDir) return { applied: false, reason: 'no-dir' };
    const rootDir = path.dirname(sessionDir);
    const markerFile = path.join(rootDir, '.session_source');
    const sessionFile = path.join(rootDir, 'session.json');

    const existing = ['auth.db', 'creds.json', 'app-state-sync-key-'].some((f) => {
      if (f === 'app-state-sync-key-') {
        try { return fs.existsSync(sessionDir) && fs.readdirSync(sessionDir).some((n) => n.startsWith(f)); } catch { return false; }
      }
      return fs.existsSync(path.join(sessionDir, f));
    });

    let raw = String(envSession || '').trim();
    let source = 'SESSION env';
    if (!raw) {
      raw = readSessionFile(sessionFile);
      source = 'session.json';
    }
    if (!raw) return { applied: false, reason: 'empty' };
    if (/^(PASTE_YOUR_SESSION_ID_HERE|YOUR_SESSION_ID|YOUR_SESSION)$/i.test(raw)) {
      return { applied: false, reason: 'placeholder' };
    }

    const hash = crypto.createHash('sha256').update(raw).digest('hex');
    if (global._amonDeadSessionHashes && global._amonDeadSessionHashes.has(hash)) {
      return { applied: false, reason: 'dead' };
    }
    let prevHash = '';
    try { prevHash = fs.readFileSync(markerFile, 'utf8').trim(); } catch {}

    if (existing) return { applied: false, reason: 'existing' };
    if (prevHash === hash) return { applied: false, reason: 'already-used' };

    const payload = parseSessionId(raw);
    if (!payload || !payload.creds) return { applied: false, reason: 'invalid' };

    fs.mkdirSync(sessionDir, { recursive: true });
    if (payload.files) {
      for (const [name, b64] of Object.entries(payload.files)) {
        if (!isSafeFileName(name) || typeof b64 !== 'string') continue;
        try {
          fs.writeFileSync(path.join(sessionDir, name), Buffer.from(b64, 'base64'));
        } catch {}
      }
    }
    const credsFile = path.join(sessionDir, 'creds.json');
    if (!payload.files || !fs.existsSync(credsFile)) {
      fs.writeFileSync(credsFile, JSON.stringify(payload.creds, null, 2));
    }
    try { fs.writeFileSync(markerFile, hash); } catch {}

    return { applied: true, source };
  } catch (e) {
    return { applied: false, reason: 'error' };
  }
}

export default loadSessionFromSources;
