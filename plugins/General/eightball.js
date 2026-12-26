import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "eightball",
  aliases: ["8ball", "magic8ball"],
  description: "Ask any yes/no question and receive a Magic 8-Ball style response.",
  endpoint: "/api/fun/8ball",
  title: "Magic 8 Ball",
  params: [
    { n: "q", req: false, ph: "Will I be rich?" },
  ],
});
