import { sendInteractive } from '../../lib/sendInteractive.js';
import { nyx, nyxChat } from '../../lib/nyxApi.js';

const box = (title, body) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${body}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;

export default {
  name: 'deepseek',
  aliases: ['deepseekai', 'r1'],
  description: 'DeepSeek AI chat (Nyx AI)',
  run: async (context) => {
    const { client, m, text } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

    if (!text) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('DEEPSEEK AI', 'Ask me anything.\n▸ Example: .deepseek write a haiku about rain'));
    }

    try {
      let reply = '';
      try {
        const data = await nyx('/api/ai/dolphin', { prompt: text }, { timeout: 60000 });
        reply = String(data?.response || data?.answer || data?.text || data?.message || '').trim();
      } catch {}
      if (!reply) reply = await nyxChat(`You are DeepSeek, a smart reasoning AI. Think step by step and answer clearly.\n\n${text}`);

      await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('DEEPSEEK AI', reply));
    } catch (e) {
      console.error('deepseek error:', e);
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('DEEPSEEK AI', `Failed: ${e.message || e}`));
    }
  }
};
