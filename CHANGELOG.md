# Changelog

## 1.1.7

- **Play Tic Tac Toe and Chess with a friend:** both games now have two ways to play. **Vs the machine:** `.ttt` and `.chess` still open the mini-app against the bot. **Vs a friend on their phone:** in a group send `.ttt @friend` or `.chess @friend`; in a private chat send `.ttt <number>` or `.chess <number>`. You can also use a username or reply to their message.
- The friend accepts with `.ttt accept <code>` or `.chess accept <code>` (a tap link is included in the invite). The bot then posts the board and checks every move and turn.
- Tic Tac Toe two-player: creator is ❌ and goes first; moves are `.ttt <1-9>`.
- Chess two-player: creator is ♔ White and moves first; moves are `.chess e2e4` (also `.chess e2-e4` or `.chess e2 e4`). Add `q`, `r`, `b` or `n` for promotion.
- Chess helpers: `.chess moves [square]` shows legal moves, `.chess board` shows the board again, `.chess quit` (or `resign`) resigns.
- Tic Tac Toe helpers: `.ttt classic` starts the text game vs the bot, `.ttt quit` leaves a two-player game, `.ttt accept` without a code finds your newest invite.
- Games are kept in a small `game_data.json` file so running games survive a restart when the host keeps its disk.
- Version bump to 1.1.7.

## 1.1.6

- **Typo suggestions:** when you type a command that does not exist, the bot now suggests the closest commands. Example: `.plya` shows `.play`. It also shows the caption "You can't crum my cmds 😂😂🧐".
- Version bump to 1.1.6.

## 1.1.5

- **Nyx APIs support:** the bot now uses Nyx APIs (`https://apis.nyxtechs.net`) for AI and for many new commands. Free key `nyxapis` by default. Set `NYX_API_KEY` in env to use your own key.
- **New command `.ptv`** (aliases: `vnote`, `videonote`, `tonote`, `roundvideo`). Reply to a video to send it as a WhatsApp video note (round bubble).
- **129 new commands** from Nyx endpoints. No duplicate names or aliases:
  - Tools and text: `morse`, `reverse`, `wordcount`, `wordfreq`, `slugify`, `camelcase`, `snakecase`, `kebabcase`, `titlecase`, `sentencecase`, `altcase`, `screaming`, `truncate`, `repeattext`, `initials`, `vowelcount`, `striphtml`, `extractemails`, `extracturls`, `extractnumbers`, `extracttags`, `pangram`, `anagram`, `rot13`, `caesar`, `piglatin`, `lorem`, `readtime`, `nato`, `binary`, `clap`, `emojify`.
  - Lookups: `minecraft`, `roblox`, `steam`, `dns`, `ghrepo`, `manga`, `pypi`, `crates`, `devto`, `reddituser`, `urban`, `isbn`, `geocode`, `truecaller`, `books`, `pokemon`, `fakeuser`, `stocks`, `holidays`, `stalking`.
  - Security and checks: `uuidgen`, `passcheck`, `jwtdecode`, `valemail`, `valurl`, `valip`, `valjson`, `valphone`.
  - Misc tools: `colorname`, `colorinfo`, `jsonformat`, `obfuscate`, `timeago`, `urlencode`, `hexencode`, `htmlescape`, `similarity`, `syllables`, `multihash`, `sketchtool`, `freefire`.
  - Math and time: `fibonacci`, `primecheck`, `factorial`, `factors`, `gcd`, `lcm`, `squareroot`, `percentage`, `discount`, `mathstats`, `roman`, `romantonum`, `tobin`, `randomint`, `compound`, `countdown`, `daysuntil`, `leapyear`.
  - Fun: `riddle`, `dadjoke`, `chucknorris`, `animequote`, `activity`, `uselessfact`, `numberfact`, `cocktail`, `meme`, `affirmation`, `wyr`, `pickupline`, `compliment`, `eightball`, `rps`, `dare`, `poem`, `iss`, `spacex`, `webstatus`.
  - AI: `dolphin`, `uncensored`.
  - Downloader: `twitchdl`, `vimeodl`, `aiodl`, `rednote`, `spotifybyname`.
  - Images: `meme`, `fox`, `duck`, `bunny`, and ephoto text effects: `glittertext`, `neonlight`, `firetext`, `lightningtext`, `horrortext`, `gold3d`, `smoketext`.
- **AI commands fixed:** `gpt`, `chat`, `gemini`, `groq`, `aicode`, `codegen` and `darkgpt` now fall back to Nyx AI when Groq has no key or fails. `claude`, `deepseek`, `bard`, `quillbot`, `blackbox` and `gemini` now use Nyx AI instead of dead APIs. `imgedit`, `rc` and `remini` now use Nyx image edit.
- **`.jid` fixed and updated:** it now reads WhatsApp channel links (aliases: `channelid`, `newsletterid`), reads quoted links and raw channel JIDs, and no longer crashes on `type`.
- Bot auto-join now follows only the AMON-XMD channel: `120363412640750582@newsletter`.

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
- Developer number: `254138300850`.
