export default {
  name: 'games',
  aliases: ['gameslist', 'arcade'],
  description: 'List available live mini-app games',
  run: async (context) => {
    const { client, m, prefix } = context;
    const text = `╭❖✦〔 ᴀƦᴄᴀᴅᴇ 〕✦❖
▸ ❌⭕ ${prefix}ttt — Tic Tac Toe vs the bot (mini-app)
▸ 👥 ${prefix}ttt @friend — Tic Tac Toe vs a friend
▸ ♟️ ${prefix}chess — Chess vs the bot (mini-app)
▸ 👥 ${prefix}chess @friend — Chess vs a friend
▸ 🏃 ${prefix}runner — Endless runner, tap to jump
╰✦❖━━━━━━━━━━━━━━━`;
    await client.sendMessage(m.chat, { text });
  }
};
