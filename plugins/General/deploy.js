import { sendInteractive } from '../../lib/sendInteractive.js';

export default {
    name: 'deploy',
    aliases: ['deployment', 'howtodeploy', 'hosting', 'vps'],
    description: 'Show how to deploy AMON-XMD and link your number from the terminal',
    run: async (context) => {
        const { client, m, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const p = prefix || '.';
        const text =
`╭❖✦〔 ᴅᴇᴘʟᴏʏ 〕✦❖
▸ How to deploy AMON-XMD
▸
▸ 1. Fork the repo:
▸    github.com/amondev254/AMON-XMD
▸ 2. Put the files on your host:
▸    Render, Railway, Koyeb, panel, or VPS.
▸ 3. Link your number from the terminal.
▸    Do not use session ID websites.
▸    They keep crashing.
▸
▸ TERMINAL PAIRING (best way):
▸ 1. Open the host terminal or SSH in.
▸ 2. Run: npm install
▸ 3. Run: npm start
▸ 4. Wait for: "Your number:"
▸ 5. Type your full number with country code.
▸    Example: 254712345678
▸ 6. Copy the pairing code on the screen.
▸ 7. On your phone open WhatsApp:
▸    Linked devices → Link a device
▸    → Link with phone number instead
▸ 8. Type the code. The bot connects.
▸
▸ NO TERMINAL? (Render logs, panel):
▸ Set env PAIRING_NUMBER to your number,
▸ start the bot, and read the code in the logs.
▸ Or set env SESSION if you already have one.
▸
▸ Keep the Session folder safe.
▸ It keeps the bot logged in after restarts.
▸
▸ Other commands:
▸ ${p}updatelist — see all updates
▸ ${p}update — update the bot
╰✦❖━━━━━━━━━━━━━━━
> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`;

        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
        return await sendInteractive(client, m, text);
    }
};
