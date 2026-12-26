import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "riddle",
  aliases: [],
  description: "Get a random riddle with the answer.",
  endpoint: "/api/fun/riddle",
  title: "Random Riddle",
  params: [
  ],
});
