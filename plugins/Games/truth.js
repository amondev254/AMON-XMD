import { sendInteractive } from '../../lib/sendInteractive.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀ᴍᴏɴ-𝐗ᴍᴅ`;

const QUESTIONS = [
    'What is the most embarrassing thing you did in school?',
    'Who was your first crush, and what happened?',
    'What is the biggest lie you have ever told your parents?',
    'What is one secret you have never told anyone in this group?',
    'Who in this group would you trust with your phone unlock code?',
    'What is the most childish thing you still do?',
    'What is the worst gift you have ever received?',
    'Have you ever pretended to like a gift you hated?',
    'What is your most annoying habit?',
    'Who in this group do you text the most?',
    'What is the last photo in your gallery? Describe it.',
    'What is the most embarrassing song on your playlist?',
    'Who was the last person you stalked online?',
    'What is a fear you have that sounds silly?',
    'What is the dumbest thing you believed as a kid?',
    'Have you ever laughed at the wrong moment? What happened?',
    'What is the pettiest reason you stopped talking to someone?',
    'What is the last thing you searched on Google?',
    'If you could trade lives with someone in this group for a day, who would it be and why?',
    'What is one thing you always say you will do but never do?',
    'Who in this group knows you best?',
    'What is the most awkward message you have ever sent by mistake?',
    'What is a compliment you have never forgotten?',
    'What is your worst fashion choice ever?',
    'Have you ever been caught doing something you should not do? What was it?',
    'What is the biggest trouble you got into at home?',
    'What is one rumour about you that was actually true?',
    'Who is your celebrity crush and why?',
    'What is the weirdest food combination you enjoy?',
    'If your last text became public, what would people say?'
];

export default {
    name: 'truth',
    aliases: ['truthq', 'truthquestion', 'truths'],
    description: 'Get a random truth question',
    run: async (context) => {
        const { client, m, text } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        let target = null;
        if (m.mentionedJid?.length) target = m.mentionedJid[0];
        else if (m.quoted?.sender) target = m.quoted.sender;

        const question = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];
        const mention = target ? `@${String(target).split('@')[0].split(':')[0]} ` : '';
        const body = fmt('ᴛʀᴜᴛʜ', `🤔 ${mention}${question}`);

        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
        await client.sendMessage(m.chat, { text: body, mentions: target ? [target] : [] });
    }
};
