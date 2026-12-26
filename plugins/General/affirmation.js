import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "affirmation",
  aliases: [],
  description: "Get a random positive affirmation to brighten your day.",
  endpoint: "/api/fun/affirmation",
  title: "Affirmation",
  params: [
  ],
});
