import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "cocktail",
  aliases: [],
  description: "Get a random cocktail recipe with ingredients, measures, glass type and instructions from TheCocktailDB.",
  endpoint: "/api/random/cocktail",
  title: "Random Cocktail",
  params: [
  ],
});
