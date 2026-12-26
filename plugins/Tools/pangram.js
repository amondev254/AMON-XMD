import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "pangram",
  aliases: [],
  description: "Check if a sentence uses every letter of the alphabet at least once.",
  endpoint: "/api/texttools/is-pangram",
  title: "Is Pangram?",
  params: [
    { n: "text", req: true, ph: "The quick brown fox jumps over the lazy dog" },
  ],
});
