import { sendInteractive } from '../../lib/sendInteractive.js';

const FOOTER = '\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃';
const CHANNEL_LINK_RE = /(?:https?:\/\/)?(?:www\.)?whatsapp\.com\/channel\/([A-Za-z0-9_-]+)/i;
const GROUP_LINK_RE = /(?:https?:\/\/)?chat\.whatsapp\.com\/([A-Za-z0-9_-]+)/i;
const CHANNEL_JID_RE = /(\d{10,}@newsletter)/i;

export default {
    name: 'checkid',
    aliases: ['getid', 'id', 'idch', 'getjid', 'jid', 'groupjid', 'gcid', 'gjid', 'channelid', 'newsletterid'],
    description: 'Get JID from group or channel invite link',
    run: async (context) => {
        const { client, m, prefix } = context;

        try {
            const quotedText = m.quoted ? (m.quoted.text || m.quoted.body || m.quoted.caption || '') : '';
            const text = `${m.body || ''}\n${quotedText}`;

            const channelLink = text.match(CHANNEL_LINK_RE);
            const groupLink = text.match(GROUP_LINK_RE);
            const channelJidMatch = text.match(CHANNEL_JID_RE);

            if (!channelLink && !groupLink && !channelJidMatch) {
                if (m.chat.endsWith('@g.us')) {
                    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
                    const groupId = m.chat;
                    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
                    const bodyText = `╭❖✦〔 ɢƦᴏᴜᴘ ᴊꞮᴅ 〕✦❖\n▸ *Group ID:* \`${groupId}\`\n╰✦❖━━━━━━━━━━━━━━━`;
                    await sendInteractive(client, m, bodyText + `\n\nCopy this ID: \`${groupId}\``);
                    return;
                }
                await client.sendMessage(m.chat, { react: { text: '', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, `╭❖✦〔 ᴇʀʀᴏʀ 〕✦❖\n▸ Where\`s the link?\n▸ Group: ` + prefix + "checkid https://chat.whatsapp.com/xxxxx\n▸ Channel: " + prefix + "checkid https://whatsapp.com/channel/xxxxx\n╰✦❖━━━━━━━━━━━━━━━" + FOOTER);
            }

            await client.sendMessage(m.chat, { react: { text: `⌛`, key: m.reactKey } });

            let id = '';
            let type = '';
            let link = '';

            if (channelLink) {
                const code = channelLink[1];
                link = channelLink[0];
                const res = await client.newsletterMetadata('invite', code);
                id = res?.id || '';
                type = 'Channel';
                if (!id) throw new Error('Channel not found. The link may be invalid, private or deleted.');
            } else if (groupLink) {
                const code = groupLink[1];
                link = groupLink[0];
                const res = await client.groupGetInviteInfo(code);
                id = res?.id || '';
                type = 'Group';
                if (!id) throw new Error('Group not found. The link may be invalid, reset or deleted.');
            } else {
                link = channelJidMatch[1];
                id = channelJidMatch[1];
                type = 'Channel';
            }

            await client.sendMessage(m.chat, { react: { text: `` , key: m.reactKey } });

            const title = type === 'Channel' ? 'ᴄʜᴀɴɴᴇʟ ᴊꞮᴅ' : 'ɢƦᴏᴜᴘ ᴊꞮᴅ';
            const bodyText = "╭❖✦〔 " + title + ` 〕✦❖\n▸ *Link:* ` + link + "\n▸ *" + type + " ID:* \`" + id + "\`\n╰✦❖━━━━━━━━━━━━━━━" + FOOTER;
            await client.sendMessage(m.chat, { react: { text: `✅`, key: m.reactKey } });
            await sendInteractive(client, m, bodyText + "\n\nCopy this ID: \`" + id + "\`");

        } catch (error) {
            console.error(`CheckID error:`, error);
            await client.sendMessage(m.chat, { react: { text: ``, key: m.reactKey } });
            await sendInteractive(client, m, `╭❖✦〔 ᴄʀᴀꜱʜᴇᴅ 〕✦❖\n▸ Error: ` + error.message + "\n╰✦❖━━━━━━━━━━━━━━━" + FOOTER);
        }
    }
};
