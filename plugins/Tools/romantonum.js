import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "romantonum",
  aliases: [],
  description: "Convert Roman numerals to an integer.",
  endpoint: "/api/math/from-roman",
  title: "From Roman Numerals",
  params: [
    { n: "roman", req: true, ph: "MMXXIV" },
  ],
});
