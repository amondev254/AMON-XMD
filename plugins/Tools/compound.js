import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "compound",
  aliases: [],
  description: "Calculate compound interest with customizable compounding periods.",
  endpoint: "/api/math/compound-interest",
  title: "Compound Interest",
  params: [
    { n: "principal", req: true, ph: "1000" },
    { n: "rate", req: true, ph: "5" },
    { n: "years", req: false, ph: "10" },
  ],
});
