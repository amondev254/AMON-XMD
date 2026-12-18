import linkMiddleware from '../../utils/botUtil/linkMiddleware.js';
import { sendInteractive } from '../../lib/sendInteractive.js';

export default async (context) => {
  await linkMiddleware(context, async () => {
    const { client, m } = context;

    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
    try {
      const code = await client.groupInviteCode(m.chat);
      const link = `https://chat.whatsapp.com/${code}`;

      const bodyText =
        `╭❖✦〔 ɢʀᴏᴜᴘ ʟɪɴᴋ 〕✦❖\n` +
        `▸ \n` +
        `▸ ${link}\n` +
        `▸ \n` +
        `▸ Here's your precious link.\n` +
        `▸ Copy it and stop bugging me.\n` +
        `╰✦❖━━━━━━━━━━━━━━━\n` +
        `> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;

      await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
      await sendInteractive(client, m, bodyText + `\n\nCopy this link: ${link}`);
    } catch {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
      await sendInteractive(client, m, `╭❖✦〔 ᴇʀʀᴏʀ 〕✦❖\n▸ Couldn't fetch the link.\n▸ Either make me admin or quit.\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`);
    }
  });
};
