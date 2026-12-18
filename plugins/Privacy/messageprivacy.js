import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
import { sendInteractive } from '../../lib/sendInteractive.js';

export default async (context) => {
    await ownerMiddleware(context, async () => {
        const { client, m, args, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        const fmt = (msg) => `╭❖✦〔 ᴍᴇꜱꜱᴀɢᴇ ᴘƦꞮᴠᴀᴄʏ 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;
        const options = ['all', 'contacts', 'contact_blacklist', 'none'];
        const value = (args[0] || '').toLowerCase();

        if (options.includes(value)) {
            try {
                await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
                await client.updateMessagesPrivacy(value);
                await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
                return m.reply(fmt(`Message privacy updated to: *${value}*`));
            } catch (e) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
                return m.reply(fmt(`Failed: ${e.message?.slice(0, 60)}`));
            }
        }

        const bodyText = fmt(`Who can message you?\n\n▸ ${prefix}messageprivacy all\n▸ ${prefix}messageprivacy contacts\n▸ ${prefix}messageprivacy contact_blacklist\n▸ ${prefix}messageprivacy none`); 
        await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } });
        await client.sendMessage(m.chat, { text: bodyText });
    });
};
