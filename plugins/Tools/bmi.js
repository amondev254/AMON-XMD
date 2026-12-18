import { sendInteractive } from '../../lib/sendInteractive.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏ𝐧 𝐃ᴇᴠ ・ 𝐀ᴍᴏɴ-𝐗ᴍᴅ`.replace('𝐀ᴍᴏɴ-𝐗ᴍᴅ', 'AMON-XMD');

export default {
    name: 'bmi',
    aliases: ['bmicalc', 'checkbmi'],
    description: 'Calculate Body Mass Index from weight and height',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const nums = (String(text || '').toLowerCase().match(/\d+(\.\d+)?/g) || []).map(Number);
        if (nums.length < 2) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ʙᴍɪ', `Give me your weight and height.\n▸ Example: ${prefix}bmi 70 1.75\n▸ Example: ${prefix}bmi 70kg 175cm\n▸ Weight in kg, height in meters or cm.`));
        }

        const weight = nums[0];
        let height = nums[1];
        if (height > 3) height = height / 100;
        if (weight < 2 || weight > 500 || height < 0.5 || height > 2.5) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ʙᴍɪ', `Those numbers look wrong.\n▸ Use weight in kg (2-500) and height in m or cm (0.5-2.5 m).\n▸ Example: ${prefix}bmi 70 1.75`));
        }

        const bmi = weight / (height * height);
        const category = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal weight' : bmi < 30 ? 'Overweight' : 'Obese';
        const emoji = bmi < 18.5 ? '📉' : bmi < 25 ? '✅' : bmi < 30 ? '⚠️' : '🔴';
        const low = (18.5 * height * height).toFixed(1);
        const high = (24.9 * height * height).toFixed(1);

        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
        sendInteractive(client, m, fmt('ʙᴍɪ', `${emoji} BMI: ${bmi.toFixed(1)}\n▸ Category: ${category}\n▸ Weight: ${weight} kg\n▸ Height: ${height} m\n▸ Healthy weight for this height: ${low} - ${high} kg`));
    }
};
