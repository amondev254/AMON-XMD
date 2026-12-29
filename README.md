# AMON-XMD

WhatsApp bot by Amon Dev.

## Deploy

1. Fork or clone this repo.
2. Set your login in the host panel (or in `.env`):
   - `SESSION` (session id) or `PAIRING_NUMBER` (phone number to pair on start)
3. Start the bot:

   ```bash
   npm install
   npm start
   ```

Node 22 or newer is required. The first start can take a few minutes.

## Notes

- Keep the bot on a host that keeps Node alive (panel, Render, Railway,
  Koyeb, Heroku, VPS).
- Keep `session.json`, `.env`, `creds.json` and `Session/` private. `.gitignore`
  blocks them. Anyone with `session.json` can take over your bot.
