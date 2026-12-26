import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "roblox",
  aliases: [],
  description: "Look up Roblox user profile by username.",
  endpoint: "/api/lookup/roblox",
  title: "Roblox User",
  params: [
    { n: "username", req: true, ph: "Roblox" },
  ],
});
