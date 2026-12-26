import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "duck",
  aliases: [],
  description: "Get a random duck image from random-d.uk. Ducks for every occasion.",
  endpoint: "/api/random/duck",
  title: "Random Duck Image",
  params: [
  ],
  image: true,
});
