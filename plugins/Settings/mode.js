import { getSettings, updateSetting } from '../../database/config.js';
import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';

const MODES = {
    public:  { emoji: '🌐', label: 'PUBLIC',  desc: 'Everyone can use commands, anywhere.' },
    private: { emoji: '🔒', label: 'PRIVATE', desc: 'Only you (the owner) can use commands.' },
    group:   { emoji: '👥', label: 'GROUP',   desc: 'Commands work in groups only. DMs ignored.' },
    inbox:   { emoji: '📩', label: 'INBOX',   desc: 'Commands work in DMs only. Groups ignored.' } };

const CRANKY = {
    public:  "Public mode active. Everyone can use commands.",
    private: "Private mode active. Only the owner can use commands.",
    group:   "Group mode active. Commands work in groups only.",
    inbox:   "Inbox mode active. Commands work in DMs only." };

export default {
    name: 'mode',
    aliases: ['botmode', 'setmode', 'changemode', 'switchmode'],
    description: 'Control who can use the bot and where',
    run: async (context) => {
        await ownerMiddleware(context, async () => {
            const { client, m, args, prefix } = context;
            await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

            const fmt = (lines) => {
                const body = lines.map(l => `▸ ${l}`).join('\n');
                return `╭❖✦〔 ʙᴏᴛ ᴍᴏᴅᴇ 〕✦❖\n▸\n${body}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;
            };

            const modeList = (current) => [
                `Active: ${MODES[current]?.emoji || '🌐'} ${(current || 'public').toUpperCase()}`,
                '',
                `PUBLIC  — Everyone can use commands everywhere`,
                `PRIVATE — Only you can use commands`,
                `GROUP   — Groups only, DMs ignored`,
                `INBOX   — DMs only, groups ignored`,
                '',
                `Use: *${prefix}mode public/private/group/inbox*`
            ];

            try {
                const settings = await getSettings();
                const current = (settings.mode || 'public').toLowerCase();
                const input = (args[0] || '').toLowerCase();

                if (MODES[input]) {
                    if (current === input) {
                        return await client.sendMessage(m.chat, {
                            text: fmt([
                                `${MODES[input].emoji} Already in ${MODES[input].label} mode.`,
                                'Nothing changed. Still the same.',
                                'Pick a different one if you actually want to do something.',
                                '',
                                ...modeList(current).slice(2)
                            ])
                        });
                    }
                    await updateSetting('mode', input);
                    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                    return await client.sendMessage(m.chat, {
                        text: fmt([
                            `Switched to ${MODES[input].emoji} ${MODES[input].label}`,
                            '',
                            CRANKY[input],
                            '',
                            ...modeList(input).slice(2)
                        ])
                    });
                }

                return await client.sendMessage(m.chat, {
                    text: fmt(modeList(current))
                });

            } catch {
                return await client.sendMessage(m.chat, {
                    text: fmt(['Could not update mode. Try again later.'])
                }).catch(() => {});
            }
        });
    }
};
