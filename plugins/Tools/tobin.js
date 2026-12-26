import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "tobin",
  aliases: [],
  description: "Convert decimal to binary, hex, and octal representations.",
  endpoint: "/api/math/binary",
  title: "To Binary/Hex/Octal",
  params: [
    { n: "n", req: true, ph: "255" },
  ],
});
