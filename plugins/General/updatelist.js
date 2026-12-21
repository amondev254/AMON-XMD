import { sendInteractive } from '../../lib/sendInteractive.js';
import { getChangelogText, parseChangelog } from '../../lib/changelog.js';
import fs from 'fs';
import path from 'path';

function currentVersion() {
    try {
        return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8')).version || '';
    } catch {
        return '';
    }
}

export default {
    name: 'updatelist',
    aliases: ['updates', 'changelog', 'whatsnew', 'releasehistory'],
    description: 'Show the list of AMON-XMD updates and what changed in each version',
    run: async (context) => {
        const { client, m } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const header = '╭❖✦〔 ᴜᴘᴅᴀᴛᴇ ʟɪꜱᴛ 〕✦❖';
        const footer = '╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃';

        try {
            const text = await getChangelogText(process.cwd());
            const versions = parseChangelog(text, 8);
            if (!versions.length) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return await sendInteractive(client, m,
                    `${header}\n▸ Could not load the update list right now.\n▸ Try again later.\n${footer}`
                );
            }

            const installed = currentVersion();
            const first = versions[0].version;
            const body = versions.map(v => {
                const tag = v.version === installed ? '  (installed)' : (v.version === first ? '  (latest)' : '');
                const items = v.items.slice(0, 8).map(i => `▸   • ${i}`).join('\n');
                return `▸ *v${v.version}*${tag}\n${items}`;
            }).join('\n▸ \n');

            let msg = `${header}\n▸ Current version: *${installed || 'unknown'}*\n▸ \n${body}\n${footer}`;
            if (msg.length > 3800) msg = msg.slice(0, 3750) + `\n▸ ...\n${footer}`;

            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            return await sendInteractive(client, m, msg);
        } catch (e) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return await sendInteractive(client, m,
                `${header}\n▸ Could not load the update list.\n▸ ${String(e?.message || e).split('\n')[0]}\n${footer}`
            );
        }
    }
};
