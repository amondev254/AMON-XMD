import { sendInteractive } from '../../lib/sendInteractive.js';
import { nyx, nyxChat } from '../../lib/nyxApi.js';

export default async (context) => {
    const { client, m, text, prefix } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

    if (!text) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        return sendInteractive(client, m, `╭❖✦〔 ᴇʀʀᴏʀ 〕✦❖\n▸ Give me something to work with.\n▸ Example: ${prefix}gemini What is AI?\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`);
    }

    try {
        let reply = '';
        try {
            const data = await nyx('/api/ai/gemini', { q: text }, { timeout: 60000 });
            reply = String(data?.response || data?.answer || data?.text || data?.message || '').trim();
        } catch {}
        if (!reply) reply = await nyxChat(`You are Google Gemini AI. Answer clearly and accurately in English.\n\n${text}`);

        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
        await sendInteractive(client, m, `╭❖✦〔 ɢᴇᴍɪɴɪ Ʀᴇꜱᴘᴏɴꜱᴇ 〕✦❖\n▸ ${reply}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`);
    } catch (error) {
        console.error('Gemini command error:', error);
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        return sendInteractive(client, m, `╭❖✦〔 ᴇʀʀᴏʀ 〕✦❖\n▸ Gemini crashed. ${error.message}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌ᴏɴ-𝐗ᴍᴅ`.replace('𝐀ᴍᴏɴ-𝐗ᴍᴅ', 'AMON-XMD'));
    }
};
