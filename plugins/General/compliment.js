import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "compliment",
  aliases: [],
  description: "Random genuine compliment to brighten someone\\'s day.",
  endpoint: "/api/fun/compliment",
  title: "Compliment",
  params: [
  ],
});
