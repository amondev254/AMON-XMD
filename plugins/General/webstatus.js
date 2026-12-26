import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "webstatus",
  aliases: [],
  description: "Check API health, version and uptime statistics.",
  endpoint: "/api/status",
  title: "API Status",
  params: [
  ],
});
