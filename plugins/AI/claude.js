import { sendInteractive } from '../../lib/sendInteractive.js';
import { nyxChat } from '../../lib/nyxApi.js';

const box = (title, body) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${body}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;

export default {
  name: 'claude',
  aliases: ['claudeai'],
  description: 'Claude AI chat (Nyx AI)',
  run: async (context) => {
    const { client, m, text } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

    if (!text) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('CLAUDE AI', 'Ask me anything.\n▸ Example: .claude explain black holes simply'));
    }

    try {
      const reply = await nyxChat(`You are Claude, a helpful and careful AI assistant. Answer clearly and accurately.\n\n${text}`);
      await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('CLAUDE AI', reply));
    } catch (e) {
      console.error('claude error:', e);
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('CLAUDE AI', `Failed: ${e.message || e}`));
    }
  }
};
