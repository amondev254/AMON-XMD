import { sendInteractive } from '../../lib/sendInteractive.js';
import { nyxChat } from '../../lib/nyxApi.js';

const box = (title, body) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${body}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;

export default {
  name: 'bard',
  aliases: ['bardai', 'googlebard'],
  description: 'Google Bard / Gemini AI chat (Nyx AI)',
  run: async (context) => {
    const { client, m, text } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

    if (!text) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('BARD AI', 'Ask me anything.\n▸ Example: .bard who won the world cup in 2022'));
    }

    try {
      const reply = await nyxChat(`You are Google Bard (Gemini), a helpful AI assistant. Reply in English only.\n\n${text}`);
      await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('BARD AI', reply));
    } catch (e) {
      console.error('bard error:', e);
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('BARD AI', `Failed: ${e.message || e}`));
    }
  }
};
