import { sendInteractive } from '../../lib/sendInteractive.js';

export default {
  name: 'dev',
  aliases: ['developer', 'contact', 'owner', 'creator', 'devcontact'],
  description: 'Shows developer contact info',
  run: async (context) => {
    const { client, m } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

    const devPhone = '254138300850';
    const devName = 'AmonDev | AMON-XMD';
    const devOrg = 'AMON-XMD Bot';
    const githubUrl = 'https://github.com/amondev254/AMON-XMD';
    const channelUrl = 'https://whatsapp.com/channel/0029VbDyZnG7NoZzRQbTHY0z';
    const waUrl = `https://wa.me/${devPhone}`;

    try {
      await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
      await sendInteractive(client, m, `╭❖✦〔 ᴅᴇᴠᴇʟᴏᴘᴇƦ Ɪɴꜰᴏ 〕✦❖\n▸ 👤 Name: ${devName}\n▸ 🏢 Project: ${devOrg}\n▸ 📞 Contact: +${devPhone}\n▸ 🔗 GitHub: ${githubUrl}\n▸ 💬 WhatsApp: ${waUrl}\n▸ 📢 Channel: ${channelUrl}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`);
    } catch (error) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:${devName}\nORG:${devOrg};\nTEL;type=CELL;type=VOICE;waid=${devPhone}:+${devPhone}\nEND:VCARD`;
      const fallbackText = `╭❖✦〔 ᴅᴇᴠᴇʟᴏᴘᴇƦ Ɪɴꜰᴏ 〕✦❖\n▸ 👤 Name: ${devName}\n▸ 🏢 Project: ${devOrg}\n▸ 📞 Contact: +${devPhone}\n▸ 📢 Channel: ${channelUrl}\n▸ \n▸ Contact the developer for support and serious bugs.\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;
      await sendInteractive(client, m, fallbackText);
      await client.sendMessage(m.chat, { contacts: { displayName: devName, contacts: [{ vcard }] } });
    }
  }
};