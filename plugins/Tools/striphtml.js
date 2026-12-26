import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "striphtml",
  aliases: [],
  description: "Remove all HTML tags from a string and return plain text.",
  endpoint: "/api/texttools/strip-html",
  title: "Strip HTML",
  params: [
    { n: "text", req: true, ph: "<h1>Hello <b>World</b></h1>" },
  ],
});
