import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "manga",
  aliases: [],
  description: "Search manga titles via Jikan/MyAnimeList.",
  endpoint: "/api/lookup/manga",
  title: "Manga Search",
  params: [
    { n: "query", req: true, ph: "One Piece" },
  ],
});
