import makeWASocket from '@whiskeysockets/baileys';

export default {
  name: 'buttonz',
  aliases: ['btn'],
  description: 'Displays a list selection menu',
  run: async (context) => {
    const { client, m } = context;

    try {
      await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
      await client.sendMessage(m.chat, { text: `╭❖✦〔 ᴍᴇɴᴜ 〕✦❖
▸ Choose an option from the list:
▸ .help - Get bot commands
▸ .ping - Check bot speed
▸ .info - View bot details
▸ .fact - Get a fun fact
▸ .joke - Hear a joke
╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃` });

    } catch (error) {
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      console.error(`Menu command error: ${error.stack}`);
    }
  }
};
