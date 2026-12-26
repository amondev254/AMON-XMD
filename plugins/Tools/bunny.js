import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "bunny",
  aliases: [],
  description: "Get a random cute bunny image or GIF from the Bunnies API.",
  endpoint: "/api/random/bunny",
  title: "Random Bunny",
  params: [
  ],
  image: true,
});
