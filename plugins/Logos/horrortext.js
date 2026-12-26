import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "horrortext",
  aliases: [],
  description: "Generate a horror-style blood drip text effect image from ephoto360.com. Returns a direct image URL.",
  endpoint: "/api/ephoto/stylish/horror",
  title: "Horror Text",
  params: [
    { n: "text", req: false, ph: "Nyx" },
  ],
  image: true,
});
