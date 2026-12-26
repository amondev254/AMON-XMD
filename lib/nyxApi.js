// Nyx APIs client (https://apis.nyxtechs.net).
// Free shared key: nyxapis. Set NYX_API_KEY in env to use your own key.

const BASE = 'https://apis.nyxtechs.net';

export function nyxKey() {
  return (process.env.NYX_API_KEY || process.env.NYX_KEY || '').trim() || 'nyxapis';
}

export async function nyx(endpoint, params = {}, { timeout = 30000 } = {}) {
  const key = nyxKey();
  const qs = new URLSearchParams();
  qs.set('apikey', key);
  for (const [k, v] of Object.entries(params || {})) {
    if (v === undefined || v === null || v === '') continue;
    qs.set(k, String(v));
  }
  const url = `${BASE}${endpoint}${endpoint.includes('?') ? '&' : '?'}${qs.toString()}`;

  let res;
  try {
    res = await fetch(url, {
      headers: { Accept: 'application/json', 'x-api-key': key },
      signal: AbortSignal.timeout(timeout)
    });
  } catch (e) {
    throw new Error(`Nyx API network error: ${e?.message || e}`);
  }

  const text = await res.text();
  let data = null;
  try { data = JSON.parse(text); } catch {}

  if (!data || typeof data !== 'object') {
    if (res.status === 429) throw new Error('Nyx API rate limit hit. Try again in a minute.');
    const plain = String(text || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200);
    throw new Error(plain || `Nyx API HTTP ${res.status}`);
  }

  if (data.success === false || (data.error && typeof data.error === 'string')) {
    const msg = String(data.error || data.message || `Nyx API error (HTTP ${res.status})`).replace(/^❌\s*/, '');
    throw new Error(msg);
  }
  if (!res.ok) throw new Error(`Nyx API HTTP ${res.status}`);
  return data;
}

const AI_TRIES = [
  ['/api/ai/chat', (msg) => ({ message: msg }), ['message', 'response', 'text', 'reply', 'answer']],
  ['/api/ai/gemini', (msg) => ({ q: msg }), ['response', 'answer', 'text', 'message', 'reply', 'result']],
  ['/api/ai/gptai', (msg) => ({ q: msg }), ['response', 'answer', 'text', 'message', 'reply', 'result']],
  ['/api/ai/text', (msg) => ({ prompt: msg }), ['response', 'answer', 'text', 'message', 'reply', 'result']]
];

// Ask Nyx AI. Tries several endpoints until one gives a clean text reply.
export async function nyxChat(prompt, { timeout = 60000 } = {}) {
  const msg = String(prompt || '').trim();
  if (!msg) throw new Error('Empty prompt');

  let lastErr = null;
  for (const [endpoint, build, keys] of AI_TRIES) {
    try {
      const data = await nyx(endpoint, build(msg), { timeout });
      for (const k of keys) {
        const v = data?.[k];
        if (typeof v === 'string' && v.trim()) return v.trim();
      }
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error('All Nyx AI endpoints failed');
}
