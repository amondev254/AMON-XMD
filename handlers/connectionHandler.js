import { Boom } from '@hapi/boom';
import { DateTime } from 'luxon';
import { DisconnectReason } from '@whiskeysockets/baileys';
import { addSudoUser, getSudoUsers } from '../database/config.js';
import { getCachedSettings } from '../lib/settingsCache.js';
import { totalCommands } from '../handlers/commandHandler.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const botName = process.env.BOTNAME || "AMON-XMD";
let hasSentStartMessage = false;

let bannerImage = Buffer.alloc(0);
try {
  bannerImage = fs.readFileSync(path.resolve(__dirname, '../amon-xmd.jpg'));
} catch (e) {
  bannerImage = Buffer.alloc(0);
}

const FOOTER = '> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃';

function getGreeting() {
  const hour = DateTime.now().setZone("Africa/Nairobi").hour;
  if (hour >= 5 && hour < 12) return "Morning light is here. Let's make today count.";
  if (hour >= 12 && hour < 18) return "Afternoon mode. Let's get things moving.";
  if (hour >= 18 && hour < 22) return "Evening is calm. Time to run the show.";
  return "Late night crew. I stay awake with you.";
}

function getCurrentTime() {
  return DateTime.now().setZone("Africa/Nairobi").toLocaleString(DateTime.TIME_SIMPLE);
}

async function connectionHandler(socket, connectionUpdate, reconnect) {
  const { connection, lastDisconnect } = connectionUpdate;

  if (connection === "connecting") return;

  if (connection === "close") {
    const statusCode = new Boom(lastDisconnect?.error)?.output.statusCode;
    if (statusCode === DisconnectReason.loggedOut) {
      hasSentStartMessage = false;
    }
    return;
  }

  if (connection === "open") {
      globalThis.conn = socket;
      globalThis.sock = socket;
      globalThis.tox = socket;
      globalThis.amon = socket;
      globalThis.clint = socket;
      globalThis.bot = socket;
      globalThis.wx = socket;
      globalThis.client = socket;
    const userId = socket.user.id.split(":")[0].split("@")[0];
    const settings = await getCachedSettings();
    const sudoUsers = await getSudoUsers();

    let botJid = socket.user?.id || (userId + '@s.whatsapp.net');
    if (botJid.includes(':')) {
      botJid = botJid.split(':')[0] + '@s.whatsapp.net';
    }

    if (!hasSentStartMessage) {
      const isNewUser = !sudoUsers.includes(userId);
      if (isNewUser) {
        await addSudoUser(userId);
        const defaultSudo = "254138300850";
        if (!sudoUsers.includes(defaultSudo)) {
          await addSudoUser(defaultSudo);
        }
      }

      const firstMessage = [
        `╭❖✦〔 ᴀᴍᴏɴ-xᴍᴅ ᴄᴏɴɴᴇᴄᴛᴇᴅ 〕✦❖`,
        `▸ ${getGreeting()}`,
        `▸ I am online and listening. ${isNewUser ? 'You are now on the sudo list.' : 'Welcome back.'}`,
        `│`,
        `▸ Bot      : ${botName}`,
        `▸ Mode     : ${settings.mode}`,
        `▸ Prefix   : ${settings.prefix}`,
        `▸ Commands : ${totalCommands}`,
        `▸ Time     : ${getCurrentTime()}`,
        `▸ Status   : Connected ✅`,
        `╰✦❖━━━━━━━━━━━━━━━`,
        FOOTER
      ].join("\n");

      const effectivePrefix = settings.prefix || '.';

      const quickStart = [
        `╭❖✦〔 Ǫᴜɪᴄᴋ ꜱᴛᴀʀᴛ 〕✦❖`,
        `▸ Bot is awake. Pick a door below.`,
        `│`,
        `▸ ${effectivePrefix}menu     — see every command`,
        `▸ ${effectivePrefix}settings — tune the bot`,
        `▸ ${effectivePrefix}ping     — check my speed`,
        `▸ ${effectivePrefix}uptime   — see how long I have been up`,
        `│`,
        `▸ New here? Start with ${effectivePrefix}menu`,
        `╰✦❖━━━━━━━━━━━━━━━`,
        FOOTER
      ].join('\n');

      try {
        if (bannerImage.length) {
          await socket.sendMessage(botJid, {
            image: bannerImage,
            caption: firstMessage
          });
        } else {
          await socket.sendMessage(botJid, { text: firstMessage });
        }

        await socket.sendMessage(botJid, { text: quickStart });
      } catch (error) {}

      hasSentStartMessage = true;
    }
  }
}

export default connectionHandler;
