import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "neonlight",
  aliases: [],
  description: "Generate a glowing neon light text effect image from ephoto360.com. Returns a direct image URL.",
  endpoint: "/api/ephoto/stylish/neon",
  title: "Neon Light Text",
  params: [
    { n: "text", req: false, ph: "Nyx" },
  ],
  image: true,
});
