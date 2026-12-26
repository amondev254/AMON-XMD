import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "htmlescape",
  aliases: [],
  description: "Encode text to HTML entities or decode HTML entities back to plain text.",
  endpoint: "/api/tools/html-entities",
  title: "HTML Entities",
  params: [
    { n: "text", req: true, ph: "<h1>Hello & World</h1>" },
    { n: "action", req: false, ph: "encode" },
  ],
});
