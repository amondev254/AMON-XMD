import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "meme",
  aliases: [],
  description: "Fetch a random meme from Reddit with title, author, subreddit and upvote count.",
  endpoint: "/api/fun/meme",
  title: "Random Meme",
  params: [
  ],
  image: true,
});
