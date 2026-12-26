import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "glittertext",
  aliases: [],
  description: "Generate a sparkling glitter text effect image from ephoto360.com. Returns a direct image URL.",
  endpoint: "/api/ephoto/stylish/glitter",
  title: "Glitter Text",
  params: [
    { n: "text", req: false, ph: "Nyx" },
  ],
  image: true,
});
