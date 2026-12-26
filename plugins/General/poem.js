import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "poem",
  aliases: [],
  description: "Get a random classic poem with title, author and full text from PoetryDB.",
  endpoint: "/api/content/poem",
  title: "Random Poem",
  params: [
  ],
});
