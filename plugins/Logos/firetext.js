import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "firetext",
  aliases: [],
  description: "Generate a burning fire text effect image from ephoto360.com. Returns a direct image URL.",
  endpoint: "/api/ephoto/stylish/fire",
  title: "Fire Text",
  params: [
    { n: "text", req: false, ph: "Nyx" },
  ],
  image: true,
});
