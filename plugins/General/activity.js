import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "activity",
  aliases: [],
  description: "Random boredom-busting activity suggestion.",
  endpoint: "/api/random/activity",
  title: "Activity",
  params: [
  ],
});
