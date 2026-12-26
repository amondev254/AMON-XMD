import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "similarity",
  aliases: [],
  description: "Calculate the similarity percentage between two texts using Levenshtein distance.",
  endpoint: "/api/tools/text-similarity",
  title: "Text Similarity",
  params: [
    { n: "a", req: true, ph: "hello world" },
    { n: "b", req: true, ph: "hello earth" },
  ],
});
