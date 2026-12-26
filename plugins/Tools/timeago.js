import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "timeago",
  aliases: [],
  description: "Convert any date/timestamp to a human-readable relative time string like \"2 hours ago\" or \"in 3 days\".",
  endpoint: "/api/tools/time-ago",
  title: "Time Ago",
  params: [
    { n: "date", req: true, ph: "2024-01-15T10:30:00Z" },
  ],
});
