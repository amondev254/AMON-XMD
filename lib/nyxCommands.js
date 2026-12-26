// Builds simple WhatsApp commands from Nyx API endpoint definitions.
import { nyx } from './nyxApi.js';
import { sendInteractive } from './sendInteractive.js';

const FOOTER = '> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃';
const box = (title, body) => `╭❖✦〔 ${title} 〕✦❖\n${body}\n╰✦❖━━━━━━━━━━━━━━━\n${FOOTER}`;

const SKIP_KEYS = new Set(['success', 'ok', 'creator', 'powered_by', 'cached', 'cache', 'statusCode']);
const MAX_OUT = 3200;

function clean(v) {
  return String(v ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/\r/g, '')
    .trim();
}

function shortVal(v, depth = 0) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'boolean') return v ? 'Yes' : 'No';
  if (typeof v === 'number') return String(v);
  if (typeof v === 'string') {
    const s = clean(v);
    return s.length > 600 ? s.slice(0, 600) + '…' : s;
  }
  if (Array.isArray(v)) {
    return v.slice(0, 6).map((x) => (x && typeof x === 'object' ? shortVal(x, depth + 1) : shortVal(x, depth + 1))).filter(Boolean).join(' | ');
  }
  if (depth >= 2) return '';
  return Object.entries(v)
    .filter(([k]) => !SKIP_KEYS.has(k))
    .map(([k, x]) => {
      const s = shortVal(x, depth + 1);
      return s ? `${k}: ${s}` : '';
    })
    .filter(Boolean)
    .join(' | ');
}

export function formatNyx(data) {
  if (data === null || data === undefined) return '';
  if (typeof data !== 'object') return clean(data);
  const lines = [];
  const entries = Object.entries(data).filter(([k]) => !SKIP_KEYS.has(k));

  for (const [k, v] of entries) {
    if (v === null || v === undefined || v === '') continue;
    if (Array.isArray(v)) {
      const items = [];
      for (const item of v.slice(0, 8)) {
        if (item === null || item === undefined) continue;
        if (typeof item !== 'object') {
          const s = shortVal(item);
          if (s) items.push(`• ${s}`);
        } else {
          const s = shortVal(item);
          if (s) items.push(`• ${s}`);
        }
      }
      if (items.length) lines.push(`▸ ${k}:\n${items.join('\n')}`);
    } else if (typeof v === 'object') {
      const s = shortVal(v);
      if (s) lines.push(`▸ ${k}: ${s}`);
    } else {
      const s = shortVal(v);
      if (s) lines.push(`▸ ${k}: ${s}`);
    }
  }

  let out = lines.join('\n').trim();
  if (out.length > MAX_OUT) out = out.slice(0, MAX_OUT) + '…';
  return out;
}

function parseArgs(params, text) {
  const tokens = String(text || '').trim().split(/\s+/).filter(Boolean);
  const values = {};
  const positional = [];
  for (const t of tokens) {
    const m = t.match(/^([a-zA-Z0-9_-]+)=(.*)$/);
    if (m && params.some((p) => p.n === m[1])) values[m[1]] = m[2];
    else positional.push(t);
  }
  const req = params.filter((p) => p.req);
  if (req.length <= 1 && positional.length) {
    const target = req[0] || params[0];
    if (target && values[target.n] === undefined) values[target.n] = positional.join(' ');
    return values;
  }
  let pi = 0;
  for (const p of params) {
    if (values[p.n] !== undefined) continue;
    if (pi < positional.length) values[p.n] = positional[pi++];
  }
  return values;
}

function pickImage(data) {
  const cands = [];
  const scan = (obj, depth = 0) => {
    if (!obj || typeof obj !== 'object' || depth > 2) return;
    for (const [k, v] of Object.entries(obj)) {
      if (typeof v === 'string' && /^https?:\/\//i.test(v)) {
        if (/\.(png|jpe?g|webp|gif|bmp)(\?|#|$)/i.test(v) || /image|img|photo|picture|thumbnail/i.test(k)) cands.push(v);
      } else if (v && typeof v === 'object') {
        scan(v, depth + 1);
      }
    }
  };
  scan(data);
  return cands[0] || null;
}

export function nyxCommand({ name, aliases = [], description, endpoint, title, params = [], image = false, timeout = 30000 }) {
  const display = String(title || name).toUpperCase();
  return {
    name,
    aliases,
    description,
    run: async (context) => {
      const { client, m, text, prefix } = context;
      const pfx = prefix || '.';
      await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

      const values = parseArgs(params, text);
      const missing = params.filter((p) => p.req && !values[p.n]);
      if (missing.length) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        const usage = [
          `${pfx}${name}`,
          ...params.map((p) => (p.req ? `<${p.n}>` : `[${p.n}=...]`))
        ].join(' ');
        const hints = params.map((p) => `▸ ${p.n}${p.req ? ' (needed)' : ' (optional)'}${p.ph ? `: e.g. ${p.ph}` : ''}`).join('\n');
        return sendInteractive(client, m, box(display, `▸ Usage: ${usage}\n${hints}\n▸ ${description || ''}`));
      }

      try {
        const data = await nyx(endpoint, values, { timeout });
        if (image) {
          const img = pickImage(data);
          if (img) {
            await client.sendMessage(m.chat, { image: { url: img }, caption: box(display, '') }).catch(() => {});
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            return;
          }
        }
        const body = formatNyx(data) || 'Done.';
        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
        return sendInteractive(client, m, box(display, body));
      } catch (e) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        return sendInteractive(client, m, box(display, `▸ Failed: ${e?.message || e}`));
      }
    }
  };
}
