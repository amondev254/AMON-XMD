import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "primecheck",
  aliases: [],
  description: "Check if a number is prime.",
  endpoint: "/api/math/is-prime",
  title: "Prime Check",
  params: [
    { n: "n", req: true, ph: "17" },
  ],
});
