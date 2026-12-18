import middleware from '../../utils/botUtil/middleware.js';
import { getGroupSettings, updateGroupSetting } from '../../database/config.js';
import { sendInteractive } from '../../lib/sendInteractive.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀ᴍᴏɴ-𝐗ᴍᴅ`;

export default {
    name: 'rules',
    aliases: ['grouprules', 'rule'],
    description: 'Set, show or clear group rules',
    run: async (context) => {
        await middleware(context, async () => {
            const { client, m, text, prefix } = context;
            await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

            try {
                const raw = String(text || '').trim();
                const lower = raw.toLowerCase();
                const action = lower.split(/\s+/)[0];
                const rest = raw.replace(/^\S+\s*/, '').trim();
                const gs = await getGroupSettings(m.chat);
                const current = gs.rules || '';

                if (action === 'set') {
                    if (!rest) {
                        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                        return sendInteractive(client, m, fmt('ʀᴜʟᴇꜱ', `Give me the rules text.\n▸ Example: ${prefix}rules set 1. No spam\n2. Respect everyone`));
                    }
                    await updateGroupSetting(m.chat, 'rules', rest.slice(0, 1500));
                    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                    return sendInteractive(client, m, fmt('ʀᴜʟᴇꜱ', `Group rules saved.\n▸ Members can read them with ${prefix}rules`));
                }

                if (action === 'add') {
                    if (!rest) {
                        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                        return sendInteractive(client, m, fmt('ʀᴜʟᴇꜱ', `Give me the rule to add.\n▸ Example: ${prefix}rules add No links without permission`));
                    }
                    const next = (current ? `${current}\n${rest}` : rest).slice(0, 1500);
                    await updateGroupSetting(m.chat, 'rules', next);
                    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                    return sendInteractive(client, m, fmt('ʀᴜʟᴇꜱ', `Rule added.`));
                }

                if (['reset', 'clear', 'off', 'delete', 'remove'].includes(action)) {
                    await updateGroupSetting(m.chat, 'rules', '');
                    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                    return sendInteractive(client, m, fmt('ʀᴜʟᴇꜱ', 'Group rules cleared.'));
                }

                if (!current) {
                    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                    return sendInteractive(client, m, fmt('ʀᴜʟᴇꜱ', `No rules set for this group yet.\n▸ Set them: ${prefix}rules set <text>\n▸ Add a rule: ${prefix}rules add <text>\n▸ Clear: ${prefix}rules reset`));
                }

                await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, fmt('ʀᴜʟᴇꜱ', `📜 Group rules:\n▸\n${current.split('\n').map(l => `▸ ${l}`).join('\n')}\n▸\n▸ Admins: ${prefix}rules set <text> | ${prefix}rules add <text> | ${prefix}rules reset`));
            } catch (e) {
                console.error('rules error:', e);
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                sendInteractive(client, m, fmt('ʀᴜʟᴇꜱ', `Something broke. Error: ${e.message}`));
            }
        });
    }
};
