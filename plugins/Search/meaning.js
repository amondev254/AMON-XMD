import { sendInteractive } from '../../lib/sendInteractive.js';
import { dlFetchJson } from '../../lib/downloaderChain.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;
const POS = { n: 'noun', v: 'verb', adj: 'adjective', adv: 'adverb', u: 'other' };
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

async function fromDatamuse(word) {
    const res = await fetch(`https://api.datamuse.com/words?sp=${encodeURIComponent(word)}&md=d&max=1`, {
        headers: { 'User-Agent': UA, Accept: 'application/json' },
        signal: AbortSignal.timeout(15000)
    });
    if (!res.ok) throw new Error(`datamuse HTTP ${res.status}`);
    const data = await res.json();
    const item = Array.isArray(data) ? data[0] : null;
    const defs = (item?.defs || []).map(d => {
        const [tag, ...rest] = String(d).split('\t');
        return { pos: POS[tag] || '', text: rest.join(' ').trim() };
    }).filter(d => d.text);
    if (!defs.length) throw new Error('no meaning found');
    return { word: item.word || word, phonetic: '', defs };
}

async function fromDictionaryApi(word) {
    const data = await dlFetchJson(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`, { timeout: 15000 });
    const entry = Array.isArray(data) ? data[0] : data;
    if (!entry) throw new Error('no meaning found');
    const defs = [];
    for (const meaning of entry.meanings || []) {
        for (const d of (meaning.definitions || []).slice(0, 2)) {
            if (d?.definition) defs.push({ pos: meaning.partOfSpeech || '', text: d.definition });
        }
    }
    if (!defs.length) throw new Error('no meaning found');
    return { word: entry.word || word, phonetic: entry.phonetic || '', defs };
}

export default {
    name: 'meaning',
    aliases: ['define', 'definition', 'dictionary', 'dict'],
    description: 'Show the dictionary meaning of a word',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const word = String(text || '').trim().split(/\s+/)[0]?.replace(/[^a-zA-Z'-]/g, '') || '';
        if (!word) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ᴍᴇᴀɴɪɴɢ', `Give me an English word.\n▸ Example: ${prefix}meaning serendipity`));
        }

        try {
            let result;
            try {
                result = await fromDatamuse(word);
            } catch {
                result = await fromDictionaryApi(word);
            }
            const lines = result.defs.slice(0, 6).map((d, i) => `▸ ${i + 1}. ${d.pos ? `(${d.pos}) ` : ''}${d.text}`).join('\n');
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('ᴍᴇᴀɴɪɴɢ', `📖 *${result.word}*${result.phonetic ? ` ${result.phonetic}` : ''}\n▸\n${lines}`));
        } catch (e) {
            console.error('meaning error:', e);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('ᴍᴇᴀɴɪɴɢ', `Could not find "${word}". Check the spelling.`));
        }
    }
};
