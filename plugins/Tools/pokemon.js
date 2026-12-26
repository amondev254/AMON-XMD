import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "pokemon",
  aliases: [],
  description: "Pokémon data including stats, types and sprites.",
  endpoint: "/api/pokemon",
  title: "Pokémon",
  params: [
    { n: "name", req: false, ph: "pikachu" },
  ],
});
