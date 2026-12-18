import sharp from 'sharp';
import { sendInteractive } from '../../lib/sendInteractive.js';
import { getImageInput } from '../../lib/imageInput.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀ᴍᴏɴ-𝐗ᴍᴅ`;

export default {
    name: 'resize',
    aliases: ['resizeimg', 'resizeimage', 'scale'],
    description: 'Resize an image to given width and height',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const input = String(text || '').trim();
        const size = input.match(/(\d{2,4})\s*[x×]\s*(\d{2,4})/i);
        const single = !size ? input.match(/\b(\d{2,4})\b/) : null;

        if (!size && !single) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ʀᴇꜱɪᴢᴇ', `Reply to an image with a size.\n▸ Example: ${prefix}resize 800x600\n▸ Example: ${prefix}resize 512 (width only)\n▸ Example: ${prefix}resize 800x600 https://example.com/pic.jpg`));
        }

        const width = size ? parseInt(size[1], 10) : parseInt(single[1], 10);
        const height = size ? parseInt(size[2], 10) : null;
        if (width < 16 || width > 8000 || (height && (height < 16 || height > 8000))) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ʀᴇꜱɪᴢᴇ', 'Size must be between 16 and 8000. Example: ' + prefix + 'resize 800x600'));
        }

        try {
            const img = await getImageInput(context);
            if (!img) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, fmt('ʀᴇꜱɪᴢᴇ', `Reply to an image or give an image link.\n▸ Example: ${prefix}resize 800x600`));
            }

            const original = await sharp(img.buffer).metadata();
            const out = await sharp(img.buffer)
                .resize({ width, height: height || undefined, fit: 'inside', withoutEnlargement: false })
                .png()
                .toBuffer();
            const resultMeta = await sharp(out).metadata();

            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            await client.sendMessage(m.chat, {
                image: out,
                caption: fmt('ʀᴇꜱɪᴢᴇ', `Image resized.\n▸ Before: ${original.width || '?'}x${original.height || '?'}\n▸ After: ${resultMeta.width}x${resultMeta.height}`)
            });
        } catch (e) {
            console.error('resize error:', e);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('ʀᴇꜱɪᴢᴇ', `Resize failed: ${e.message}`));
        }
    }
};
