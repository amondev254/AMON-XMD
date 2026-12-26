import { sendInteractive } from '../../lib/sendInteractive.js';
import { nyxChat } from '../../lib/nyxApi.js';

const box = (title, body) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${body}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;

export default {
  name: 'blackbox',
  aliases: ['blackboxai', 'bbai'],
  description: 'Blackbox AI coding assistant (Nyx AI)',
  run: async (context) => {
    const { client, m, text } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

    if (!text) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('BLACKBOX AI', 'Ask me anything or give me a coding task.\n▸ Example: .blackbox write a javascript function to sum an array'));
    }

    try {
      const reply = await nyxChat(`You are Blackbox AI, an expert coding assistant. Write clean code with short notes.\n\n${text}`);
      await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('BLACKBOX AI', reply));
    } catch (e) {
      console.error('blackbox error:', e);
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('BLACKBOX AI', `Failed: ${e.message || e}`));
    }
  }
};
