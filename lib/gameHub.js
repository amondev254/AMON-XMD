// Shared two-player game hub for Tic Tac Toe and Chess.
// Keeps one game per invite code, so two people on different phones can play
// through the bot. Games are saved to a small JSON file (best effort) so they
// survive a restart when the host keeps its disk.

import fs from 'fs';
import path from 'path';

const DATA_FILE = path.resolve('./game_data.json');
const MAX_GAME_AGE = 24 * 60 * 60 * 1000;
const MAX_GAMES = 300;
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const games = new Map();
let loaded = false;
let saveTimer = null;

function load() {
  if (loaded) return;
  loaded = true;
  try {
    if (!fs.existsSync(DATA_FILE)) return;
    const raw = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    const now = Date.now();
    for (const g of raw.games || []) {
      if (g && g.id && now - (g.updatedAt || g.createdAt || 0) < MAX_GAME_AGE) games.set(g.id, g);
    }
  } catch {}
}

function prune() {
  const now = Date.now();
  for (const [id, g] of games) {
    if (now - (g.updatedAt || g.createdAt || 0) > MAX_GAME_AGE) games.delete(id);
  }
  if (games.size > MAX_GAMES) {
    const sorted = [...games.values()].sort((a, b) => (a.updatedAt || 0) - (b.updatedAt || 0));
    while (sorted.length > MAX_GAMES) {
      const g = sorted.shift();
      games.delete(g.id);
    }
  }
}

function persist() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    try {
      prune();
      fs.writeFileSync(DATA_FILE, JSON.stringify({ games: [...games.values()] }));
    } catch {}
  }, 300);
  if (typeof saveTimer.unref === 'function') saveTimer.unref();
}

export function jidDigits(jid) {
  return String(jid || '').split('@')[0].split(':')[0].replace(/\D/g, '');
}

function isLid(jid) {
  return String(jid || '').endsWith('@lid');
}

export function normJid(jid) {
  const d = jidDigits(jid);
  if (!d) return '';
  return isLid(jid) ? `${d}@lid` : `${d}@s.whatsapp.net`;
}

// JID that works for a DM or mention.
export function actionableJid(jid) {
  const d = jidDigits(jid);
  if (!d) return '';
  if (isLid(jid)) {
    const cached = globalThis.lidPhoneCache && globalThis.lidPhoneCache.get(d);
    if (cached) return `${jidDigits(cached)}@s.whatsapp.net`;
    return `${d}@lid`;
  }
  return `${d}@s.whatsapp.net`;
}

// All known forms of one person: phone JID and LID JID when both are known.
export function jidVariants(jid, participants = []) {
  const out = new Set();
  const add = (j) => {
    const n = normJid(j);
    if (n) out.add(n);
  };
  add(jid);
  const raw = String(jid || '');
  const num = jidDigits(raw);
  if (!num) return out;
  if (isLid(raw)) {
    const cached = globalThis.lidPhoneCache && globalThis.lidPhoneCache.get(num);
    if (cached) add(String(cached));
  }
  for (const p of participants || []) {
    if (!p) continue;
    const ids = [p.id, p.jid, p.lid, p.phoneNumber, p.phone_number, p.pn].filter(Boolean).map(String);
    if (ids.some((x) => jidDigits(x) === num)) {
      ids.forEach(add);
    }
  }
  return out;
}

export function sameUser(a, b, participants = []) {
  if (!a || !b) return false;
  const va = jidVariants(a, participants);
  const vb = jidVariants(b, participants);
  for (const x of va) if (vb.has(x)) return true;
  return false;
}

function genCode() {
  for (let tries = 0; tries < 100; tries++) {
    let code = '';
    for (let i = 0; i < 4; i++) code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    if (!games.has(code)) return code;
  }
  return String(Date.now()).slice(-5);
}

export function makePlayer(jid, participants = []) {
  const clean = actionableJid(jid) || String(jid || '');
  return { jid: clean, name: `@${jidDigits(clean) || clean}` };
}

export function getGame(code) {
  load();
  return games.get(String(code || '').trim().toUpperCase()) || null;
}

export function findPending(type, sender, participants = [], code = null) {
  load();
  prune();
  if (code) {
    const g = games.get(String(code).trim().toUpperCase());
    if (!g || g.type !== type || g.status !== 'pending') return null;
    if (!sameUser(g.players[1].jid, sender, participants)) return null;
    return g;
  }
  let best = null;
  for (const g of games.values()) {
    if (g.type !== type || g.status !== 'pending') continue;
    if (!sameUser(g.players[1].jid, sender, participants)) continue;
    if (!best || (g.createdAt || 0) > (best.createdAt || 0)) best = g;
  }
  return best;
}

export function findPendingByCreator(type, sender, participants = []) {
  load();
  prune();
  let best = null;
  for (const g of games.values()) {
    if (g.type !== type || g.status !== 'pending') continue;
    if (!sameUser(g.players[0].jid, sender, participants)) continue;
    if (!best || (g.createdAt || 0) > (best.createdAt || 0)) best = g;
  }
  return best;
}

export function findActive(type, sender, participants = []) {
  load();
  prune();
  let best = null;
  for (const g of games.values()) {
    if (g.type !== type || g.status !== 'active') continue;
    if (!g.players.some((p) => sameUser(p.jid, sender, participants))) continue;
    if (!best || (g.updatedAt || 0) > (best.updatedAt || 0)) best = g;
  }
  return best;
}

export function createGame({ type, chat, creator, opponent, state }) {
  load();
  prune();
  // One open invite per player and game type. A newer invite replaces the old one.
  for (const [id, g] of games) {
    if (g.type === type && g.status === 'pending' && sameUser(g.players[0].jid, creator.jid)) games.delete(id);
  }
  const code = genCode();
  const game = {
    id: code,
    type,
    chat,
    isGroup: String(chat || '').endsWith('@g.us'),
    players: [creator, opponent],
    status: 'pending',
    turn: 0,
    state,
    result: null,
    history: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  games.set(code, game);
  persist();
  return game;
}

export function touch(game) {
  game.updatedAt = Date.now();
  persist();
}

export function removeGame(game) {
  if (!game) return;
  games.delete(game.id);
  persist();
}

export function playerIndex(game, sender, participants = []) {
  for (let i = 0; i < game.players.length; i++) {
    if (sameUser(game.players[i].jid, sender, participants)) return i;
  }
  return -1;
}

function deliverJid(jid) {
  const clean = actionableJid(jid) || String(jid || '');
  return clean;
}

// Send one message to the game table.
// Group table: one message in the group (with mentions).
// DM table: one message to each player's chat with the bot.
// echoChat also gets a copy when it is not already part of the table.
export async function notifyGame(client, game, text, { mentions = [], echoChat } = {}) {
  const targets = [];
  const add = (jid) => {
    if (jid && !targets.includes(jid)) targets.push(jid);
  };
  if (game.isGroup) add(game.chat);
  else game.players.forEach((p) => add(deliverJid(p.jid)));
  if (echoChat) add(echoChat);

  for (const jid of targets) {
    const payload = { text };
    if (String(jid).endsWith('@g.us') && mentions.length) payload.mentions = mentions;
    try {
      await client.sendMessage(jid, payload);
    } catch (e) {
      console.error(`[gameHub] send failed for ${jid}: ${e.message}`);
    }
  }
}

export async function sendDirect(client, chat, text, mentions = []) {
  const payload = { text };
  if (String(chat || '').endsWith('@g.us') && mentions.length) payload.mentions = mentions;
  try {
    await client.sendMessage(chat, payload);
  } catch (e) {
    console.error(`[gameHub] direct send failed: ${e.message}`);
  }
}

export function botInviteLink(botNumber, command) {
  const d = jidDigits(botNumber);
  if (!d) return '';
  return `https://wa.me/${d}?text=${encodeURIComponent(command)}`;
}

export function loadAllGames() {
  load();
  prune();
  return [...games.values()];
}
