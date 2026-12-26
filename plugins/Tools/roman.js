import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "roman",
  aliases: [],
  description: "Convert an integer (1-3999) to Roman numerals.",
  endpoint: "/api/math/roman",
  title: "To Roman Numerals",
  params: [
    { n: "number", req: true, ph: "2024" },
  ],
});
