import { sendInteractive } from '../../lib/sendInteractive.js';
import { resolveYoutubeAudio, dlDownload } from '../../lib/downloaderChain.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

function decodeEntities(s) {
    return String(s || '')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#0?39;|&apos;/g, "'")
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>');
}

export default {
    name: 'audiomack',
    aliases: ['audiomackdl', 'amdl', 'audiomackmusic'],
    description: 'Download a song from an Audiomack link',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const match = String(text || '').match(/https?:\/\/\S+/i);
        if (!match) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ᴀᴜᴅɪᴏᴍᴀᴄᴋ', `Give me an Audiomack song link.\n▸ Example: ${prefix}audiomack https://audiomack.com/artist/song/name`));
        }
        const url = match[0].replace(/[)\]>.,]+$/, '');
        if (!/audiomack\.com/i.test(url)) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ᴀᴜᴅɪᴏᴍᴀᴄᴋ', "That's not an Audiomack link."));
        }

        try {
            const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'text/html' }, signal: AbortSignal.timeout(25000) });
            if (!res.ok) throw new Error(`Audiomack page HTTP ${res.status}`);
            const html = await res.text();

            let title = (html.match(/<meta property="og:title" content="([^"]+)"/i)?.[1]
                || html.match(/<title>([^<]+)/i)?.[1]
                || 'Audiomack Song');
            title = decodeEntities(title).replace(/\s*[|:-]\s*Listen on Audiomack.*$/i, '').replace(/\s+by\s+.*$/i, '').trim();

            const ldMatch = html.match(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/i);
            let artist = '';
            if (ldMatch) {
                try {
                    const ld = JSON.parse(ldMatch[1]);
                    const item = Array.isArray(ld) ? ld[0] : ld;
                    title = item?.name || title;
                    artist = item?.byArtist?.name || '';
                } catch {}
            }
            if (!artist) {
                const artistM = html.match(/<meta property="og:description" content="([^"]+)"/i);
                artist = '';
            }

            const media = await resolveYoutubeAudio(`${artist} ${title}`.trim());
            const buf = await dlDownload(media.link, { headers: media.referer ? { Referer: media.referer } : {} });
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            await client.sendMessage(m.chat, {
                audio: buf,
                mimetype: 'audio/mpeg',
                fileName: `${title.replace(/[^\w\s-]/g, '').slice(0, 60) || 'audiomack'}.mp3`,
                caption: fmt('ᴀᴜᴅɪᴏᴍᴀᴄᴋ', `🎵 ${title}${artist ? `\n▸ 👤 ${artist}` : ''}\n▸ Source: YouTube audio fallback`)
            });
        } catch (e) {
            console.error('audiomack error:', e);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('ᴀᴜᴅɪᴏᴍᴀᴄᴋ', `Failed: ${e.message}`));
        }
    }
};
