import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "gcd",
  aliases: [],
  description: "Find the Greatest Common Divisor of two numbers.",
  endpoint: "/api/math/gcd",
  title: "GCD",
  params: [
    { n: "a", req: true, ph: "12" },
    { n: "b", req: true, ph: "8" },
  ],
});
