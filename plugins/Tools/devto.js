import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "devto",
  aliases: [],
  description: "Dev.to developer profile with bio, stats, social links and join date.",
  endpoint: "/api/lookup/devto",
  title: "Dev.to User",
  params: [
    { n: "username", req: true, ph: "ben" },
  ],
});
