import { sendInteractive } from '../../lib/sendInteractive.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀ᴍᴏɴ-𝐗ᴍᴅ`;

const games = new Map();
const MAX_TRIES = 7;
const GAME_TTL = 5 * 60 * 1000;

function cleanGames() {
    const now = Date.now();
    for (const [key, game] of games) {
        if (now - game.started > GAME_TTL) games.delete(key);
    }
}

export default {
    name: 'guess',
    aliases: ['guessnumber', 'numberguess', 'guessnum'],
    description: 'Guess the number game (1 to 100)',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});
        cleanGames();

        const key = `${m.chat}:${m.sender}`;
        const input = String(text || '').trim().toLowerCase();
        let game = games.get(key);

        if (input === 'end' || input === 'quit' || input === 'stop') {
            if (!game) {
                return sendInteractive(client, m, fmt('ɢᴜᴇꜱꜱ', `You have no active game.\n▸ Start one with ${prefix}guess`));
            }
            games.delete(key);
            return sendInteractive(client, m, fmt('ɢᴜᴇꜱꜱ', `Game ended. The number was ${game.target}.`));
        }

        if (!input || input === 'start' || input === 'new') {
            game = { target: Math.floor(Math.random() * 100) + 1, tries: 0, started: Date.now() };
            games.set(key, game);
            return sendInteractive(client, m, fmt('ɢᴜᴇꜱꜱ', `🎯 I picked a number between 1 and 100.\n▸ You have ${MAX_TRIES} tries.\n▸ Guess with: ${prefix}guess <number>\n▸ Quit with: ${prefix}guess end`));
        }

        const guess = parseInt(input, 10);
        if (Number.isNaN(guess) || guess < 1 || guess > 100) {
            return sendInteractive(client, m, fmt('ɢᴜᴇꜱꜱ', `Send a number from 1 to 100.\n▸ Example: ${prefix}guess 42`));
        }

        if (!game || Date.now() - game.started > GAME_TTL) {
            games.delete(key);
            return sendInteractive(client, m, fmt('ɢᴜᴇꜱꜱ', `You have no active game.\n▸ Start one with ${prefix}guess`));
        }

        game.tries++;

        if (guess === game.target) {
            games.delete(key);
            return sendInteractive(client, m, fmt('ɢᴜᴇꜱꜱ', `🎉 Correct! The number was ${game.target}.\n▸ You got it in ${game.tries} ${game.tries === 1 ? 'try' : 'tries'}.`));
        }

        if (game.tries >= MAX_TRIES) {
            games.delete(key);
            return sendInteractive(client, m, fmt('ɢᴜᴇꜱꜱ', `💀 Out of tries. The number was ${game.target}.\n▸ Start again with ${prefix}guess`));
        }

        const hint = guess < game.target ? '⬆️ Higher' : '⬇️ Lower';
        return sendInteractive(client, m, fmt('ɢᴜᴇꜱꜱ', `${hint}\n▸ Your guess: ${guess}\n▸ Tries left: ${MAX_TRIES - game.tries}`));
    }
};
