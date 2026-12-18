import { sendInteractive } from '../../lib/sendInteractive.js';
import { dlFetchJson } from '../../lib/downloaderChain.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌ᴏɴ-𝐗ᴍᴅ`.replace('𝐀ᴍᴏɴ-𝐗ᴍᴅ', 'AMON-XMD');

export default {
    name: 'currency',
    aliases: ['forex', 'exchangerate', 'exchange', 'cash'],
    description: 'Convert currency using live exchange rates',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const tokens = String(text || '').trim().split(/\s+/).filter(Boolean);
        const codes = tokens.filter(t => /^[a-zA-Z]{3}$/.test(t)).map(t => t.toUpperCase());
        let amount = 1;
        if (tokens.length && /^\d+(\.\d+)?$/.test(tokens[0])) amount = parseFloat(tokens[0]);

        if (codes.length < 2) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ᴄᴜʀʀᴇɴᴄʏ', `Convert money with live rates.\n▸ Example: ${prefix}currency 100 usd kes\n▸ Example: ${prefix}currency usd eur\n▸ Example: ${prefix}currency 50 gbp ngn\n▸ Use 3-letter codes like usd, kes, eur, gbp, ngn, zar.`));
        }

        const from = codes[0];
        const to = codes[1];

        try {
            const data = await dlFetchJson(`https://open.er-api.com/v6/latest/${encodeURIComponent(from)}`, { timeout: 25000 });
            if (data?.result !== 'success') throw new Error(data?.['error-type'] || 'rate service failed');
            const rate = data?.rates?.[to];
            if (typeof rate !== 'number') throw new Error(`Unknown currency code: ${to}`);
            const converted = amount * rate;
            const updated = data.time_last_update_utc || '';
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('ᴄᴜʀʀᴇɴᴄʏ', `💱 ${amount.toLocaleString('en-US')} ${from} = ${converted.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${to}\n▸ Rate: 1 ${from} = ${Number(rate.toPrecision(6))} ${to}${updated ? `\n▸ Updated: ${updated}` : ''}`));
        } catch (e) {
            console.error('currency error:', e);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('ᴄᴜʀʀᴇɴᴄʏ', `Conversion failed.\n▸ ${e.message}`));
        }
    }
};
