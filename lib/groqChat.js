import { nyxChat } from './nyxApi.js';

const fetch = globalThis.fetch;

const MODELS = [
  'openai/gpt-oss-120b',
  'openai/gpt-oss-20b'
];

export async function loadGroqKeys() {
  let km = {};
  try { km = await import('../keys.js'); } catch {}
  const keys = km.GROQ_API_KEYS?.length
    ? km.GROQ_API_KEYS
    : [km.GROQ_API_KEY || process.env.GROQ_KEY_1 || process.env.GROQ_API_KEY || process.env.GROQ_KEY || ''].filter(Boolean);
  return { km, keys };
}

async function nyxFallback(messages) {
  const list = Array.isArray(messages) ? messages : [];
  const userMsg = [...list].reverse().find((x) => x?.role === 'user')?.content;
  if (!userMsg) throw new Error('No prompt for Nyx fallback');
  const sys = list.find((x) => x?.role === 'system')?.content;
  const prompt = sys ? `${sys}\n\nUser: ${userMsg}` : String(userMsg);
  const reply = await nyxChat(prompt);
  return { reply, model: 'nyx-ai', data: null };
}

export async function groqChat({ messages, temperature = 0.7, max_tokens = 1024, models = MODELS } = {}) {
  const { km, keys } = await loadGroqKeys();
  if (!keys.length) return nyxFallback(messages);

  let lastErr = null;
  for (const model of models) {
    const triedKeys = new Set();
    for (let i = 0; i < keys.length; i++) {
      const k = (km.getNextGroqKey?.()) || keys[i];
      if (!k || triedKeys.has(k)) continue;
      triedKeys.add(k);
      try {
        const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${k}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ model, messages, temperature, max_tokens })
        });
        const bodyText = await r.text();
        let data = null;
        try { data = JSON.parse(bodyText); } catch {}

        if (r.status === 429 || r.status === 401 || r.status === 403) {
          km.markKeyFailed?.(k);
          lastErr = new Error(`Groq API error: ${r.status}${data?.error?.message ? ' — ' + data.error.message : ''}`);
          continue;
        }
        if (r.status === 404 || r.status === 400) {
          lastErr = new Error(`Groq API error: ${r.status}${data?.error?.message ? ' — ' + data.error.message : ''}`);
          break;
        }
        if (!r.ok) {
          lastErr = new Error(`Groq API error: ${r.status}${data?.error?.message ? ' — ' + data.error.message : ''}`);
          continue;
        }
        const reply = data?.choices?.[0]?.message?.content?.trim();
        if (!reply) {
          lastErr = new Error('Empty response from Groq');
          continue;
        }
        return { reply, model, data };
      } catch (e) {
        lastErr = e;
      }
    }
  }
  try {
    return await nyxFallback(messages);
  } catch (nyxErr) {
    throw lastErr || nyxErr || new Error('All AI providers failed');
  }
}

export default groqChat;
