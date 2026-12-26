import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "urlencode",
  aliases: [],
  description: "Encode text to URL-safe format or decode a URL-encoded string back to plain text.",
  endpoint: "/api/tools/urlencode",
  title: "URL Encode/Decode",
  params: [
    { n: "text", req: true, ph: "Hello World!" },
    { n: "action", req: false, ph: "encode" },
  ],
});
