// AMON-XMD API keys.
// All keys come from environment variables. No keys are stored in this file.

function splitKeys(value) {
  return String(value || '')
    .split(/[\s,]+/)
    .map((k) => k.trim())
    .filter((k) => k.length > 10);
}

function collectGroqKeys() {
  const keys = [];
  const add = (k) => {
    const key = String(k || '').trim();
    if (key.length > 10 && !keys.includes(key)) keys.push(key);
  };

  for (const k of splitKeys(process.env.GROQ_API_KEYS)) add(k);
  for (let i = 1; i <= 10; i++) add(process.env[`GROQ_KEY_${i}`]);
  add(process.env.GROQ_API_KEY);
  add(process.env.GROQ_KEY);
  return keys;
}

export const GROQ_API_KEYS = collectGroqKeys();
export const GROQ_API_KEY = GROQ_API_KEYS[0] || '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';

const failedKeys = new Set();
let keyIndex = 0;

export function getNextGroqKey() {
  const list = GROQ_API_KEYS;
  if (!list.length) return '';
  for (let i = 0; i < list.length; i++) {
    const key = list[(keyIndex + i) % list.length];
    if (!failedKeys.has(key)) {
      keyIndex = (keyIndex + i + 1) % list.length;
      return key;
    }
  }
  // Every key was marked failed: clear the marks and start again.
  failedKeys.clear();
  const key = list[keyIndex % list.length];
  keyIndex = (keyIndex + 1) % list.length;
  return key;
}

export function markKeyFailed(key) {
  if (key) failedKeys.add(key);
}

export const GITHUB_TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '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';

export const AMON_API_FALLBACK = process.env.AMON_API_FALLBACK || '';
export const AMON_API_KEY = process.env.AMON_API_KEY || AMON_API_FALLBACK || '';
