import { sendInteractive } from '../../lib/sendInteractive.js';
import { dlFetchJson } from '../../lib/downloaderChain.js';

const fmt = (title, msg) => `╭❖✦〔 ${title} 〕✦❖\n▸ ${msg}\n╰✦❖━━━━━━━━━━━━━━━\n> ©𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐀ᴍᴏɴ 𝐃ᴇᴠ ・ 𝐀𝐌ᴏɴ 𝐗ᴍᴅ`.replace('𝐀ᴍᴏɴ 𝐗ᴍᴅ', 'AMON-XMD');

const COINS = {
    btc: ['bitcoin', 'Bitcoin'],
    eth: ['ethereum', 'Ethereum'],
    sol: ['solana', 'Solana'],
    doge: ['dogecoin', 'Dogecoin'],
    ada: ['cardano', 'Cardano'],
    xrp: ['ripple', 'XRP'],
    bnb: ['binancecoin', 'BNB'],
    trx: ['tron', 'TRON'],
    ton: ['the-open-network', 'Toncoin'],
    ltc: ['litecoin', 'Litecoin'],
    dot: ['polkadot', 'Polkadot'],
    avax: ['avalanche-2', 'Avalanche'],
    link: ['chainlink', 'Chainlink'],
    shib: ['shiba-inu', 'Shiba Inu'],
    matic: ['matic-network', 'Polygon'],
    usdt: ['tether', 'Tether'],
    usdc: ['usd-coin', 'USD Coin'],
    atom: ['cosmos', 'Cosmos'],
    near: ['near', 'NEAR'],
    apt: ['aptos', 'Aptos'],
    arb: ['arbitrum', 'Arbitrum'],
    op: ['optimism', 'Optimism'],
    pepe: ['pepe', 'Pepe']
};

export default {
    name: 'crypto',
    aliases: ['coinprice', 'cryptoprice', 'btcprice'],
    description: 'Show crypto coin prices in USD',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

        const tokens = String(text || '').toLowerCase().split(/[\s,]+/).filter(Boolean);
        if (!tokens.length) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('ᴄʀʏᴘᴛᴏ', `Give me a coin symbol or name.\n▸ Example: ${prefix}crypto btc\n▸ Example: ${prefix}crypto btc eth sol\n▸ Known: ${Object.keys(COINS).join(', ')}`));
        }

        const ids = [];
        const names = new Map();
        for (const token of tokens.slice(0, 6)) {
            const known = COINS[token];
            const id = known ? known[0] : token.toLowerCase();
            const name = known ? known[1] : token.toUpperCase();
            if (!ids.includes(id)) {
                ids.push(id);
                names.set(id, name);
            }
        }

        try {
            const url = `https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(ids.join(','))}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true`;
            const data = await dlFetchJson(url, { timeout: 25000 });
            const rows = [];
            for (const id of ids) {
                const row = data?.[id];
                if (!row || typeof row.usd !== 'number') continue;
                const price = row.usd >= 1
                    ? `$${row.usd.toLocaleString('en-US', { maximumFractionDigits: 2 })}`
                    : `$${row.usd.toPrecision(4)}`;
                const change = typeof row.usd_24h_change === 'number'
                    ? ` | 24h: ${row.usd_24h_change >= 0 ? '🟢 +' : '🔴 '}${row.usd_24h_change.toFixed(2)}%`
                    : '';
                rows.push(`▸ 🪙 ${names.get(id)}: ${price}${change}`);
            }
            if (!rows.length) throw new Error('coin not found');

            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('ᴄʀʏᴘᴛᴏ', `${rows.join('\n')}\n▸\n▸ Prices in USD from CoinGecko`));
        } catch (e) {
            console.error('crypto error:', e);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('ᴄʀʏᴘᴛᴏ', `Could not get prices.\n▸ ${e.message}`));
        }
    }
};
