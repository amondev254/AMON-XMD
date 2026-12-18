import { DateTime } from 'luxon';
import { sendInteractive } from '../../lib/sendInteractive.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀ᴍᴏɴ-𝐗ᴍᴅ`;

const CITIES = {
    'nairobi': 'Africa/Nairobi', 'mombasa': 'Africa/Nairobi', 'kampala': 'Africa/Kampala',
    'kigali': 'Africa/Kigali', 'dar es salaam': 'Africa/Dar_es_Salaam', 'dodoma': 'Africa/Dar_es_Salaam',
    'lagos': 'Africa/Lagos', 'abuja': 'Africa/Lagos', 'accra': 'Africa/Accra', 'abidjan': 'Africa/Abidjan',
    'johannesburg': 'Africa/Johannesburg', 'cape town': 'Africa/Johannesburg', 'harare': 'Africa/Harare',
    'lusaka': 'Africa/Lusaka', 'cairo': 'Africa/Cairo', 'casablanca': 'Africa/Casablanca',
    'addis ababa': 'Africa/Addis_Ababa', 'dubai': 'Asia/Dubai', 'abu dhabi': 'Asia/Dubai',
    'riyadh': 'Asia/Riyadh', 'doha': 'Asia/Qatar', 'istanbul': 'Europe/Istanbul',
    'mumbai': 'Asia/Kolkata', 'delhi': 'Asia/Kolkata', 'new delhi': 'Asia/Kolkata', 'india': 'Asia/Kolkata',
    'karachi': 'Asia/Karachi', 'dhaka': 'Asia/Dhaka', 'bangkok': 'Asia/Bangkok',
    'singapore': 'Asia/Singapore', 'kuala lumpur': 'Asia/Kuala_Lumpur', 'jakarta': 'Asia/Jakarta',
    'manila': 'Asia/Manila', 'hong kong': 'Asia/Hong_Kong', 'beijing': 'Asia/Shanghai',
    'shanghai': 'Asia/Shanghai', 'tokyo': 'Asia/Tokyo', 'seoul': 'Asia/Seoul',
    'sydney': 'Australia/Sydney', 'melbourne': 'Australia/Melbourne', 'perth': 'Australia/Perth',
    'auckland': 'Pacific/Auckland', 'london': 'Europe/London', 'paris': 'Europe/Paris',
    'berlin': 'Europe/Berlin', 'madrid': 'Europe/Madrid', 'rome': 'Europe/Rome',
    'amsterdam': 'Europe/Amsterdam', 'moscow': 'Europe/Moscow', 'new york': 'America/New_York',
    'washington': 'America/New_York', 'toronto': 'America/Toronto', 'chicago': 'America/Chicago',
    'denver': 'America/Denver', 'los angeles': 'America/Los_Angeles', 'mexico city': 'America/Mexico_City',
    'sao paulo': 'America/Sao_Paulo', 'buenos aires': 'America/Argentina/Buenos_Aires', 'utc': 'UTC'
};

const POPULAR = ['nairobi', 'london', 'new york', 'dubai', 'tokyo', 'sydney'];

function line(city, zone) {
    const now = DateTime.now().setZone(zone);
    if (!now.isValid) return null;
    return `▸ 🌍 ${city}: ${now.toFormat('HH:mm')} (${now.toFormat('ccc dd LLL')})`;
}

export default {
    name: 'time',
    aliases: ['worldtime', 'clock', 'timezone', 'timein'],
    description: 'Show the current time in a city',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const input = String(text || '').trim().toLowerCase();
        if (!input) {
            const rows = POPULAR.map(c => line(c, CITIES[c])).filter(Boolean).join('\n');
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ᴛɪᴍᴇ', `${rows}\n▸\n▸ Usage: ${prefix}time <city>\n▸ Example: ${prefix}time tokyo\n▸ Example: ${prefix}time Africa/Nairobi`));
        }

        const zone = CITIES[input] || (DateTime.now().setZone(text.trim()).isValid ? text.trim() : null);
        if (!zone) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            const known = Object.keys(CITIES).slice(0, 24).join(', ');
            return sendInteractive(client, m, fmt('ᴛɪᴍᴇ', `I do not know "${input}".\n▸ Try a city name like nairobi, tokyo, london.\n▸ Known: ${known}...\n▸ Or use a zone name like Africa/Nairobi`));
        }

        const now = DateTime.now().setZone(zone);
        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
        sendInteractive(client, m, fmt('ᴛɪᴍᴇ', `🌍 ${input}\n▸ 🕒 Time: ${now.toFormat('HH:mm:ss')}\n▸ 📅 Date: ${now.toFormat('cccc, dd LLLL yyyy')}\n▸ 🧭 Zone: ${zone} (${now.zoneName || now.offsetNameShort || ''})`));
    }
};
