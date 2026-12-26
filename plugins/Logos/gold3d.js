import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "gold3d",
  aliases: [],
  description: "Generate a 3D metallic gold text effect image from ephoto360.com. Returns a direct image URL.",
  endpoint: "/api/ephoto/stylish/3d-gold",
  title: "3D Gold Text",
  params: [
    { n: "text", req: false, ph: "Nyx" },
  ],
  image: true,
});
