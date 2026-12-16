<div align="center">
  <img src="amon-xmd.jpg" alt="AMON-XMD Banner" width="100%" />

  <a href="https://github.com/amondev254">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=28&pause=1000&color=25D366&center=true&vCenter=true&width=600&lines=AMON-XMD+WHATSAPP+BOT;ALL+COMMANDS+%7C+MULTI-DEVICE;BUILT+IN+KENYA+%F0%9F%87%B0%F0%9F%87%AA+BY+AMON" alt="AMON-XMD Typing SVG" />
  </a>

  <p><b>Next-Gen Multi-Device WhatsApp Bot for group control, automation, AI chat, media tools and fun commands.</b></p>
  <p><i>Proudly built in Kenya 🇰🇪 by Amon (amondev254)</i></p>

  <p>
    <a href="https://github.com/amondev254/AMON-XMD/stargazers"><img src="https://img.shields.io/github/stars/amondev254/AMON-XMD?style=for-the-badge&color=gold" alt="Stars"></a>
    <a href="https://github.com/amondev254/AMON-XMD/network/members"><img src="https://img.shields.io/github/forks/amondev254/AMON-XMD?style=for-the-badge&color=blue" alt="Forks"></a>
    <a href="https://github.com/amondev254/AMON-XMD/issues"><img src="https://img.shields.io/github/issues/amondev254/AMON-XMD?style=for-the-badge&color=red" alt="Issues"></a>
    <a href="https://github.com/amondev254/AMON-XMD/blob/main/LICENSE"><img src="https://img.shields.io/github/license/amondev254/AMON-XMD?style=for-the-badge&color=green" alt="License"></a>
  </p>

  <p>
    <a href="https://whatsapp.com/channel/0029VbDyZnG7NoZzRQbTHY0z">
      <img src="https://img.shields.io/badge/WHATSAPP%20CHANNEL-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp Channel"/>
    </a>
  </p>
</div>

---

AMON-XMD is a WhatsApp bot you run yourself. It manages groups, automates the boring stuff, protects your chats, and comes with a big set of utility, fun, AI and media commands. It is built on [Baileys](https://github.com/xhclintohn/Baileys) — a fork of the Baileys WhatsApp Web API — so it stays connected without constant QR scanning.

Every version and what changed in it lives in the [CHANGELOG](CHANGELOG.md).


<details>
<summary>Read this README in your language</summary>

This README is in English by default. Full translations live in the [`Langs/`](Langs) folder:

| Language | Link |
|---|---|
| Swahili | [Read the Swahili (Kiswahili) README](Langs/sw.md) |
| Spanish | [Read the Spanish (Español) README](Langs/es.md) |
| French | [Read the French (Français) README](Langs/fr.md) |
| German | [Read the German (Deutsch) README](Langs/de.md) |
| Portuguese | [Read the Portuguese (Português) README](Langs/pt.md) |
| Arabic | [Read the Arabic (العربية) README](Langs/ar.md) |
| Hindi | [Read the Hindi (हिन्दी) README](Langs/hi.md) |
| Chinese | [Read the Chinese (中文) README](Langs/zh.md) |
| Japanese | [Read the Japanese (日本語) README](Langs/ja.md) |
| Korean | [Read the Korean (한국어) README](Langs/ko.md) |
| Russian | [Read the Russian (Русский) README](Langs/ru.md) |
| Turkish | [Read the Turkish (Türkçe) README](Langs/tr.md) |
| Indonesian | [Read the Indonesian (Bahasa Indonesia) README](Langs/id.md) |
| Hausa | [Read the Hausa README](Langs/ha.md) |
| Yoruba | [Read the Yoruba (Yorùbá) README](Langs/yo.md) |
| Amharic | [Read the Amharic (አማርኛ) README](Langs/am.md) |

Change the bot's reply language anytime with: `.language <code>` (owner only)

</details>

---

## Why AMON-XMD?

| Feature | Details |
|---|---|
| Multi-device support | No constant QR scanning required |
| Fast and stable | Optimized for continuous uptime |
| Easy deployment | Works on any hosting platform |
| Beginner friendly | Simple setup, clear documentation |
| Highly customizable | Flexible prefix, modes, settings and languages |
| AI-powered | Auto AI chat with Groq/Llama |
| Group protection | Anti-link, anti-badword, anti-group-status, anti-delete, view-once recovery and more |
| Multi-language | 17 languages supported |
| Auto reports | Daily group stats posted to group status |

---

## Deploy the bot

**Step 1 — Fork the repository**

[![Fork Repo](https://img.shields.io/badge/FORK%20REPOSITORY-brightgreen?style=for-the-badge&logo=github)](https://github.com/amondev254/AMON-XMD/fork)

**Step 2 — Link WhatsApp**

Run the bot once (`npm start`). If no session is saved, it asks for your phone number in the console and gives you a pairing code. Enter that code in **WhatsApp → Settings → Linked Devices → Link with phone number**. Set `PAIRING_NUMBER` in your env vars to skip the prompt on servers without a terminal.

You can also save the session with a session ID.

**Option A — env var:** set this in your env vars:

```env
SESSION=YOUR_SESSION_ID
```

**Option B — `session.json`:** paste it in the `session.json` file in the project root:

```json
{
  "SESSION_ID": "YOUR_SESSION_ID"
}
```

The bot reads `SESSION` first, then `session.json`. If you already paired and the `Session` folder has a login, that login is used and the session ID is not loaded again. To use a new session ID, delete the old session ID or change it. The `Session` folder is still created automatically after pairing, and no session ID is needed for pairing.

**Session ID generator:** `SESSION_ID_GENERATOR_LINK_HERE` — replace this placeholder with your session ID generator link.

**Step 3 — Deploy**

Run it on any Node.js host (panel, Render, Railway, Koyeb, Heroku or a VPS):

```bash
npm install
npm start
```

---

## Features

**NEW in 1.0.0**

- First release of AMON-XMD with a new reply style for all commands
- Pairing is a prompt — no session or a bad session asks for your number in the console, then shows your pairing code clean. It never falls back to the developer number. Set `PAIRING_NUMBER` in your env vars to skip the prompt on servers without a terminal
- A replaced session clears itself and re-pairs instead of reconnecting forever
- New `.vv2` — reply to a view-once message and it downloads it with that message's own keys, no saved copies
- API keys come from env vars only: `GROQ_KEY_1`, `GITHUB_TOKEN`, `AMON_API_KEY`, `AMON_MEDIA_API_KEY`

**Automation**

- Auto read messages, auto view status, auto like status
- Custom auto replies, auto AI chat (Groq/Llama), auto bio
- Auto report (daily group stats)

**Group protection and moderation**

- Anti-link — blocks WhatsApp and external links
- Anti-bad word — deletes/warns/kicks for a bad-word list, extensible per group
- Anti-group status — deletes/warns/kicks non-admins who post a group status
- Anti-bot — detects and removes known bot accounts
- Anti-delete — retrieves deleted messages
- View-once media recovery
- Anti-status mention, anti-foreign, anti-demote and anti-promote
- Welcome and goodbye messages (customizable images/text)
- Auto warn and auto kick system

**Useful tools**

- Sticker maker (image / video / GIF), QR code generator
- Media downloader (YouTube, TikTok, IG, FB, etc.) with automatic proxy fallback
- Profile and group info commands, CDN upload
- Language switcher (17 languages)

**Fun commands**

- Random memes, quotes and facts, mini games
- Sports: live scores, fixtures, results and league tables (EPL, La Liga, KPL, NBA and more)
- AI-style chat commands, media editing (brat, trigger, wanted, wasted, etc.)

**System controls**

- Public / private mode toggle, bot ping and status check
- Restart bot command, menu and help commands
- Time-based greetings, multi-platform update support
- Compact SQLite sessions — one small database file instead of thousands of JSON files

---

## For developers

AMON-XMD runs on [Baileys](https://github.com/xhclintohn/Baileys). If you want to build your own bot on the same library, here is the connection setup it uses — the same style as the pairing flow in this bot.

<details>
<summary>Connection example (pairing code)</summary>

```js
import makeWASocket, {
  useMultiFileAuthState,
  Browsers,
  makeCacheableSignalKeyStore,
  DisconnectReason,
} from '@whiskeysockets/baileys';
import pino from 'pino';

const { state, saveCreds } = await useMultiFileAuthState('session');

const sock = makeWASocket({
  auth: {
    creds: state.creds,
    keys: makeCacheableSignalKeyStore(state.keys, pino({ level: 'silent' })),
  },
  logger: pino({ level: 'silent' }),
  browser: Browsers.android('Chrome'),
  syncFullHistory: false,
  markOnlineOnConnect: false,
});

sock.ev.on('creds.update', saveCreds);

sock.ev.on('connection.update', async ({ connection, lastDisconnect, qr }) => {
  if (qr && !state.creds.registered) {
    const code = await sock.requestPairingCode('2547XXXXXXXX');
    console.log('Pairing code:', code);
  }
  if (connection === 'open') console.log('Connected');
  if (connection === 'close') {
    const loggedOut = lastDisconnect?.error?.output?.statusCode === DisconnectReason.loggedOut;
    if (!loggedOut) console.log('Disconnected — reconnecting...');
  }
});
```

</details>

---

## Safety notice

> Using unofficial WhatsApp APIs may violate WhatsApp's Terms of Service. AMON-XMD is a self-hosted project. Use it responsibly.

Best practices:

- Use a secondary WhatsApp number, not your primary one
- Enable two-step verification on your account
- Avoid spamming commands or over-automating activity
- Use private mode to reduce visibility and risk

---

## Troubleshooting

| Problem | Solution |
|---|---|
| Session expired | Re-pair your WhatsApp via the pairing link |
| Bot not responding | Check your server/hosting logs for errors |
| Ban warning received | Reduce automation frequency and switch to private mode |

---

## Disclaimer

> All features provided by AMON-XMD are strictly for **educational purposes only**.
> The developer is not responsible for any misuse, account bans, or violations of WhatsApp's policies that may result from using this bot.

---

<div align="center">

**AMON-XMD**

Simple • Powerful • Multi-Device WhatsApp Bot

*Built by Amon (amondev254) 🇰🇪*

</div>
