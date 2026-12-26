import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "dadjoke",
  aliases: [],
  description: "Get a random dad joke guaranteed to make you groan.",
  endpoint: "/api/fun/dadjoke",
  title: "Dad Joke",
  params: [
  ],
});
