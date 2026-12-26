import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "hexencode",
  aliases: [],
  description: "Encode text to hexadecimal or decode hex back to plain text.",
  endpoint: "/api/tools/hexencode",
  title: "Hex Encode/Decode",
  params: [
    { n: "text", req: true, ph: "Hello" },
    { n: "action", req: false, ph: "encode" },
  ],
});
