import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "daysuntil",
  aliases: [],
  description: "Find how many days until a future date.",
  endpoint: "/api/time/days-until",
  title: "Days Until",
  params: [
    { n: "date", req: true, ph: "2026-12-31" },
  ],
});
