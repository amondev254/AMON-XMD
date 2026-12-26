import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "books",
  aliases: [],
  description: "Search books via OpenLibrary. Returns author, cover image, publish year and subjects.",
  endpoint: "/api/search/books",
  title: "Books",
  params: [
    { n: "q", req: true, ph: "dune" },
    { n: "limit", req: false, ph: "5" },
  ],
});
