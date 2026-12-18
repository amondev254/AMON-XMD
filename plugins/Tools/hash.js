import crypto from 'crypto';
import { sendInteractive } from '../../lib/sendInteractive.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏ𝐧 𝐃ᴇᴠ ・ 𝐀ᴍᴏɴ-𝐗ᴍᴅ`.replace('𝐀ᴍᴏɴ-𝐗ᴍᴅ', 'AMON-XMD');

const ALGOS = { md5: 'md5', sha1: 'sha1', sha256: 'sha256', sha384: 'sha384', sha512: 'sha512' };

export default {
    name: 'hash',
    aliases: ['hashit', 'hashtext', 'md5', 'sha1', 'sha256', 'sha384', 'sha512'],
    description: 'Make a hash from text (md5, sha1, sha256, sha384, sha512)',
    run: async (context) => {
        const { client, m, text, command, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        let raw = String(text || '').trim();
        if (!raw && m.quoted?.text) raw = String(m.quoted.text).trim();

        let algo = ALGOS[String(command || '').toLowerCase()] || null;
        const firstWord = raw.split(/\s+/)[0]?.toLowerCase() || '';
        if (!algo && ALGOS[firstWord]) {
            algo = ALGOS[firstWord];
            raw = raw.slice(firstWord.length).trim();
        }
        if (!raw && m.quoted?.text && algo) raw = String(m.quoted.text).trim();
        if (!algo) algo = 'sha256';

        if (!raw) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ʜᴀꜱʜ', `Give me text to hash.\n▸ Example: ${prefix}hash hello\n▸ Example: ${prefix}hash md5 hello\n▸ Example: ${prefix}sha256 hello\n▸ Reply to a message with ${prefix}md5\n▸ Algorithms: md5, sha1, sha256, sha384, sha512`));
        }

        try {
            const digest = crypto.createHash(algo).update(raw, 'utf8').digest('hex');
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('ʜᴀꜱʜ', `🔐 Algorithm: ${algo.toUpperCase()}\n▸ Text: ${raw.slice(0, 80)}${raw.length > 80 ? '...' : ''}\n▸ Hash:\n▸ ${digest}`));
        } catch (e) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('ʜᴀꜱʜ', `Hash failed: ${e.message}`));
        }
    }
};
