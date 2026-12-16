import fs from 'fs';
import { getDeviceMode } from '../../lib/deviceMode.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
import { getSettings } from '../../database/config.js';

export default {
    name: 'start',
    aliases: ['amon', 'bot', 'status', 'active', 'check'],
    description: 'Check if bot is alive',
    run: async (context) => {
        const { client, m, mode, pict, botname, text, prefix } = context;

        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
        await client.sendMessage(m.chat, { react: { text: '🤖', key: m.reactKey } });

        const AmonDevPaths = [
            path.join(__dirname, 'AmonDev'),
            path.join(process.cwd(), 'AmonDev'),
            path.join(__dirname, '..', 'AmonDev')
        ];

        let audioFolder = null;
        for (const folderPath of AmonDevPaths) {
            if (fs.existsSync(folderPath)) { audioFolder = folderPath; break; }
        }

        if (audioFolder) {
            const possibleFiles = [];
            for (let i = 1; i <= 10; i++) {
                for (const ext of ['.mp3', '.m4a', '.ogg', '.opus', '.wav']) {
                    const fullPath = path.join(audioFolder, `menu${i}${ext}`);
                    if (fs.existsSync(fullPath)) possibleFiles.push(fullPath);
                }
            }
            if (possibleFiles.length > 0) {
                const randomFile = possibleFiles[Math.floor(Math.random() * possibleFiles.length)];
                await client.sendMessage(m.chat, {
                    audio: { url: randomFile }, ptt: true, mimetype: 'audio/mpeg', fileName: 'amon-xmd-start.mp3'
                });
            }
        }

        const settings = await getSettings();
        const effectivePrefix = settings.prefix || '.';
        const device = await getDeviceMode();

                let displayJid = m.sender;
        if (displayJid && String(displayJid).endsWith('@lid')) {
            try {
                if (globalThis.resolvePhoneFromLid) {
                    const p = globalThis.resolvePhoneFromLid(displayJid);
                    if (p && !String(p).endsWith('@lid')) {
                        const n = String(p).replace(/\D/g, '');
                        if (n && n.length >= 7 && n.length <= 15) displayJid = n + '@s.whatsapp.net';
                    }
                }
                if (String(displayJid).endsWith('@lid') && client?.signalRepository?.lidMapping?.getPNForLID) {
                    const pn = await client.signalRepository.lidMapping.getPNForLID(displayJid).catch(() => null);
                    if (pn && typeof pn === 'string' && String(pn).includes('@s.whatsapp.net')) {
                        const n = pn.split('@')[0].replace(/\D/g, '');
                        if (n && n.length >= 7 && n.length <= 15) displayJid = n + '@s.whatsapp.net';
                    }
                }
                if (String(displayJid).endsWith('@lid') && m.key) {
                    const alt = m.key.participantAlt || m.key.remoteJidAlt;
                    if (alt && String(alt).endsWith('@s.whatsapp.net')) displayJid = alt;
                }
            } catch {}
        }
        const stillLid = String(displayJid).endsWith('@lid');
        const who = stillLid ? (m.pushName || m.name || 'there') : ('@' + String(displayJid).split('@')[0].split(':')[0].replace(/\D/g, ''));
        const mentionList = stillLid ? [] : [displayJid];

        const bodyText = `╭❖✦〔 ꜱᴛᴀʀᴛ 〕✦❖\n▸ Hey ${who}! ${botname} is active 24/7.\n▸ Pick something useful below.\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;

        if (device === 'ios') {
            await client.sendMessage(m.chat, { text: bodyText, mentions: mentionList });
            return;
        }

        await client.sendMessage(m.chat, { text: bodyText, mentions: mentionList });
        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
    } };
