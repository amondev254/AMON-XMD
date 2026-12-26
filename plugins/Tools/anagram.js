import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "anagram",
  aliases: [],
  description: "Check if two words or phrases are anagrams of each other.",
  endpoint: "/api/texttools/anagram-check",
  title: "Anagram Check",
  params: [
    { n: "a", req: true, ph: "listen" },
    { n: "b", req: true, ph: "silent" },
  ],
});
