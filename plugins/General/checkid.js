import { sendInteractive } from '../../lib/sendInteractive.js';

export default {
    name: 'checkid',
    aliases: ['getid', 'id', 'idch', 'getjid', 'jid', 'groupjid', 'gcid', 'gjid'],
    description: 'Get JID from group or channel invite link',
    run: async (context) => {
        const { client, m, prefix } = context;

        try {
            const text = m.body.trim();
            const linkMatch = text.match(/https?:\/\/(chat\.whatsapp\.com|whatsapp\.com\/channel)\/[^\s]+/i);
            const link = linkMatch ? linkMatch[0] : null;

            if (!link) {
                if (m.chat.endsWith('@g.us')) {
                    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
                    const groupId = m.chat;
                    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
                    const bodyText = `╭❖✦〔 ɢƦᴏᴜᴘ ᴊꞮᴅ 〕✦❖\n▸ *Group ID:* \`${groupId}\`\n╰✦❖━━━━━━━━━━━━━━━`;
                    await sendInteractive(client, m, bodyText + `\n\nCopy this ID: \`${groupId}\``);
                    return;
                }
                await client.sendMessage(m.chat, { react: { text: '', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, `╭❖✦〔 ᴇʀʀᴏʀ 〕✦❖\n▸ Where\`s the link?\n▸ Example: ` + prefix + "checkid https://chat.whatsapp.com/xxxxx\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃");
            }

            await client.sendMessage(m.chat, { react: { text: `⌛`, key: m.reactKey } });

            let url;
            try {
                url = new URL(link);
            } catch {
                await client.sendMessage(m.chat, { react: { text: ``, key: m.reactKey } });
                return sendInteractive(client, m, `╭❖✦〔 ᴇʀʀᴏʀ 〕✦❖\n▸ That\`s not a valid URL.\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`);
            }

            let id = '';
            let type = '';

            if (url.hostname === 'chat.whatsapp.com') {
                const code = url.pathname.replace(/^\/+/, '');
                const res = await client.groupGetInviteInfo(code);
                id = res.id;
                type = 'Group';
            } else if (url.hostname === 'whatsapp.com' && url.pathname.startsWith('/channel/')) {
                const code = url.pathname.split('/channel/')[1]?.split('/')[0];
                const res = await client.newsletterMetadata('invite', code, 'GUEST');
                id = res.id;
                type = 'Channel';
            } else {
                await client.sendMessage(m.chat, { react: { text: '', key: m.reactKey } });
                return sendInteractive(client, m, `╭❖✦〔 ᴇʀʀᴏʀ 〕✦❖\n▸ That\`s not a WhatsApp group or channel link.\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`);
            }

            await client.sendMessage(m.chat, { react: { text: ``, key: m.reactKey } });

            const bodyText = "╭❖✦〔 " + ᴛʏᴘᴇ + ` ᴊꞮᴅ 〕✦❖\n▸ *Link:* ` + link + "\n▸ *" + type + " ID:* \`" + id + "\`\n╰✦❖━━━━━━━━━━━━━━━";
            await client.sendMessage(m.chat, { react: { text: `✅`, key: m.reactKey } });
            await sendInteractive(client, m, bodyText + "\n\nCopy this ID: \`" + id + "\`");

        } catch (error) {
            console.error(`CheckID error:`, error);
            await client.sendMessage(m.chat, { react: { text: ``, key: m.reactKey } });
            await sendInteractive(client, m, `╭❖✦〔 ᴄʀᴀꜱʜᴇᴅ 〕✦❖\n▸ Error: ` + error.message + "\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃");
        }
    }
};
