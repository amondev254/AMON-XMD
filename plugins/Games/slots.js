import { sendInteractive } from '../../lib/sendInteractive.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀ᴍᴏɴ-𝐗ᴍᴅ`;

const SYMBOLS = ['🍒', '🍋', '🍊', '🍇', '🔔', '⭐', '💎', '7️⃣'];

export default {
    name: 'slots',
    aliases: ['slot', 'spin', 'slotmachine', 'jackpot'],
    description: 'Play a quick slot machine game',
    run: async (context) => {
        const { client, m } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const reels = Array.from({ length: 3 }, () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
        const line = reels.join(' │ ');
        let result;

        if (reels[0] === reels[1] && reels[1] === reels[2]) {
            const jackpot = reels[0] === '7️⃣' ? ' 💥 MEGA JACKPOT!' : ' 🎉 JACKPOT!';
            result = `You matched all three!${jackpot}`;
        } else if (reels[0] === reels[1] || reels[1] === reels[2] || reels[0] === reels[2]) {
            result = 'Two of a kind! Small win. 🪙';
        } else {
            result = 'No match. The house wins this round. 😈';
        }

        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
        return sendInteractive(client, m, fmt('ꜱʟᴏᴛꜱ', `🎰  ${line}\n▸\n▸ ${result}`));
    }
};
