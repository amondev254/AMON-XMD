import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "valurl",
  aliases: [],
  description: "Check if a URL is valid and detect its protocol and domain.",
  endpoint: "/api/validate/url",
  title: "Validate URL",
  params: [
    { n: "url", req: true, ph: "https://example.com" },
  ],
});
