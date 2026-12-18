import { sendInteractive } from '../../lib/sendInteractive.js';
import { dlDownload } from '../../lib/downloaderChain.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

function cleanUrl(u) {
    return String(u || '').replace(/\\u0026/g, '&').replace(/\\\//g, '/').replace(/&amp;/g, '&');
}

export default {
    name: 'linkedin',
    aliases: ['linkedindl', 'lkindl', 'lkin'],
    description: 'Download a video from a public LinkedIn post link',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const match = String(text || '').match(/https?:\/\/\S+/i);
        if (!match) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ʟɪɴᴋᴇᴅɪɴ', `Give me a LinkedIn post link.\n▸ Example: ${prefix}linkedin https://www.linkedin.com/posts/...`));
        }
        const url = match[0].replace(/[)\]>.,]+$/, '');
        if (!/linkedin\.com/i.test(url)) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ʟɪɴᴋᴇᴅɪɴ', "That's not a LinkedIn link."));
        }

        try {
            const res = await fetch(url, {
                headers: { 'User-Agent': UA, Accept: 'text/html,application/xhtml+xml', 'Accept-Language': 'en-US,en;q=0.9' },
                signal: AbortSignal.timeout(30000)
            });
            if (!res.ok) throw new Error(`LinkedIn page HTTP ${res.status}`);
            const html = await res.text();

            const candidates = [];
            const push = (u) => {
                u = cleanUrl(u);
                if (u && /^https?:\/\//i.test(u) && /\.mp4/i.test(u) && !candidates.includes(u)) candidates.push(u);
            };

            for (const m1 of html.matchAll(/<meta[^>]+property=["']og:video(?::secure_url)?["'][^>]+content=["']([^"']+)["']/gi)) push(m1[1]);
            for (const m1 of html.matchAll(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:video(?::secure_url)?["']/gi)) push(m1[1]);
            for (const m1 of html.matchAll(/"contentUrl"\s*:\s*"([^"]+)"/gi)) push(m1[1]);
            for (const m1 of html.matchAll(/"videoUrl"\s*:\s*"([^"]+)"/gi)) push(m1[1]);
            for (const m1 of html.matchAll(/https:\/\/dms\.licdn\.com\/[^"'\s\\<>]+/gi)) {
                const u = cleanUrl(m1[0]);
                if (/\.mp4/i.test(u) || /videoplayback/i.test(u)) push(u);
            }

            if (!candidates.length) {
                throw new Error('No public video found. The post may be private or need a login.');
            }

            let buf = null;
            let used = '';
            for (const link of candidates.slice(0, 4)) {
                try {
                    buf = await dlDownload(link, { minBytes: 5000, headers: { Referer: 'https://www.linkedin.com/' } });
                    used = link;
                    break;
                } catch {}
            }
            if (!buf) throw new Error('Could not download the LinkedIn video');

            const title = (html.match(/<meta property="og:title" content="([^"]+)"/i)?.[1] || 'LinkedIn Video').slice(0, 100);
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            await client.sendMessage(m.chat, {
                video: buf,
                mimetype: 'video/mp4',
                caption: fmt('ʟɪɴᴋᴇᴅɪɴ', `${title}`)
            });
        } catch (e) {
            console.error('linkedin error:', e);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('ʟɪɴᴋᴇᴅɪɴ', `Failed: ${e.message}`));
        }
    }
};
