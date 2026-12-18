import { sendInteractive } from '../../lib/sendInteractive.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;

const TABLES = {
    length: { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344 },
    weight: { mg: 0.000001, g: 0.001, kg: 1, t: 1000, oz: 0.0283495, lb: 0.453592, st: 6.35029 },
    volume: { ml: 0.001, l: 1, gal: 3.78541, qt: 0.946353, pt: 0.473176, cup: 0.236588, tbsp: 0.0147868, tsp: 0.00492892 },
    speed: { mps: 1, kmh: 0.277778, mph: 0.44704, knots: 0.514444 },
    data: { b: 1, kb: 1e3, mb: 1e6, gb: 1e9, tb: 1e12, bit: 0.125, kbit: 125, mbit: 125000, gbit: 125000000 }
};
const TEMP = { c: 'c', celsius: 'c', f: 'f', fahrenheit: 'f', k: 'k', kelvin: 'k' };

function toCelsius(v, u) {
    if (u === 'c') return v;
    if (u === 'f') return (v - 32) * 5 / 9;
    return v - 273.15;
}
function fromCelsius(v, u) {
    if (u === 'c') return v;
    if (u === 'f') return v * 9 / 5 + 32;
    return v + 273.15;
}
function fmtNum(n) {
    if (!Number.isFinite(n)) return String(n);
    if (Math.abs(n) !== 0 && (Math.abs(n) >= 1e12 || Math.abs(n) < 1e-6)) return n.toExponential(4);
    return String(Number(n.toPrecision(8)));
}

export default {
    name: 'convert',
    aliases: ['unit', 'units', 'unitconvert'],
    description: 'Convert units (length, weight, temperature, volume, speed, data)',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const raw = String(text || '').trim().toLowerCase().replace(/°/g, '').replace(/\s+to\s+/g, ' ');
        const parts = raw.split(/\s+/).filter(Boolean);
        let value, from, to;

        if (parts.length >= 3) {
            value = parseFloat(parts[0]);
            from = parts[1];
            to = parts[2];
        } else if (parts.length === 2) {
            const glued = parts[0].match(/^(-?\d+(?:\.\d+)?)\s*([a-z]+)$/);
            if (glued) {
                value = parseFloat(glued[1]);
                from = glued[2];
                to = parts[1];
            } else {
                value = 1;
                from = parts[0];
                to = parts[1];
            }
        }

        const usage = `Convert a value.\n▸ Example: ${prefix}convert 10 kg lb\n▸ Example: ${prefix}convert 100 f c\n▸ Example: ${prefix}convert 5km mi\n▸\n▸ Length: ${Object.keys(TABLES.length).join(', ')}\n▸ Weight: ${Object.keys(TABLES.weight).join(', ')}\n▸ Temp: c, f, k\n▸ Volume: ${Object.keys(TABLES.volume).join(', ')}\n▸ Speed: ${Object.keys(TABLES.speed).join(', ')}\n▸ Data: ${Object.keys(TABLES.data).join(', ')}`;

        if (!from || !to || Number.isNaN(value)) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ᴄᴏɴᴠᴇʀᴛ', usage));
        }

        let result = null;
        let fromLabel = from;
        let toLabel = to;

        if (TEMP[from] && TEMP[to]) {
            result = fromCelsius(toCelsius(value, TEMP[from]), TEMP[to]);
            fromLabel = TEMP[from] === 'c' ? '°C' : TEMP[from] === 'f' ? '°F' : 'K';
            toLabel = TEMP[to] === 'c' ? '°C' : TEMP[to] === 'f' ? '°F' : 'K';
        } else {
            for (const table of Object.values(TABLES)) {
                if (from in table && to in table) {
                    result = value * table[from] / table[to];
                    break;
                }
            }
        }

        if (result === null) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ᴄᴏɴᴠᴇʀᴛ', `Cannot convert ${from} to ${to}.\n▸\n▸ ${usage}`));
        }

        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
        sendInteractive(client, m, fmt('ᴄᴏɴᴠᴇʀᴛ', `${fmtNum(value)} ${fromLabel} = ${fmtNum(result)} ${toLabel}`));
    }
};
