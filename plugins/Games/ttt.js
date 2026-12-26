import { resolveTarget } from '../../lib/usernameResolver.js';
import {
  botInviteLink, createGame, findActive, findPending, findPendingByCreator,
  jidDigits, makePlayer, notifyGame, playerIndex, removeGame, sameUser,
  sendDirect, touch
} from '../../lib/gameHub.js';

const games = new Map();

const numberEmojis = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣'];

// FIX #1: this was previously `[, [3,4,5], [6,7,8], , [1,4,7], [2,5,8], , [2,4,6]]`
// Those leading commas create *holes* in the array (top row, left column and the
// main diagonal were silently missing), AND a `for...of` loop over a sparse array
// does not skip holes — it yields `undefined` for them. Destructuring
// `const [a, b, c] of winCombos` on an `undefined` entry throws
// "undefined is not iterable", which crashed checkWinner() on every single move.
// That's why the game "broke" as soon as you played — not just the link issue.
const winCombos = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

function checkWinner(board) {
  for (const combo of winCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return null;
}

function isFull(board) {
  return board.every(cell => cell !== null);
}

function pickBotMove(board) {
  for (const i of emptyIndexes(board)) {
    const copy = [...board];
    copy[i] = 'O';
    if (checkWinner(copy) === 'O') return i;
  }
  for (const i of emptyIndexes(board)) {
    const copy = [...board];
    copy[i] = 'X';
    if (checkWinner(copy) === 'X') return i;
  }
  if (board[4] === null) return 4;
  const corners = [0, 2, 6, 8].filter(i => board[i] === null);
  if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
  const empties = emptyIndexes(board);
  return empties[Math.floor(Math.random() * empties.length)];
}

function emptyIndexes(board) {
  return board.reduce((acc, cell, i) => { if (cell === null) acc.push(i); return acc; }, []);
}

function renderBoard(board) {
  const cell = i => board[i] === 'X' ? '❌' : board[i] === 'O' ? '⭕' : numberEmojis[i];
  return [0, 3, 6].map(r => [0, 1, 2].map(c => cell(r + c)).join(' ')).join('\n');
}

// NOTE: superseded as the primary path — see sendHtmlView / HTML_APP below,
// which renders a real live, tappable board inside the bubble via the
// FOAHtmlPrimitiveDemoDONOTUSE primitive. That primitive is undocumented and
// can stop working on any WhatsApp update, so this link-based flow is kept as
// an automatic fallback: if the HTML mini-app fails to send, the bot drops
// back to this. `[label](!prefix ttt 1)` was never a real URL, so tapping it
// did nothing — swapped for genuine `https://wa.me/<bot>?text=...` deep links,
// which open a prefilled reply that the user just has to send.
function buildMoveLink(botNumber, prefix, label, command) {
  const digits = String(botNumber || '').split('@')[0].split(':')[0].replace(/\D/g, '');
  const text = encodeURIComponent(`${prefix}${command}`);
  return digits
    ? `[${label}](https://wa.me/${digits}?text=${text})`
    : label; // no bot number resolved yet — fall back to plain text, not a dead link
}

// Fully self-contained live mini-app: no server round trip needed. The board,
// win/draw detection, and the bot opponent (perfect-play minimax, so it can
// never actually lose — only win or draw) all run client-side inside the
// sandboxed WebView. Kept intentionally tiny (~3.4KB) since payloads much
// larger than that risk silently failing to render.
const HTML_APP = `<html><head><style>
*{box-sizing:border-box}html,body{margin:0;width:100%;background:transparent;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;overflow:hidden}
body{padding:14px}
.card{max-width:320px;margin:0 auto;padding:14px;border-radius:16px;background:linear-gradient(160deg,#1b1f2a,#0e1016);color:#eee;box-shadow:0 6px 18px #0007}
h1{margin:0 0 4px;font-size:17px;text-align:center;letter-spacing:.5px}
.status{margin:0 0 12px;text-align:center;font-size:13px;color:#9aa4b2;min-height:16px}
.board{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.cell{aspect-ratio:1;border:0;border-radius:12px;background:#242938;color:#fff;font-size:30px;font-weight:700;display:flex;align-items:center;justify-content:center;transition:transform .12s}
.cell:active{transform:scale(.93)}
.cell[disabled]{opacity:.6}
.cell.x{color:#5fd0ff}
.cell.o{color:#ff8a65}
.cell.win{background:#2e7d4f}
.foot{display:flex;justify-content:center;margin-top:12px}
button.restart{padding:8px 18px;border:0;border-radius:20px;background:#3b4252;color:#fff;font-size:13px;font-weight:600}
button.restart:active{transform:scale(.95)}
</style></head><body>
<div class="card">
  <h1>❌⭕ TIC TAC TOE</h1>
  <div class="status" id="status">Your turn — you're X</div>
  <div class="board" id="board"></div>
  <div class="foot"><button class="restart" id="restart">Restart</button></div>
</div>
<script>(function(){
var board=Array(9).fill(null),over=false;
var wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
var boardEl=document.getElementById('board'),statusEl=document.getElementById('status');
function winner(b){for(var i=0;i<wins.length;i++){var w=wins[i],a=b[w[0]],c=b[w[1]],d=b[w[2]];if(a&&a===c&&a===d)return{p:a,line:w}}return b.every(function(v){return v})?{p:'draw'}:null}
function minimax(b,player){
  var res=winner(b);
  if(res)return res.p==='draw'?0:(res.p==='O'?10:-10);
  var scores=[];
  for(var i=0;i<9;i++)if(!b[i]){b[i]=player;scores.push(minimax(b,player==='O'?'X':'O'));b[i]=null}
  if(!scores.length)return 0;
  return player==='O'?Math.max.apply(null,scores):Math.min.apply(null,scores);
}
function botMove(){
  var best=null,bestI=-1;
  for(var i=0;i<9;i++){
    if(!board[i]){
      board[i]='O';
      var s=minimax(board,'X');
      board[i]=null;
      if(best===null||s>best){best=s;bestI=i}
    }
  }
  return bestI;
}
function render(winLine){
  boardEl.innerHTML='';
  board.forEach(function(v,i){
    var b=document.createElement('button');
    b.className='cell'+(v==='X'?' x':v==='O'?' o':'')+(winLine&&winLine.indexOf(i)>-1?' win':'');
    b.textContent=v==='X'?'✕':v==='O'?'○':'';
    b.disabled=!!v||over;
    b.onclick=function(){play(i)};
    boardEl.appendChild(b);
  });
}
function play(i){
  if(over||board[i])return;
  board[i]='X';
  var res=winner(board);
  if(res){finish(res);return}
  var m=botMove();
  if(m>-1){board[m]='O';res=winner(board)}
  if(res){finish(res);return}
  render();
  statusEl.textContent="Your turn — you're X";
}
function finish(res){
  over=true;
  render(res.line);
  statusEl.textContent=res.p==='draw'?"It's a draw!":(res.p==='X'?'🎉 You win!':'💀 Bot wins!');
}
document.getElementById('restart').onclick=function(){
  board=Array(9).fill(null);over=false;render();statusEl.textContent="Your turn — you're X";
};
render();
})();</script>
</body></html>`;

async function sendBoard(sock, m, prefix, botNumber, board, statusLine, ended) {
  const { AIRich } = await import('../../lib/WABuilder.js');

  const displayBoard = renderBoard(board).split('\n').map(l => `▸ ${l}`).join('\n');
  const txt = `╭❖✦〔 ᴛꞮᴄ ᴛᴀᴄ ᴛᴏᴇ 〕✦❖\n▸ ${statusLine}\n▸\n${displayBoard}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;

  const builder = new AIRich(sock)
    .setTitle('🎮 Tic Tac Toe MiniApp')
    .addText(txt)
    .addText('\n✨ *Tap a move below (opens a prefilled reply, then hit send):*');

  if (ended) {
    builder.addText(`\n${buildMoveLink(botNumber, prefix, '🔁 Play Again', 'ttt')}`);
  } else {
    emptyIndexes(board).forEach(i => {
      builder.addText(`\n${buildMoveLink(botNumber, prefix, `Slot ${i + 1} ➔ Choose Place`, `ttt ${i + 1}`)}`);
    });
    builder.addText(`\n${buildMoveLink(botNumber, prefix, '🚫 Quit Current Session', 'ttt end')}`);
    builder.addText(`\n\n_Or just reply with a number 1-9._`);
  }

  await builder.send(m.chat, { quoted: m });
}

// ───────────────────────── Two-player (online) Tic Tac Toe ─────────────────────────

const MARKS = ['❌', '⭕'];

function ft(title, msg) {
  const body = String(msg).split('\n').map(line => `▸ ${line}`).join('\n');
  return `╭❖✦〔 ${title} 〕✦❖\n${body}\n╰✦❖━━━━━━━━━━━━━━━`;
}

function usageText(prefix) {
  return ft('ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ', [
    `${prefix}ttt — play vs the bot (mini-app)`,
    `${prefix}ttt @friend — invite a friend (tag, number or @username)`,
    `${prefix}ttt accept [code] — accept an invite`,
    `${prefix}ttt <1-9> — send your move`,
    `${prefix}ttt quit — leave the game`,
    `${prefix}ttt classic — play vs the bot in text`
  ].join('\n'));
}

function onlineBoardText(game, prefix, extra = '') {
  const [a, b] = game.players;
  const boardLines = renderBoard(game.state.board).split('\n').map(l => `▸ ${l}`).join('\n');
  const turnP = game.players[game.turn];
  const lines = [
    '╭❖✦〔 ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ • 2 ᴘʟᴀʏᴇʀs 〕✦❖',
    `▸ ${a.name} ❌  vs  ${b.name} ⭕`,
    `▸ Code: *${game.id}*`,
    '▸',
    boardLines,
    '▸'
  ];
  if (extra) lines.push(`▸ ${extra}`);
  lines.push(`▸ Turn: ${turnP.name} ${MARKS[game.turn]} — reply ${prefix}ttt <1-9>`);
  lines.push(`▸ Leave: ${prefix}ttt quit`);
  lines.push('╰✦❖━━━━━━━━━━━━━━━');
  return lines.join('\n');
}

function endedBoardText(game, line) {
  const boardLines = renderBoard(game.state.board).split('\n').map(l => `▸ ${l}`).join('\n');
  return [
    '╭❖✦〔 ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ • 2 ᴘʟᴀʏᴇʀs 〕✦❖',
    `▸ ${game.players[0].name} ❌  vs  ${game.players[1].name} ⭕`,
    '▸',
    boardLines,
    '▸',
    `▸ ${line}`,
    '╰✦❖━━━━━━━━━━━━━━━'
  ].join('\n');
}

function gameMentions(game) {
  return game.players.map(p => p.jid);
}

async function inviteOnline(context) {
  const { client, m, prefix, botNumber } = context;
  const participants = context.participants || [];

  const resolved = await resolveTarget(client, context, { participants, order: ['mention', 'quoted', 'text'] }).catch(() => null);
  if (!resolved || !resolved.jid || !jidDigits(resolved.jid)) {
    await sendDirect(client, m.chat, usageText(prefix));
    return;
  }

  if (sameUser(resolved.jid, m.sender, participants)) {
    await sendDirect(client, m.chat, ft('ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ', `You cannot invite yourself 😂\nUse ${prefix}ttt to play the bot.`));
    return;
  }

  const running = findActive('ttt', m.sender, participants);
  if (running) {
    await sendDirect(client, m.chat, ft('ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ', `You already have a game running (code *${running.id}*).\nFinish it or send ${prefix}ttt quit first.`));
    return;
  }

  const creator = makePlayer(m.sender, participants);
  const opponent = makePlayer(resolved.jid, participants);
  const game = createGame({
    type: 'ttt',
    chat: m.chat,
    creator,
    opponent,
    state: { board: Array(9).fill(null) }
  });

  const acceptCmd = `${prefix}ttt accept ${game.id}`;
  const link = botInviteLink(botNumber, acceptCmd);
  const where = m.isGroup ? 'Both players send moves in this group.' : 'Each player sends moves in their own chat with the bot.';
  const inviteText = [
    '╭❖✦〔 ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ ɪɴᴠɪᴛᴇ 〕✦❖',
    `▸ ${creator.name} invites ${opponent.name} to a 2-player game!`,
    `▸ Code: *${game.id}*`,
    `▸ ${opponent.name} reply: ${acceptCmd}`,
    link ? `▸ Or tap to accept: ${link}` : '',
    `▸ ${creator.name} is ❌ and goes first. ${where}`,
    '╰✦❖━━━━━━━━━━━━━━━'
  ].filter(Boolean).join('\n');

  if (m.isGroup) {
    await sendDirect(client, m.chat, inviteText, [opponent.jid]);
  } else {
    const dm = [
      '╭❖✦〔 ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ ɪɴᴠɪᴛᴇ 〕✦❖',
      `▸ ${creator.name} invites you to a 2-player game!`,
      `▸ Code: *${game.id}*`,
      `▸ Reply here: ${acceptCmd}`,
      link ? `▸ Or tap to accept: ${link}` : '',
      '▸ You are ⭕ and play second. Each player sends moves in their own chat with the bot.',
      '╰✦❖━━━━━━━━━━━━━━━'
    ].filter(Boolean).join('\n');
    await sendDirect(client, opponent.jid, dm);
    await sendDirect(client, m.chat, ft('ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ', `Invite sent to ${opponent.name} (code *${game.id}*).\nWaiting for them to accept with ${acceptCmd}${link ? `\nIf the DM did not arrive, share this link: ${link}` : ''}`));
  }
}

async function acceptOnline(context, codeArg) {
  const { client, m, prefix } = context;
  const participants = context.participants || [];
  const game = findPending('ttt', m.sender, participants, codeArg || null);
  if (!game) {
    await sendDirect(client, m.chat, ft('ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ', `No pending invite found for you.\nCodes are case-insensitive. Ask your friend to invite again.`));
    return;
  }
  game.status = 'active';
  game.turn = 0;
  touch(game);
  const text = onlineBoardText(game, prefix, `${game.players[1].name} joined! ❌ = ${game.players[0].name}, ⭕ = ${game.players[1].name}.`);
  await notifyGame(client, game, text, { mentions: gameMentions(game), echoChat: m.chat });
}

async function declineOnline(context, codeArg) {
  const { client, m, prefix } = context;
  const participants = context.participants || [];
  const game = findPending('ttt', m.sender, participants, codeArg || null);
  if (!game) {
    await sendDirect(client, m.chat, ft('ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ', 'No pending invite found for you.'));
    return;
  }
  removeGame(game);
  await notifyGame(client, game, ft('ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ', `${game.players[1].name} declined the invite (code ${game.id}).`), { mentions: gameMentions(game), echoChat: m.chat });
}

// Returns true when the message belonged to an online game.
async function quitOnline(context) {
  const { client, m, prefix } = context;
  const participants = context.participants || [];
  const game = findActive('ttt', m.sender, participants);
  if (game) {
    const idx = playerIndex(game, m.sender, participants);
    const other = game.players[1 - idx];
    removeGame(game);
    const text = endedBoardText(game, `${game.players[idx].name} left the game. ${other.name} wins! 🏆`);
    await notifyGame(client, game, text, { mentions: gameMentions(game), echoChat: m.chat });
    return true;
  }
  const pending = findPendingByCreator('ttt', m.sender, participants);
  if (pending) {
    removeGame(pending);
    await sendDirect(client, m.chat, ft('ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ', `Invite ${pending.id} cancelled.`));
    return true;
  }
  return false;
}

// Returns true when the sender had an active online game on this bot.
async function onlineMove(context, pos) {
  const { client, m, prefix } = context;
  const participants = context.participants || [];
  const game = findActive('ttt', m.sender, participants);
  if (!game) return false;

  const idx = playerIndex(game, m.sender, participants);
  if (game.turn !== idx) {
    await sendDirect(client, m.chat, ft('ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ', `It is not your turn. Waiting for ${game.players[game.turn].name} ${MARKS[game.turn]}.`));
    return true;
  }

  const board = game.state.board;
  const spot = pos - 1;
  if (board[spot] !== null) {
    await sendDirect(client, m.chat, ft('ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ', `Spot ${pos} is taken. Pick another.`));
    return true;
  }

  board[spot] = idx === 0 ? 'X' : 'O';
  const winner = checkWinner(board);
  if (winner) {
    const winIdx = winner === 'X' ? 0 : 1;
    removeGame(game);
    const text = endedBoardText(game, `🎉 ${game.players[winIdx].name} (${MARKS[winIdx]}) wins!`);
    await notifyGame(client, game, text, { mentions: gameMentions(game), echoChat: m.chat });
    return true;
  }
  if (isFull(board)) {
    removeGame(game);
    await notifyGame(client, game, endedBoardText(game, "🤝 It's a draw!"), { mentions: gameMentions(game), echoChat: m.chat });
    return true;
  }

  game.turn = 1 - idx;
  touch(game);
  const note = `${game.players[idx].name} played spot ${pos}.`;
  await notifyGame(client, game, onlineBoardText(game, prefix, note), { mentions: gameMentions(game), echoChat: m.chat });
  return true;
}

// ───────────────────────────────── Plugin ─────────────────────────────────

export default {
  name: 'ttt',
  aliases: ['tictactoe', 'tttmove'],
  description: 'Tic Tac Toe: play vs the bot mini-app, or vs a friend in chat (tag or send their number)',
  run: async (context) => {
    const { client, m, args, prefix, botNumber } = context;
    const sock = client.sock || client;
    const key = m.sender;

    const input = (args[0] || '').toLowerCase();
    const arg1 = (args[1] || '').toLowerCase();

    try {
      // ── Two-player commands ──
      if (input === 'accept' || input === 'join') {
        await acceptOnline(context, arg1 || null);
        return;
      }
      if (input === 'decline' || input === 'reject') {
        await declineOnline(context, arg1 || null);
        return;
      }
      if (input === 'help' || input === 'friend' || input === '2p' || input === 'online') {
        await sendDirect(client, m.chat, usageText(prefix));
        return;
      }
      if (input === 'end' || input === 'quit' || input === 'resign') {
        if (await quitOnline(context)) return;
        // No online game: fall back to the solo text game below.
        if (!games.has(key)) {
          await sendDirect(client, m.chat, ft('ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ', 'You have no active game.'));
          return;
        }
        games.delete(key);
        await sendDirect(client, m.chat, ft('ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ', 'Game ended.'));
        return;
      }

      // ── Play vs the bot (mini-app). If it fails to render, fall through to text mode. ──
      let startClassic = input === 'classic';
      if (!input) {
        try {
          const { sendHtmlView } = await import('../../lib/WABuilder.js');
          await sendHtmlView(sock, m.chat, HTML_APP, { quoted: m });
          return;
        } catch (error) {
          console.error(`TicTacToe HTML mini-app failed, falling back to text mode: ${error.message}`);
          startClassic = true;
        }
      }

      if (startClassic) {
        const board = Array(9).fill(null);
        games.set(key, board);
        await sendBoard(sock, m, prefix, botNumber, board, 'Tap a link below or reply with a number to pick your spot.', false);
        return;
      }

      // ── One digit = a move: two-player game first, then solo text game ──
      if (/^[1-9]$/.test(input)) {
        if (await onlineMove(context, Number(input))) return;
      }

      const pos = parseInt(input, 10);
      if (!/^[1-9]$/.test(input) || isNaN(pos) || pos < 1 || pos > 9) {
        if (/^\d{1,6}$/.test(input)) {
          await sendDirect(client, m.chat, ft('ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ', `Usage:\n${prefix}ttt to play the bot\n${prefix}ttt <1-9> to play a move\n${prefix}ttt @friend to invite a friend`));
          return;
        }
        // Tag, number, @username, or a quoted message → invite that person.
        if (m.mentionedJid?.length || m.quoted?.sender || /^[@+]/.test(input) || /\d{7,}/.test(input) || input.length > 1) {
          await inviteOnline(context);
          return;
        }
        await sendDirect(client, m.chat, usageText(prefix));
        return;
      }

      const board = games.get(key);
      if (!board) {
        await sendDirect(client, m.chat, ft('ᴛɪᴄ ᴛᴀᴄ ᴛᴏᴇ', `No active game. Start one with ${prefix}ttt (vs bot) or ${prefix}ttt @friend (2 players).`));
        return;
      }

      const idx = pos - 1;
      if (board[idx] !== null) {
        await sendBoard(sock, m, prefix, botNumber, board, 'That spot is taken, pick another.', false);
        return;
      }

      board[idx] = 'X';
      let winner = checkWinner(board);

      if (winner === 'X') {
        games.delete(key);
        await sendBoard(sock, m, prefix, botNumber, board, '🎉 You win!', true);
        return;
      }
      if (isFull(board)) {
        games.delete(key);
        await sendBoard(sock, m, prefix, botNumber, board, "🤝 It's a draw!", true);
        return;
      }

      const botMove = pickBotMove(board);
      board[botMove] = 'O';
      winner = checkWinner(board);

      if (winner === 'O') {
        games.delete(key);
        await sendBoard(sock, m, prefix, botNumber, board, '💀 Bot wins!', true);
        return;
      }

      if (isFull(board)) {
        games.delete(key);
        await sendBoard(sock, m, prefix, botNumber, board, "🤝 It's a draw!", true);
        return;
      }

      games.set(key, board);
      await sendBoard(sock, m, prefix, botNumber, board, 'Your turn.', false);

    } catch (error) {
      console.error(`TicTacToe error: ${error.stack}`);
      games.delete(key);
      await sendDirect(client, m.chat, ft('ᴇƦƦᴏƦ', 'Something broke the game.')).catch(() => {});
    }
  }
};
