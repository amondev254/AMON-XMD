# Changelog

## 1.1.4

- New `.stickerreact on/off` setting (aliases: `stickreact`, `reactsticker`, `sr`). It is OFF by default. When ON, the bot reacts with a sticker instead of an emoji. Emoji is the fallback if the sticker fails. Status reactions stay emoji.
- `.play` now sends the song thumbnail with the song caption first, then the song.
- Fix: a replaced or logged-out session no longer reloads the same dead session in a loop. The bot marks it dead and goes to pairing.
- Fix: the bot no longer crashes on start when `lib/usernameResolver.js` is missing. It logs a warning and uses safe fallbacks.
- Memory: tighter message store limits, cache pruning at 350MB, and 64MB media download cap.

## 1.1.3

- New command `.updatelist` (aliases: `updates`, `changelog`, `whatsnew`) shows the list of updates and what changed in each version.
- `.update` now shows what is new for the new version after a successful update.
- New command `.deploy` shows how to deploy and how to link your number from the terminal.
- README now has a terminal deployment section. Session ID websites keep crashing, so pair from the terminal or set `PAIRING_NUMBER`.
- `mode` now sends one message only, not two.

## 1.1.2

- Fix: `mode private` now blocks other people. The bot number no longer counts as owner for every message.
- Fix: no-prefix commands now work on the bot's own number too (linked device).
- Fix: prefix and mode changes apply at once, and a slow DB no longer resets to default settings.
- `setprefix` now shows the multi-prefix status.

## 1.1.1

- Fix: `setprefix none` now works at once. Commands run without a prefix on the next message.
- `.update` now shows **AMON-BAILEYS**: version `1.1.0` instead of `Baileys 1.9.7`.
- `.updatebails` now installs AMON-BAILEYS from this repo.

## 1.1.0

- Powered by **AMON-BAILEYS**, our own Baileys library: `github:amondev254/amon-baileys`.
- Multi-prefix: `setprefix` now takes one or more symbols. Example: `setprefix . / ;` or `setprefix .,/;'`.
- No-prefix mode: `setprefix none` makes commands work without a prefix.
- `setprefix` alone shows the current prefix.
- Bot picture added to the README.
- Version bump to 1.1.0.

## 1.0.0

First release of **AMON-XMD**, a new multi-device WhatsApp bot.

AMON-XMD is a new bot. This is the start of the project, version 1.0.0.

- New bot identity: AMON-XMD.
- Clean AMON-XMD reply style on every command.
- Main menu with category selection.
- Session ID support through `SESSION` or `session.json`.
- Developer number: `254118476518`.
