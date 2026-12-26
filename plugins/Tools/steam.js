import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "steam",
  aliases: [],
  description: "Steam user profile by 64-bit Steam ID.",
  endpoint: "/api/lookup/steam",
  title: "Steam User",
  params: [
    { n: "id", req: true, ph: "76561197960287930" },
  ],
});
