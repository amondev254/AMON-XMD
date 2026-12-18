import middleware from '../../utils/botUtil/middleware.js';
import { getGroupSettings, updateGroupSetting } from '../../database/config.js';
import { sendInteractive } from '../../lib/sendInteractive.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀ᴍᴏɴ-𝐗ᴍᴅ`;

export default {
    name: 'welcomecard',
    aliases: ['welcomeimg', 'welcomeimage', 'wcard'],
    description: 'Send the welcome message as a picture card (on/off)',
    run: async (context) => {
        await middleware(context, async () => {
            const { client, m, text, prefix } = context;
            await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

            try {
                const action = String(text || '').trim().toLowerCase();
                const gs = await getGroupSettings(m.chat);
                const enabled = gs.welcome_card === true || gs.welcome_card === 1;

                if (action === 'on' || action === 'enable') {
                    if (enabled) {
                        await client.sendMessage(m.chat, { react: { text: '⚠️', key: m.reactKey } }).catch(() => {});
                        return sendInteractive(client, m, fmt('ᴡᴇʟᴄᴏᴍᴇ ᴄᴀʀᴅ', 'Welcome card is already ON in this group.'));
                    }
                    await updateGroupSetting(m.chat, 'welcome_card', true);
                    if (!(gs.welcome === true || gs.welcome === 1)) {
                        await updateGroupSetting(m.chat, 'welcome', true);
                    }
                    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                    return sendInteractive(client, m, fmt('ᴡᴇʟᴄᴏᴍᴇ ᴄᴀʀᴅ', `Welcome card is ON.\n▸ New members will get a welcome picture with their name and this group name.\n▸ Welcome messages are ON too.`));
                }

                if (action === 'off' || action === 'disable') {
                    if (!enabled) {
                        await client.sendMessage(m.chat, { react: { text: '⚠️', key: m.reactKey } }).catch(() => {});
                        return sendInteractive(client, m, fmt('ᴡᴇʟᴄᴏᴍᴇ ᴄᴀʀᴅ', 'Welcome card is already OFF in this group.'));
                    }
                    await updateGroupSetting(m.chat, 'welcome_card', false);
                    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                    return sendInteractive(client, m, fmt('ᴡᴇʟᴄᴏᴍᴇ ᴄᴀʀᴅ', 'Welcome card is OFF. Normal welcome messages are still used if welcome is ON.'));
                }

                await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, fmt('ᴡᴇʟᴄᴏᴍᴇ ᴄᴀʀᴅ', `Current status: *${enabled ? 'ON' : 'OFF'}*\n▸\n▸ ${prefix}welcomecard on — send welcome as a picture card\n▸ ${prefix}welcomecard off — use normal welcome messages\n▸\n▸ You can also set a custom message with ${prefix}setwelcome`));
            } catch (e) {
                console.error('welcomecard error:', e);
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                sendInteractive(client, m, fmt('ᴡᴇʟᴄᴏᴍᴇ ᴄᴀʀᴅ', `Something broke. Error: ${e.message}`));
            }
        });
    }
};
