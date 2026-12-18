export default async (context, next) => {
    const { m, isBotAdmin } = context;

    if (!m.isGroup) {
        return m.reply(`╭❖✦〔 ɢʀᴏᴜᴘ ᴏɴʟʏ 〕✦❖
▸ This command only works in groups.\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`);
    }

    if (!isBotAdmin) {
        return m.reply(`╭❖✦〔 ᴀᴅᴍɪɴ Ʀᴇϙᴜɪʀᴇᴅ 〕✦❖
▸ I need admin rights to get the group link!\n▸ Make me admin or watch me do nothing.\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`);
    }

    await next();
};