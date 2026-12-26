import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "factors",
  aliases: [],
  description: "List all factors of an integer.",
  endpoint: "/api/math/factors",
  title: "Prime Factors",
  params: [
    { n: "n", req: true, ph: "12" },
  ],
});
