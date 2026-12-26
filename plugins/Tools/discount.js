import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "discount",
  aliases: [],
  description: "Calculate discount amount and final price after percentage off.",
  endpoint: "/api/math/discount",
  title: "Discount Calculator",
  params: [
    { n: "price", req: true, ph: "99.99" },
    { n: "percent", req: true, ph: "20" },
  ],
});
