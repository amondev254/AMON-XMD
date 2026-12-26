import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "animequote",
  aliases: [],
  description: "Random quote from an anime character.",
  endpoint: "/api/anime-quote",
  title: "Anime Quote",
  params: [
  ],
});
