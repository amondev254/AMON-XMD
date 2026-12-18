import { dlDownload } from './downloaderChain.js';

// Get an image buffer from a quoted image or from an image link in the text.
export async function getImageInput(context) {
    const { m, text } = context;
    const quoted = m.quoted;
    if (quoted && /image/.test(quoted.mimetype || '')) {
        const buffer = await quoted.download();
        if (buffer && buffer.length) return { buffer, source: 'quoted image' };
    }
    const match = String(text || '').match(/https?:\/\/\S+/i);
    if (match) {
        const url = match[0].replace(/[)\]>.,]+$/, '');
        const buffer = await dlDownload(url, { minBytes: 500 });
        if (buffer && buffer.length) return { buffer, source: 'image link' };
    }
    return null;
}
