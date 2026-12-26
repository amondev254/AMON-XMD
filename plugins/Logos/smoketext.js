import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "smoketext",
  aliases: [],
  description: "Generate a smoke cloud text effect image from ephoto360.com. Returns a direct image URL.",
  endpoint: "/api/ephoto/stylish/smoke",
  title: "Smoke Text",
  params: [
    { n: "text", req: false, ph: "Nyx" },
  ],
  image: true,
});
