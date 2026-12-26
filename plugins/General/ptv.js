import { sendInteractive } from '../../lib/sendInteractive.js';

const box = (title, body) => {
    const lines = String(body).split('\n').map(l => l.startsWith('│') ? l : `▸ ${l}`).join('\n');
    return `╭❖✦〔 ${title} 〕✦❖\n${lines}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇ𝐯 ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;
};

const unwrap = (msg) => {
    if (!msg) return null;
    let inner = msg;
    for (let i = 0; i < 4; i++) {
        if (inner?.ephemeralMessage?.message) { inner = inner.ephemeralMessage.message; continue; }
        if (inner?.viewOnceMessageV2Extension?.message) { inner = inner.viewOnceMessageV2Extension.message; continue; }
        if (inner?.viewOnceMessageV2?.message) { inner = inner.viewOnceMessageV2.message; continue; }
        if (inner?.viewOnceMessage?.message) { inner = inner.viewOnceMessage.message; continue; }
        break;
    }
    return inner;
};

const pickVideo = (inner) => {
    if (!inner) return null;
    return inner.videoMessage || inner.videoMessageV2 || inner.videoMessageV1 || inner.ptvMessage || null;
};

const hasKeys = (v) => !!(v && (v.url || v.directPath || v.mediaKey));

export default {
    name: 'ptv',
    aliases: ['vnote', 'videonote', 'tonote', 'roundvideo'],
    description: 'Convert a quoted video into a WhatsApp video note (round bubble)',
    run: async (context) => {
        const { client, m, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const fail = async (text) => {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, box('VIDEO NOTE', text));
        };

        const quotedRaw = m.msg?.contextInfo?.quotedMessage || null;
        if (!m.quoted && !quotedRaw) {
            return fail(`Reply to a video to turn it into a video note.\nExample: ${prefix || '.'}ptv (replying to a video)`);
        }

        try {
            const inner = unwrap(quotedRaw);
            let videoMsg = pickVideo(inner);
            let buffer = null;

            if (videoMsg && hasKeys(videoMsg)) {
                try { buffer = await client.downloadMediaMessage(videoMsg); } catch {}
            }

            if ((!buffer || !buffer.length) && typeof m.getQuotedObj === 'function') {
                try {
                    const full = await m.getQuotedObj();
                    const fullInner = unwrap(full?.message || null);
                    const fullVideo = pickVideo(fullInner);
                    if (fullVideo && hasKeys(fullVideo)) {
                        buffer = await client.downloadMediaMessage(fullVideo);
                        videoMsg = fullVideo;
                    }
                } catch {}
            }

            if (!videoMsg) {
                return fail('That is not a video.\n▸ Reply to a normal video message with this command.');
            }
            if (!buffer || !buffer.length) {
                return fail('Could not download the video.\n▸ It may be too big or WhatsApp may have expired it.');
            }

            await client.sendMessage(m.chat, {
                video: buffer,
                ptv: true,
                mimetype: videoMsg.mimetype || 'video/mp4'
            });
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
        } catch (error) {
            console.error('[PTV]', error?.message || error);
            return fail(`Failed to make the video note.\n▸ ${String(error?.message || error).slice(0, 80)}`);
        }
    }
};
