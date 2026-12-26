import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "rps",
  aliases: [],
  description: "Play Rock Paper Scissors against the computer.",
  endpoint: "/api/fun/rps",
  title: "Rock Paper Scissors",
  params: [
    { n: "choice", req: false, ph: "rock" },
  ],
});
