import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "colorinfo",
  aliases: [],
  description: "Full color details: name, RGB, HSL and CMYK.",
  endpoint: "/api/color-info",
  title: "Color Info",
  params: [
    { n: "hex", req: true, ph: "7c3aed" },
  ],
});
