import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "lcm",
  aliases: [],
  description: "Find the Least Common Multiple of two numbers.",
  endpoint: "/api/math/lcm",
  title: "LCM",
  params: [
    { n: "a", req: true, ph: "4" },
    { n: "b", req: true, ph: "6" },
  ],
});
