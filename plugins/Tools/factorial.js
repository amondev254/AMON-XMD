import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "factorial",
  aliases: [],
  description: "Calculate the factorial of a number (0-20).",
  endpoint: "/api/math/factorial",
  title: "Factorial",
  params: [
    { n: "n", req: true, ph: "5" },
  ],
});
