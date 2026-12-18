import { DateTime } from 'luxon';
import { sendInteractive } from '../../lib/sendInteractive.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀ᴍᴏ𝐧 𝐗ᴍᴅ`.replace('𝐀ᴍᴏɴ 𝐗ᴍᴅ', 'AMON-XMD');

const FORMATS = ['yyyy-MM-dd', 'yyyy/MM/dd', 'dd-MM-yyyy', 'dd/MM/yyyy', 'MM/dd/yyyy', 'dd.MM.yyyy', 'd MMMM yyyy', 'd MMM yyyy', 'MMMM d, yyyy', 'MMM d, yyyy'];

function parseDate(input) {
    const raw = String(input || '').trim();
    let dt = DateTime.fromISO(raw, { zone: 'utc' });
    if (dt.isValid) return dt;
    for (const f of FORMATS) {
        dt = DateTime.fromFormat(raw, f, { zone: 'utc' });
        if (dt.isValid) return dt;
    }
    return null;
}

export default {
    name: 'age',
    aliases: ['agecalc', 'birthday', 'howold'],
    description: 'Calculate age from a date of birth',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const dob = parseDate(text);
        if (!dob) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ᴀɢᴇ', `Give me your date of birth.\n▸ Example: ${prefix}age 2000-05-15\n▸ Example: ${prefix}age 15/05/2000`));
        }

        const now = DateTime.now();
        if (dob > now) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ᴀɢᴇ', 'That date is in the future. Check it again.'));
        }
        if (now.diff(dob, 'years').years > 150) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ᴀɢᴇ', 'That date is too old. Check the year.'));
        }

        const diff = now.diff(dob, ['years', 'months', 'days']).toObject();
        const years = Math.floor(diff.years || 0);
        const months = Math.floor(diff.months || 0);
        const days = Math.floor(diff.days || 0);
        const totalDays = Math.floor(now.diff(dob, 'days').days);

        let nextBirthday = DateTime.fromObject({ year: now.year, month: dob.month, day: dob.day });
        if (nextBirthday < now.startOf('day')) {
            nextBirthday = DateTime.fromObject({ year: now.year + 1, month: dob.month, day: dob.day });
        }
        const daysToBirthday = nextBirthday.isValid ? Math.ceil(nextBirthday.diff(now, 'days').days) : null;

        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
        sendInteractive(client, m, fmt('ᴀɢᴇ', `🎂 Born: ${dob.toFormat('dd LLLL yyyy')} (${dob.toFormat('cccc')})\n▸ 🧮 Age: ${years} years, ${months} months, ${days} days\n▸ 📆 Total days: ${totalDays.toLocaleString('en-US')}\n▸ 🎉 Next birthday: in ${daysToBirthday} days${daysToBirthday === 0 ? ' (today!)' : ''}`));
    }
};
