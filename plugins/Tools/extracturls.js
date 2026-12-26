import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "extracturls",
  aliases: [],
  description: "Extract all URLs found in a block of text.",
  endpoint: "/api/texttools/extract-urls",
  title: "Extract URLs",
  params: [
    { n: "text", req: true, ph: "Visit https://example.com and https://test.org" },
  ],
});
