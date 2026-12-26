import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "chucknorris",
  aliases: [],
  description: "Random Chuck Norris fact, optionally by category.",
  endpoint: "/api/chuck-norris",
  title: "Chuck Norris",
  params: [
    { n: "category", req: false, ph: "dev" },
  ],
});
