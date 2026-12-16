import { c, cpp, node, python, java } from 'compile-run';
import { sendInteractive } from '../../lib/sendInteractive.js';
export default async (context) => {
    const { m } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });


    if (m.quoted && m.quoted.text) {
        const code = m.quoted.text;

async function runCode() {
  try {
    let result = await java.runSource(code);
    console.log(result);
    sendInteractive(client, m, `╭❖✦〔 ᴊᴀᴠᴀ ᴏᴜᴛᴘᴜᴛ 〕✦❖
▸ ${result.stdout || 'No output'}\n${result.stderr ? '▸ stderr: ' + result.stderr + '\n' : ''}╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`);
  } catch (err) {
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
    console.log(err);
    sendInteractive(client, m, `╭❖✦〔 ᴊᴀᴠᴀ ᴇƦƦᴏƦ 〕✦❖
▸ ${err.stderr || err.message}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`);
  }
}

runCode();

} else { 

sendInteractive(client, m, `╭❖✦〔 ᴊᴀᴠᴀ ᴄᴏᴍᴘꞮʟᴇƦ 〕✦❖
▸ Quote a valid and short Java code\n▸ to compile, you absolute walnut.\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌𝐎𝐍-𝐗𝐌𝐃`)

}

}