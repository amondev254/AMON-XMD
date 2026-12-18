import { sendInteractive } from '../../lib/sendInteractive.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

function decode(s) {
    return String(s || '')
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
        .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
        .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ')
        .trim();
}

export default {
    name: 'news',
    aliases: ['headlines', 'newstoday'],
    description: 'Show latest news headlines, or search news by topic',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const topic = String(text || '').trim();
        const url = topic
            ? `https://news.google.com/rss/search?q=${encodeURIComponent(topic)}&hl=en-US&gl=US&ceid=US:en`
            : 'https://news.google.com/rss?hl=en-US&gl=US&ceid=US:en';

        try {
            const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/rss+xml, application/xml, text/xml' }, signal: AbortSignal.timeout(20000) });
            if (!res.ok) throw new Error(`News feed HTTP ${res.status}`);
            const xml = await res.text();

            const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0, 8);
            if (!items.length) throw new Error('No news found');

            const lines = items.map((it, i) => {
                const chunk = it[1];
                const rawTitle = chunk.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '';
                const source = chunk.match(/<source[^>]*>([\s\S]*?)<\/source>/i)?.[1] || '';
                let title = decode(rawTitle);
                if (source) {
                    const s = decode(source);
                    if (title.endsWith(` - ${s}`)) title = title.slice(0, -(s.length + 3)).trim();
                }
                return `▸ ${i + 1}. ${title}${source ? ` — ${decode(source)}` : ''}`;
            }).join('\n');

            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('ɴᴇᴡꜱ', `${topic ? `🔎 Topic: ${topic}` : '🌍 Top headlines'}\n▸\n${lines}\n▸\n▸ Search a topic: ${prefix}news <topic>`));
        } catch (e) {
            console.error('news error:', e);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('ɴᴇᴡꜱ', `Could not fetch news.\n▸ ${e.message}`));
        }
    }
};
