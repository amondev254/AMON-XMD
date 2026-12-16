# Changelog

## 1.0.0

First public release of **AMON-XMD**.

- New identity: AMON-XMD name, banner, repo links, channel link and developer number `254118476518`.
- New reply style for all commands: fancy box titles, `▸` bullets and the AMON-XMD footer.
- Main menu rebuilt with a clean AMON-XMD look. Hosting-site buttons removed.
- Pairing is a prompt: type your number in the console, or set `PAIRING_NUMBER`. The bot never falls back to the developer number.
- Replaced sessions clear themselves and re-pair instead of looping.
- Pairing prompt works in web terminals and normal consoles.
- Compact SQLite session: one small `auth.db` file instead of thousands of JSON files.
- Group protection: anti-link, anti-badword, anti-bot, anti-delete, anti-group-status, anti-status-mention, anti-foreign, anti-demote and anti-promote.
- Moderation tools: welcome and goodbye messages, auto warn, auto kick, approve join requests, `.remove <country code>`, `.antighost`.
- View-once recovery: `.vv`, `.vvx`, `.vv2` and `.dgs`.
- Media tools: sticker maker, `.tomp4`, `.sa`, QR code, CDN upload, profile and group info.
- Downloaders with fallback: YouTube, TikTok, Instagram, Facebook, X, Spotify and more, plus automatic proxy fallback.
- AI tools powered by your own API keys: `.chat`, `.groq`, `.gemini`, `.darkgpt`, `.vision`, `.aicode`, auto AI chat.
- Search and tools: `.lyrics`, `.image`, `.google`, `.tempmail`, `.tempinbox`, `.checkhost`, `.trackip`, `.readqr` and more.
- Sports: `.livescore`, `.fixtures`, `.results`, `.table` for top leagues and NBA.
- Themes and wallpapers: `.settheme`, `.setwallpaper`, `.autoreact`, `.autolike`, `.autoview`.
- Chat controls: `.clear`, `.archive`, `.unarchive`, `.deletechat`, `.pin`, `.pinchat`, `.fakemsg`.
- Developer tools: `.eval`, `.shell`, `.getfunc`, `.addcmd`, `.delcmd`.
- Languages: 17 languages with `.language <code>`.
- Auto reports: daily group stats posted to group status.
- API keys are now read from environment variables only. No keys are stored in the repo. Set `GROQ_API_KEY_1`, `GITHUB_TOKEN`, `AMON_API_KEY` and `AMON_MEDIA_API_KEY` in your env vars.
