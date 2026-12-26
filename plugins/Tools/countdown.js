import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "countdown",
  aliases: [],
  description: "Count down to a future date. Returns days, hours, minutes, seconds.",
  endpoint: "/api/time/countdown",
  title: "Event Countdown",
  params: [
    { n: "date", req: true, ph: "2026-12-31" },
  ],
});
