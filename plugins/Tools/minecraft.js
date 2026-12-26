import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "minecraft",
  aliases: [],
  description: "Minecraft player skin, UUID and avatar.",
  endpoint: "/api/lookup/minecraft",
  title: "Minecraft User",
  params: [
    { n: "username", req: true, ph: "Notch" },
  ],
});
