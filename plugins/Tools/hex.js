import { sendInteractive } from '../../lib/sendInteractive.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏ𝐧 𝐃ᴇᴠ ・ 𝐀ᴍᴏ𝐧 𝐗ᴍᴅ`.replace('𝐀ᴍᴏɴ 𝐗ᴍᴅ', 'AMON-XMD');

function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === r) h = ((g - b) / d + (g < b ? 6 : 0));
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h *= 60;
    }
    return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
}

function toHex(n) {
    return Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
}

export default {
    name: 'hex',
    aliases: ['color', 'colorconvert', 'rgb', 'colorcode', 'hexcolor'],
    description: 'Convert colour codes between HEX and RGB',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const raw = String(text || '').trim();
        let r, g, b;

        if (/^#?[0-9a-f]{3}$/i.test(raw)) {
            const h = raw.replace('#', '');
            r = parseInt(h[0] + h[0], 16);
            g = parseInt(h[1] + h[1], 16);
            b = parseInt(h[2] + h[2], 16);
        } else if (/^#?[0-9a-f]{6}$/i.test(raw)) {
            const h = raw.replace('#', '');
            r = parseInt(h.slice(0, 2), 16);
            g = parseInt(h.slice(2, 4), 16);
            b = parseInt(h.slice(4, 6), 16);
        } else {
            const nums = raw.match(/\d+(\.\d+)?/g);
            if (nums && nums.length >= 3) {
                [r, g, b] = nums.slice(0, 3).map(Number);
            }
        }

        if ([r, g, b].some(v => typeof v !== 'number' || Number.isNaN(v) || v < 0 || v > 255)) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ᴄᴏʟᴏʀ', `Give me a colour code.\n▸ Example: ${prefix}hex #ff5733\n▸ Example: ${prefix}hex ff5733\n▸ Example: ${prefix}hex 255,87,51`));
        }

        const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
        const [h, s, l] = rgbToHsl(r, g, b);
        const brightness = (r * 299 + g * 587 + b * 114) / 1000;
        const tone = brightness > 150 ? 'Light colour' : brightness < 80 ? 'Dark colour' : 'Medium colour';

        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
        sendInteractive(client, m, fmt('ᴄᴏʟᴏʀ', `🎨 HEX: ${hex}\n▸ RGB: rgb(${r}, ${g}, ${b})\n▸ HSL: hsl(${h}°, ${s}%, ${l}%)\n▸ Tone: ${tone}`));
    }
};
