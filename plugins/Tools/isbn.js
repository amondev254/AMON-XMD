import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "isbn",
  aliases: [],
  description: "Get book info by ISBN — title, authors, publisher, cover image and subjects from OpenLibrary.",
  endpoint: "/api/lookup/isbn",
  title: "Book by ISBN",
  params: [
    { n: "isbn", req: true, ph: "9780140328721" },
  ],
});
