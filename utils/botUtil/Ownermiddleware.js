const Ownermiddleware = async (context, next) => {
    const { m, Owner } = context;

    if (!Owner) {
        return m.reply(`╭❖✦〔 ᴀᴄᴄᴇꜱꜱ ᴅᴇɴɪᴇᴅ 〕✦❖
▸ This command is for the owner only.\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`);
    }

    await next();
};

export default Ownermiddleware;
