import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "lightningtext",
  aliases: [],
  description: "Generate a lightning storm text effect image from ephoto360.com. Returns a direct image URL.",
  endpoint: "/api/ephoto/stylish/lightning",
  title: "Lightning Storm Text",
  params: [
    { n: "text", req: false, ph: "Nyx" },
  ],
  image: true,
});
