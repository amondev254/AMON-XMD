import sharp from 'sharp';
import { sendInteractive } from '../../lib/sendInteractive.js';
import { getImageInput } from '../../lib/imageInput.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀𝐦ᴏɴ 𝐃ᴇᴠ ・ 𝐀ᴍᴏɴ-𝐗ᴍᴅ`;

export default {
    name: 'blur',
    aliases: ['blurimg', 'blurimage'],
    description: 'Blur an image (reply to image or give an image link)',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const nums = String(text || '').match(/\d+(\.\d+)?/g);
        if (nums && nums.length > 1) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ʙʟᴜʀ', 'Send an image link only, no other numbers.\n▸ Reply to an image with: ' + prefix + 'blur\n▸ Or: ' + prefix + 'blur 1-100'));
        }
        const strengthRaw = nums ? parseFloat(nums[0]) : NaN;
        const sigma = Number.isFinite(strengthRaw) ? Math.min(Math.max(strengthRaw, 1), 100) : 12;

        try {
            const img = await getImageInput(context);
            if (!img) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, fmt('ʙʟᴜʀ', `Reply to an image or give an image link.\n▸ Example: ${prefix}blur\n▸ Example: ${prefix}blur 25 (stronger blur)\n▸ Example: ${prefix}blur https://example.com/pic.jpg`));
            }

            const meta = await sharp(img.buffer).metadata();
            const out = await sharp(img.buffer).blur(sigma).png().toBuffer();
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            await client.sendMessage(m.chat, {
                image: out,
                caption: fmt('ʙʟᴜʀ', `Image blurred.\n▸ Strength: ${sigma}\n▸ Size: ${meta.width || '?'}x${meta.height || '?'}\n▸ Source: ${img.source}`)
            });
        } catch (e) {
            console.error('blur error:', e);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('ʙʟᴜʀ', `Blur failed: ${e.message}`));
        }
    }
};
