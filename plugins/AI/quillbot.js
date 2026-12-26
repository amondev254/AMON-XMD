import { sendInteractive } from '../../lib/sendInteractive.js';
import { nyxChat } from '../../lib/nyxApi.js';

const box = (title, body) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${body}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇ𝐯 ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;

export default {
  name: 'quillbot',
  aliases: ['paraphrase', 'rewrite'],
  description: 'Paraphrase / rewrite text with AI (Nyx AI)',
  run: async (context) => {
    const { client, m, text } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

    if (!text) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('QUILLBOT', 'Give me text to paraphrase.\n▸ Example: .quillbot the quick brown fox jumps over the lazy dog'));
    }

    try {
      const reply = await nyxChat(`Paraphrase the text below. Keep the same meaning, make it clear and natural. Reply with the rewritten text only.\n\n${text}`);
      await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('QUILLBOT', reply));
    } catch (e) {
      console.error('quillbot error:', e);
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('QUILLBOT', `Failed: ${e.message || e}`));
    }
  }
};
