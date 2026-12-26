import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "colorname",
  aliases: [],
  description: "Get the name, RGB, HSL and nearest named color for any hex code.",
  endpoint: "/api/tools/colorname",
  title: "Color Name",
  params: [
    { n: "hex", req: true, ph: "ff6b6b" },
  ],
});
