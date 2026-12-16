<div align="center">
  <img src="amon-xmd.jpg" alt="AMON-XMD Banner" width="100%" />

  <a href="https://github.com/amondev254">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=28&pause=1000&color=25D366&center=true&vCenter=true&width=620&lines=AMON-XMD+WHATSAPP+BOT;ALL+COMMANDS+%7C+MULTI-DEVICE;MADE+IN+KENYA+%F0%9F%87%B0%F0%9F%87%AA+BY+AMON" alt="AMON-XMD Typing SVG" />
  </a>

  <p><b>⚡ A fast, stylish multi-device WhatsApp bot for groups, AI, media tools and fun.</b></p>
  <p><i>Built in Kenya 🇰🇪 by Amon (amondev254)</i></p>

  <p>
    <a href="https://github.com/amondev254/AMON-XMD/stargazers"><img src="https://img.shields.io/github/stars/amondev254/AMON-XMD?style=for-the-badge&color=gold&logo=github" alt="Stars"></a>
    <a href="https://github.com/amondev254/AMON-XMD/network/members"><img src="https://img.shields.io/github/forks/amondev254/AMON-XMD?style=for-the-badge&color=blue&logo=github" alt="Forks"></a>
    <a href="https://github.com/amondev254/AMON-XMD/issues"><img src="https://img.shields.io/github/issues/amondev254/AMON-XMD?style=for-the-badge&color=red&logo=github" alt="Issues"></a>
    <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-1.0.0-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Version"></a>
  </p>

  <p>
    <a href="https://wa.me/254118476518"><img src="https://img.shields.io/badge/Developer-254118476518-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Developer"></a>
    <a href="https://whatsapp.com/channel/0029VbDyZnG7NoZzRQbTHY0z"><img src="https://img.shields.io/badge/WhatsApp%20Channel-Join-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp Channel"></a>
  </p>
</div>

---

## 👑 About AMON-XMD

**AMON-XMD** is a self-hosted WhatsApp bot built on [Baileys](https://github.com/xhclintohn/Baileys). It runs on your own account, keeps your chats active, protects your groups and gives you a full set of utility, AI, media and fun commands.

Every reply has the same clean **AMON-XMD** style. All commands work on WhatsApp multi-device — no constant QR scanning.

See what changed in each version in the [CHANGELOG](CHANGELOG.md).

---

## 🔑 Session ID Generator

<div align="center">

### 👉 [Get your AMON-XMD Session ID](https://amon-xmd-session.onrender.com)

<a href="https://amon-xmd-session.onrender.com">
  <img src="https://img.shields.io/badge/SESSION%20ID%20GENERATOR-OPEN%20NOW-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Session ID Generator" />
</a>

<sub>Link: https://amon-xmd-session.onrender.com</sub>

</div>

---

## 🚀 Deploy the Bot

### Step 1 — Fork this repository

<div align="center">

[![Fork Repo](https://img.shields.io/badge/FORK%20REPOSITORY-brightgreen?style=for-the-badge&logo=github)](https://github.com/amondev254/AMON-XMD/fork)

</div>

### Step 2 — Get your session ID

Open the [session ID generator](https://amon-xmd-session.onrender.com), link your WhatsApp number and copy your session ID.

Then add it in **one** of these places:

**Option A — env var (recommended)**

```env
SESSION=YOUR_SESSION_ID
```

**Option B — `session.json`**

Edit `session.json` in the project root and paste your ID:

```json
{
  "SESSION_ID": "YOUR_SESSION_ID"
}
```

> `session.json` in this repo is only a placeholder. Keep your real session ID private. Never commit it or share it.

**Option C — pair with a code**

Skip the session ID and let the bot pair for you. Start the bot once. It asks for your phone number in the console and shows a pairing code. Enter the code in **WhatsApp → Settings → Linked Devices → Link with phone number**. Set `PAIRING_NUMBER` in your env vars to skip the prompt on servers without a terminal.

**How loading works**

- The bot reads `SESSION` env first, then `session.json`.
- If `Session/` already has a working login, that login is used and the session ID is skipped.
- To use a new session ID, change the ID or clear the old session.
- `Session/` is created automatically after pairing. You do not need a session ID when pairing.

### Step 3 — Run it

Works on any Node.js host — panel, Render, Railway, Koyeb, Heroku or a VPS.

```bash
npm install
npm start
```

The web server uses port `8080` by default (`PORT` env can change it).

---

## ✨ Features

### 🆕 NEW in 1.0.0

- Fresh **AMON-XMD** reply style on every command
- Plain text replies — no buttons, no interactive cards, no view-once glitches
- Session ID loader: `SESSION` env or `session.json`, including common session ID formats
- Pairing prompt in the console — a bad session asks for your number again
- A replaced session clears itself and re-pairs instead of looping
- `.vv2` — reply to a view-once message to download it with its own keys
- API keys come from env vars only: `GROQ_KEY_1`, `GITHUB_TOKEN`, `AMON_API_KEY`, `AMON_MEDIA_API_KEY`

### 🤖 Automation

| Feature | What it does |
|---|---|
| Auto read | Marks messages as read |
| Auto view status | Opens statuses for you |
| Auto like status | Likes statuses with emojis |
| Auto replies | Replies to set words |
| Auto AI chat | Smart chat with Groq / Llama |
| Auto bio | Updates your bio automatically |
| Auto report | Daily group stats to group status |

### 🛡️ Group Protection

| Feature | What it does |
|---|---|
| Anti-link | Blocks WhatsApp and external links |
| Anti-badword | Deletes, warns or kicks for bad words |
| Anti-group status | Blocks non-admin group status posts |
| Anti-bot | Finds and removes bot accounts |
| Anti-delete | Recovers deleted messages |
| Anti-view-once | Saves view-once media |
| Anti-tag | Stops mass mentions |
| Anti-foreign | Blocks unknown numbers |
| Anti-demote / Anti-promote | Protects admin roles |
| Welcome / Goodbye | Custom greeting messages |
| Auto warn / Auto kick | Keeps track of warnings |

### 🧰 Tools and Fun

- 🎨 Sticker maker, QR codes, image and video editing
- 📥 Downloader: YouTube, TikTok, Instagram, Facebook, X, Spotify and more
- 🧠 AI chat, image generation, OCR, translation and coding tools
- 🌐 17 languages — switch with `.language <code>` (owner only)
- 🎮 Games, memes, quotes, facts, sports scores and roasts
- ⚙️ Public / private / group / inbox modes, ping, restart and menu

---

## 🌍 Languages

<details>
<summary>Read this README in your language</summary>

Full translations live in the [`Langs/`](Langs) folder:

| Language | Link |
|---|---|
| Swahili | [Kiswahili](Langs/sw.md) |
| Spanish | [Español](Langs/es.md) |
| French | [Français](Langs/fr.md) |
| German | [Deutsch](Langs/de.md) |
| Portuguese | [Português](Langs/pt.md) |
| Arabic | [العربية](Langs/ar.md) |
| Hindi | [हिन्दी](Langs/hi.md) |
| Chinese | [中文](Langs/zh.md) |
| Japanese | [日本語](Langs/ja.md) |
| Korean | [한국어](Langs/ko.md) |
| Russian | [Русский](Langs/ru.md) |
| Turkish | [Türkçe](Langs/tr.md) |
| Indonesian | [Bahasa Indonesia](Langs/id.md) |
| Hausa | [Hausa](Langs/ha.md) |
| Yoruba | [Yorùbá](Langs/yo.md) |
| Amharic | [አማርኛ](Langs/am.md) |

</details>

---

## 🧑‍💻 For Developers

AMON-XMD uses [Baileys](https://github.com/xhclintohn/Baileys). Here is a basic pairing example:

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

## ⚠️ Safety Notice

> Using unofficial WhatsApp APIs may violate WhatsApp's Terms of Service. AMON-XMD is a self-hosted project. Use it responsibly.

- Use a secondary WhatsApp number, not your main one
- Enable two-step verification
- Do not spam commands
- Use private mode to lower risk

---

## 🩺 Troubleshooting

| Problem | Fix |
|---|---|
| Session expired | Re-pair with the [session generator](https://amon-xmd-session.onrender.com) |
| Bot not responding | Check your host logs |
| Bot crashes on start | Run `npm install` again, then `npm start` |
| Ban warning | Reduce automation and use private mode |

---

## 📜 Disclaimer

> AMON-XMD is for **educational purposes only**. The developer is not responsible for misuse, account bans or violations of WhatsApp policy.

---

<div align="center">

### 💚 AMON-XMD

**Fast • Stylish • Multi-Device WhatsApp Bot**

Built with ❤️ by **Amon Dev (amondev254)** 🇰🇪

<a href="https://wa.me/254118476518"><img src="https://img.shields.io/badge/CONTACT%20DEVELOPER-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Contact Developer"></a>
<a href="https://amon-xmd-session.onrender.com"><img src="https://img.shields.io/badge/GET%20SESSION%20ID-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Get Session ID"></a>

</div>
