import fs from 'fs';
import path from 'path';
import { tmpdir } from 'os';
import { exec } from 'child_process';
import { sendInteractive } from '../../lib/sendInteractive.js';
import { dlFetchJson, dlDownload } from '../../lib/downloaderChain.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;

function findPost(data) {
    const arr = Array.isArray(data) ? data : [data];
    for (const item of arr) {
        const children = item?.data?.children || item?.children;
        if (Array.isArray(children)) {
            const post = children.map(c => c?.data).find(d => d && d.id && (d.title !== undefined || d.selftext !== undefined || d.url !== undefined));
            if (post) return post;
        }
    }
    return null;
}

async function fetchPost(jsonUrl) {
    const variants = [
        jsonUrl,
        jsonUrl.replace('://www.reddit.com', '://old.reddit.com'),
        jsonUrl.replace('://www.reddit.com', '://api.reddit.com')
    ];
    const errors = [];
    for (const u of variants) {
        try {
            const d = await dlFetchJson(u, { timeout: 45000 });
            const post = findPost(d);
            if (post) return post;
            errors.push('no post data');
        } catch (e) {
            errors.push(e.message);
        }
    }
    throw new Error(errors[0] || 'Reddit fetch failed');
}

async function mergeAudio(videoBuf, audioUrl) {
    const stamp = Date.now();
    const dir = tmpdir();
    const vPath = path.join(dir, `rdt_v_${stamp}.mp4`);
    const aPath = path.join(dir, `rdt_a_${stamp}.mp4`);
    const oPath = path.join(dir, `rdt_o_${stamp}.mp4`);
    let ffmpeg = 'ffmpeg';
    try {
        const mod = await import('@ffmpeg-installer/ffmpeg');
        ffmpeg = mod.default?.path || mod.path || ffmpeg;
    } catch {}
    try {
        const aBuf = await dlDownload(audioUrl, { minBytes: 1000 });
        fs.writeFileSync(vPath, videoBuf);
        fs.writeFileSync(aPath, aBuf);
        await new Promise((resolve, reject) => exec(
            `"${ffmpeg}" -y -i "${vPath}" -i "${aPath}" -c:v copy -c:a aac -shortest "${oPath}"`,
            { timeout: 120000 },
            (err) => (err ? reject(err) : resolve())
        ));
        const out = fs.readFileSync(oPath);
        return out.length > 1000 ? out : videoBuf;
    } catch {
        return videoBuf;
    } finally {
        for (const p of [vPath, aPath, oPath]) {
            try { fs.unlinkSync(p); } catch {}
        }
    }
}

export default {
    name: 'reddit',
    aliases: ['redditdl', 'rdl', 'rdt'],
    description: 'Download video or image from a Reddit post link',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const match = String(text || '').match(/https?:\/\/\S+/i);
        if (!match) {
            return sendInteractive(client, m, fmt('ʀᴇᴅᴅɪᴛ', `Give me a Reddit post link.\n▸ Example: ${prefix}reddit https://www.reddit.com/r/aww/comments/xxxx`));
        }
        let url = match[0].replace(/[)\]>.,]+$/, '');
        if (!/reddit\.com|redd\.it/i.test(url)) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ʀᴇᴅᴅɪᴛ', "That's not a Reddit link."));
        }

        try {
            if (/v\.redd\.it\//i.test(url)) {
                const base = url.replace(/\/+$/, '').replace(/\.mp4$/i, '');
                let buf = null;
                for (const q of ['DASH_720', 'DASH_480', 'DASH_360', 'DASH_240']) {
                    try {
                        buf = await dlDownload(`${base}/${q}.mp4`, { minBytes: 5000 });
                        break;
                    } catch {}
                }
                if (!buf) throw new Error('No video found on this Reddit link');
                await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                return await client.sendMessage(m.chat, { video: buf, mimetype: 'video/mp4', caption: fmt('ʀᴇᴅᴅɪᴛ', 'Reddit video') });
            }

            if (/redd\.it\//i.test(url)) {
                try {
                    const res = await fetch(url, {
                        redirect: 'follow',
                        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36' },
                        signal: AbortSignal.timeout(20000)
                    });
                    if (res.url && /reddit\.com/i.test(res.url)) url = res.url;
                    else throw new Error('no redirect');
                } catch {
                    throw new Error('Short redd.it link did not open. Use the full reddit.com link.');
                }
            }

            const jsonUrl = url.split('?')[0].replace(/\/+$/, '') + '.json?raw_json=1';
            const post = await fetchPost(jsonUrl);
            const title = String(post.title || 'Reddit Post').slice(0, 120);

            if (post.is_gallery && post.media_metadata) {
                const ids = post.gallery_data?.items?.map(i => i.media_id) || Object.keys(post.media_metadata);
                let sent = 0;
                for (const id of ids.slice(0, 5)) {
                    const meta = post.media_metadata[id];
                    if (!meta) continue;
                    const mp4 = meta.s?.mp4 || '';
                    let img = meta.s?.u || meta.s?.gif || '';
                    try {
                        if (mp4) {
                            const buf = await dlDownload(mp4.replace(/&amp;/g, '&'), { minBytes: 1000 });
                            await client.sendMessage(m.chat, { video: buf, gifPlayback: true, mimetype: 'video/mp4', caption: sent === 0 ? fmt('ʀᴇᴅᴅɪᴛ', title) : undefined });
                        } else if (img) {
                            img = img.replace(/&amp;/g, '&');
                            const buf = await dlDownload(img, { minBytes: 500 });
                            await client.sendMessage(m.chat, { image: buf, caption: sent === 0 ? fmt('ʀᴇᴅᴅɪᴛ', title) : undefined });
                        } else {
                            continue;
                        }
                        sent++;
                    } catch {}
                }
                if (!sent) throw new Error('No images found in this gallery');
                await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                return;
            }

            const videoUrl = post.secure_media?.reddit_video?.fallback_url
                || post.media?.reddit_video?.fallback_url
                || post.preview?.reddit_video_preview?.fallback_url
                || '';

            if (videoUrl) {
                let buf = await dlDownload(videoUrl.replace(/&amp;/g, '&'));
                const audioUrl = videoUrl.replace(/DASH_\d+\.mp4/i, 'DASH_audio.mp4').replace(/&amp;/g, '&');
                if (audioUrl !== videoUrl) buf = await mergeAudio(buf, audioUrl);
                await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                return await client.sendMessage(m.chat, { video: buf, mimetype: 'video/mp4', caption: fmt('ʀᴇᴅᴅɪᴛ', title) });
            }

            const imgUrl = String(post.url_overridden_by_dest || post.url || '').replace(/&amp;/g, '&');
            if (/\.(jpe?g|png|webp)(\?|$)/i.test(imgUrl)) {
                const buf = await dlDownload(imgUrl, { minBytes: 500 });
                await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                return await client.sendMessage(m.chat, { image: buf, caption: fmt('ʀᴇᴅᴅɪᴛ', title) });
            }
            if (/\.gif(\?|$)/i.test(imgUrl)) {
                const buf = await dlDownload(imgUrl, { minBytes: 500 });
                await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                return await client.sendMessage(m.chat, { image: buf, caption: fmt('ʀᴇᴅᴅɪᴛ', title) });
            }

            throw new Error('This post has no downloadable image or video');
        } catch (e) {
            console.error('reddit error:', e);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ʀᴇᴅᴅɪᴛ', `Failed: ${e.message}`));
        }
    }
};
