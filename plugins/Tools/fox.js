import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "fox",
  aliases: [],
  description: "Get a random fox image from randomfox.ca. A different fox every time.",
  endpoint: "/api/random/fox",
  title: "Random Fox Image",
  params: [
  ],
  image: true,
});
