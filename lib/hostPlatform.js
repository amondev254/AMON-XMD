import { getCachedSettings } from './settingsCache.js';
import { updateSetting } from '../database/config.js';

const AMON_HOSTING_PREFIX = 'txhost';

export async function isAmonHosting() {
    const settings = await getCachedSettings();
    if (settings?.hostplatform === 'amonhosting') return true;

    const marker = (process.env.AMONHOSTING || '').toLowerCase().trim();
    const appName = (process.env.HEROKU_APP_NAME || '').toLowerCase();
    const detected = marker === '1' || marker === 'true' || appName.startsWith(AMON_HOSTING_PREFIX);

    if (detected) {
        try { await updateSetting('hostplatform', 'amonhosting'); } catch {}
        return true;
    }

    return false;
}

export async function detectHostingPlatform(fallbackLabel) {
    const hosted = await isAmonHosting();
    return hosted ? 'AMON Hosting 🟣' : fallbackLabel;
}
