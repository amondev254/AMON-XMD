import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "wordfreq",
  aliases: [],
  description: "Count how many times each word appears. Returns top 20 most frequent.",
  endpoint: "/api/texttools/word-frequency",
  title: "Word Frequency",
  params: [
    { n: "text", req: true, ph: "the cat sat on the mat the cat" },
  ],
});
