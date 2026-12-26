import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "squareroot",
  aliases: [],
  description: "Calculate square root and cube root of a number.",
  endpoint: "/api/math/sqrt",
  title: "Square Root",
  params: [
    { n: "n", req: true, ph: "144" },
  ],
});
