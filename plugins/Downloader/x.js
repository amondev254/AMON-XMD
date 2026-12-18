import { sendInteractive } from '../../lib/sendInteractive.js';
import { nexrayGet, dlDownload, resolveTwitter } from '../../lib/downloaderChain.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;

function qualityScore(item) {
    const label = String(item?.resolusi || item?.quality || item?.name || item?.label || item?.type || '');
    const m = label.match(/(\d{3,4})/);
    return m ? Number(m[1]) : (/hd|high/i.test(label) ? 720 : /sd|low/i.test(label) ? 360 : 480);
}

export default {
    name: 'x',
    aliases: ['xdl', 'xdown', 'xvid'],
    description: 'Download X (Twitter) video and pick the quality (hd, sd or a number like 720)',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const raw = String(text || '').trim();
        const match = raw.match(/https?:\/\/\S+/i);
        if (!match) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('x ᴅʟ', `Give me an X/Twitter link.\n▸ Example: ${prefix}x https://x.com/user/status/123\n▸ Pick quality: ${prefix}x https://x.com/... 720\n▸ Quality values: hd, sd, 720, 480, 360`));
        }
        const url = match[0].replace(/[)\]>.,]+$/, '');
        if (!/twitter\.com|x\.com|t\.co/i.test(url)) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('x ᴅʟ', "That's not an X/Twitter link."));
        }

        const qualityArg = raw.replace(match[0], '').trim().toLowerCase();
        const want = qualityArg.replace(/p$/, '');

        try {
            let chosen = null;
            let titleText = 'Twitter/X Video';
            const labels = [];

            try {
                const r = await nexrayGet('/downloader/twitter', { url }, 60000);
                titleText = r?.title || titleText;
                const rawList = Array.isArray(r?.download_url) ? r.download_url
                    : Array.isArray(r?.downloads) ? r.downloads
                    : Array.isArray(r?.media) ? r.media
                    : Array.isArray(r?.urls) ? r.urls
                    : (r?.url ? [{ url: r.url }] : []);
                const list = rawList
                    .map(item => (typeof item === 'string' ? { url: item } : item))
                    .map(item => ({ ...item, link: item.url || item.download_url || item.link || '' }))
                    .filter(item => item.link && /^https?:\/\//i.test(item.link));

                if (list.length) {
                    list.forEach(item => {
                        const label = String(item.resolusi || item.quality || item.name || item.label || item.type || '').trim() || `${qualityScore(item)}p`;
                        labels.push(label);
                    });
                    if (want === 'sd' || want === 'low') {
                        chosen = [...list].sort((a, b) => qualityScore(a) - qualityScore(b))[0];
                    } else if (want === 'hd' || want === 'high' || !want) {
                        chosen = [...list].sort((a, b) => qualityScore(b) - qualityScore(a))[0];
                    } else {
                        chosen = list.find(item => {
                            const label = String(item.resolusi || item.quality || item.name || item.label || '');
                            return label.includes(want) || String(qualityScore(item)) === want;
                        }) || [...list].sort((a, b) => qualityScore(b) - qualityScore(a))[0];
                    }
                }
            } catch {}

            let buf;
            let qualityLabel = '';
            if (chosen) {
                buf = await dlDownload(chosen.link);
                qualityLabel = String(chosen.resolusi || chosen.quality || chosen.name || chosen.label || chosen.type || `${qualityScore(chosen)}p`);
            } else {
                const media = await resolveTwitter(url);
                buf = await dlDownload(media.link);
                titleText = media.title || titleText;
                qualityLabel = media.quality || 'HD';
            }

            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            const available = labels.length ? `\n▸ Available: ${labels.join(', ')}` : '';
            await client.sendMessage(m.chat, {
                video: buf,
                mimetype: 'video/mp4',
                caption: fmt('x ᴅʟ', `${String(titleText).slice(0, 90)}\n▸ 🎞️ Quality: ${qualityLabel}${available}`)
            });
        } catch (e) {
            console.error('xdl error:', e);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('x ᴅʟ', `Download failed. The post may be private or deleted.\n▸ ${e.message}`));
        }
    }
};
