import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "binary",
  aliases: [],
  description: "Encode text to binary or decode binary back to text. Each character becomes 8-bit binary.",
  endpoint: "/api/fun/binary",
  title: "Binary Text",
  params: [
    { n: "text", req: true, ph: "Hello" },
    { n: "action", req: false, ph: "encode" },
  ],
});
