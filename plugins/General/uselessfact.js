import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "uselessfact",
  aliases: [],
  description: "Get a completely random and utterly useless (but fascinating) fact.",
  endpoint: "/api/random/uselessfact",
  title: "Useless Fact",
  params: [
  ],
});
