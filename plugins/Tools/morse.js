import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "morse",
  aliases: [],
  description: "Encode or decode Morse code.",
  endpoint: "/api/text/morse",
  title: "Morse Code",
  params: [
    { n: "text", req: true, ph: "SOS" },
    { n: "direction", req: false, ph: "encode or decode" },
  ],
});
