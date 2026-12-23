import { getSettings, updateSetting } from '../../database/config.js';
import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
import { sendInteractive } from '../../lib/sendInteractive.js';
import { invalidateSettings } from '../../lib/settingsCache.js';

const ON_WORDS = ['on', 'enable', 'enabled', 'activate', 'true', '1', 'yes', 'start'];
const OFF_WORDS = ['off', 'disable', 'disabled', 'deactivate', 'false', '0', 'no', 'stop'];

const isOn = (settings) => {
    const value = settings?.stickerreact;
    if (value === true || value === 1) return true;
    if (typeof value === 'string' && ON_WORDS.includes(value.toLowerCase().trim())) return true;
    return false;
};

const fmt = (title, msg) =>
    `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;

export default {
    name: 'stickerreact',
    aliases: ['stickreact', 'reactsticker', 'sr'],
    description: 'React with a sticker instead of an emoji everywhere (owner only)',
    run: async (context) => {
        await ownerMiddleware(context, async () => {
            const { client, m, args, prefix } = context;
            try {
                const settings = await getSettings();
                const value = args.join(' ').toLowerCase().trim();
                if (ON_WORDS.includes(value) || OFF_WORDS.includes(value)) {
                    const target = ON_WORDS.includes(value);
                    if (isOn(settings) === target) {
                        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                        return await sendInteractive(client, m, fmt('ꜱᴛɪᴄᴋᴇʀʀᴇᴀᴄᴛ', `Sticker reactions are already ${target ? 'ON ✅' : 'OFF ❌'}.\n▸ Usage: ${prefix}stickerreact on | ${prefix}stickerreact off`));
                    }
                    await updateSetting('stickerreact', target);
                    invalidateSettings('stickerreact', target);
                    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                    return await sendInteractive(client, m, fmt('ꜱᴛɪᴄᴋᴇʀʀᴇᴀᴄᴛ', target
                        ? `Sticker reactions ON ✅\n▸ I will react with a sticker instead of an emoji everywhere, commands included. Emoji is the fallback if the sticker fails.\n▸ Usage: ${prefix}stickerreact on | ${prefix}stickerreact off`
                        : `Sticker reactions OFF ❌\n▸ Back to normal emoji reactions everywhere.\n▸ Usage: ${prefix}stickerreact on | ${prefix}stickerreact off`));
                }
                await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } }).catch(() => {});
                await sendInteractive(client, m, fmt('ꜱᴛɪᴄᴋᴇʀʀᴇᴀᴄᴛ', `Status: ${isOn(settings) ? 'ON ✅' : 'OFF ❌'}\n▸ React with a sticker instead of an emoji, everywhere including commands. Emoji fallback if the sticker fails. Status reactions stay emoji.\n▸ Turn ON:  ${prefix}stickerreact on\n▸ Turn OFF: ${prefix}stickerreact off`));
            } catch (error) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                await sendInteractive(client, m, fmt('ꜱᴛɪᴄᴋᴇʀʀᴇᴀᴄᴛ', `Something broke: ${error.message || 'Try again later.'}`));
            }
        });
    }
};
