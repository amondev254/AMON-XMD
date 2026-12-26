import { commands, aliases } from '../handlers/commandHandler.js';

const _cooldown = new Map();
const COOLDOWN_MS = 4000;
const MAX_RESULTS = 3;

function _lev(a, b) {
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) d[i][0] = i;
    for (let j = 0; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
                d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
            }
        }
    }
    return d[m][n];
}

function _findSuggestions(input, prefix, commandsMap, aliasesMap) {
    const q = String(input || '').toLowerCase();
    if (!q) return [];
    const best = new Map();

    const consider = (canonical, target) => {
        const t = String(target).toLowerCase();
        if (!t) return;
        const dist = _lev(q, t);
        const maxLen = Math.max(q.length, t.length);
        const threshold = maxLen <= 4 ? 1 : maxLen <= 8 ? 2 : 3;
        let score = dist;
        if ((q.length >= 3 || t.length >= 3) && (t.startsWith(q) || q.startsWith(t))) {
            score = Math.min(score, 0.5);
        }
        if (dist > threshold && score > 0.5) return;
        const prev = best.get(canonical);
        if (prev === undefined || score < prev) best.set(canonical, score);
    };

    for (const name of Object.keys(commandsMap)) consider(name, name);
    for (const [alias, target] of Object.entries(aliasesMap)) {
        if (!commandsMap[target]) continue;
        consider(target, alias);
    }

    return [...best.entries()]
        .sort((a, b) => a[1] - b[1] || a[0].length - b[0].length)
        .slice(0, MAX_RESULTS)
        .map(([name]) => `${prefix}${name}`);
}

export default async (client, m, { commandName, prefix } = {}) => {
    try {
        if (!m?.message && !m?.key) return false;
        const typed = String(commandName || '').toLowerCase();
        const usedPrefix = prefix || '';
        if (!typed) return false;

        const key = m.chat || m.sender || '';
        const now = Date.now();
        const last = _cooldown.get(key) || 0;
        if (now - last < COOLDOWN_MS) return false;

        const suggestions = _findSuggestions(typed, usedPrefix, commands, aliases);
        if (suggestions.length === 0) return false;

        _cooldown.set(key, now);
        if (_cooldown.size > 500) _cooldown.delete(_cooldown.keys().next().value);

        const lines = suggestions.map(s => `▸ ▸ ${s}`).join('\n');
        const text = `╭❖✦〔 ᴅɪᴅ ʏᴏᴜ ᴍᴇᴀɴ? 〕✦❖\n▸ You can't crum my cmds 😂😂🧐\n▸\n▸ Did you mean:\n${lines}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;
        await client.sendMessage(m.chat, { text }, { quoted: m }).catch(() => {});
        return true;
    } catch (e) {
        return false;
    }
};

export { _findSuggestions, _lev };
