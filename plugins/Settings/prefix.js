import { getSettings, updateSetting } from '../../database/config.js';
import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
import { sendInteractive } from '../../lib/sendInteractive.js';

const MAX_PREFIXES = 10;

export default async (context) => {
  await ownerMiddleware(context, async () => {
    const { client, m, args } = context;

    const settings = await getSettings();
    const raw = (args || []).join('').trim();
    const current = settings.prefix || '';
    const multiOn = settings.multiprefix === 'true' || settings.multiprefix === true;
    const base = current || '.';

    const header = '╭❖✦〔 ᴘƦᴇꜰɪx 〕✦❖';
    const footer = '╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃';

    if (!raw) {
      return await sendInteractive(client, m,
        `${header}\n▸ Current prefix: *${current || 'No prefix'}*\n▸ Multi-prefix: *${multiOn ? 'ON' : 'OFF'}*\n▸ \n▸ One prefix: ${base}setprefix !\n▸ Many prefixes: ${base}setprefix . / ;\n▸ No prefix: ${base}setprefix none\n▸ All symbols: ${base}multiprefix on\n${footer}`
      );
    }

    if (['none', 'null', 'off', 'no', 'prefixless'].includes(raw.toLowerCase())) {
      if (!current) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        return await sendInteractive(client, m,
          `${header}\n▸ Prefix is already empty.\n▸ Commands already work without a prefix.\n${footer}`
        );
      }
      await updateSetting('prefix', '');
      await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
      return await sendInteractive(client, m,
        `${header}\n▸ Prefix removed. ⚡\n▸ Commands now work without a prefix.\n▸ Example: menu\n${footer}`
      );
    }

    const chars = Array.from(new Set(Array.from(raw.replace(/\s+/g, ''))))
      .filter(ch => !/[\p{L}\p{N}]/u.test(ch));

    if (!chars.length) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      return await sendInteractive(client, m,
        `${header}\n▸ Use symbols only, not letters or numbers.\n▸ Example: ${current || '.'}setprefix . / ;\n▸ Or: ${current || '.'}setprefix none\n${footer}`
      );
    }

    const nextPrefix = chars.slice(0, MAX_PREFIXES).join('');

    if (nextPrefix === current) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      return await sendInteractive(client, m,
        `${header}\n▸ Prefix is already *${current}*.\n${footer}`
      );
    }

    await updateSetting('prefix', nextPrefix);
    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
    return await sendInteractive(client, m,
      `${header}\n▸ New prefixes set: *${nextPrefix}*\n▸ \n▸ Commands now work with any of these:\n▸ ${chars.slice(0, MAX_PREFIXES).map(c => `${c}menu`).join('  ')}\n${footer}`
    );
  });
};
