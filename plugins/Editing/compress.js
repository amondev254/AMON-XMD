import sharp from 'sharp';
import { sendInteractive } from '../../lib/sendInteractive.js';
import { getImageInput } from '../../lib/imageInput.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀ᴍᴏɴ-𝐗ᴍᴅ`;

function sizeLabel(bytes) {
    if (!bytes) return '0 KB';
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default {
    name: 'compress',
    aliases: ['compressimg', 'compressimage', 'tinyimg'],
    description: 'Compress an image to a smaller JPG file',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const nums = String(text || '').match(/\d+/g);
        let quality = 60;
        if (nums && nums.length && nums[0].length <= 3) {
            const q = parseInt(nums[0], 10);
            if (q >= 1 && q <= 100) quality = q;
        }

        try {
            const img = await getImageInput(context);
            if (!img) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, fmt('ᴄᴏᴍᴘʀᴇꜱꜱ', `Reply to an image or give an image link.\n▸ Example: ${prefix}compress\n▸ Example: ${prefix}compress 40 (lower quality = smaller file)`));
            }

            const before = img.buffer.length;
            const out = await sharp(img.buffer).rotate().flatten({ background: '#ffffff' }).jpeg({ quality, mozjpeg: true }).toBuffer();
            const after = out.length;
            const saved = before > 0 ? Math.max(0, Math.round((1 - after / before) * 100)) : 0;

            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            await client.sendMessage(m.chat, {
                image: out,
                caption: fmt('ᴄᴏᴍᴘʀᴇꜱꜱ', `Image compressed.\n▸ Quality: ${quality}%\n▸ Before: ${sizeLabel(before)}\n▸ After: ${sizeLabel(after)}\n▸ Saved: ${saved}%`)
            });
        } catch (e) {
            console.error('compress error:', e);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('ᴄᴏᴍᴘʀᴇꜱꜱ', `Compress failed: ${e.message}`));
        }
    }
};
