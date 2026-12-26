import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "vowelcount",
  aliases: [],
  description: "Count vowels and consonants in any text.",
  endpoint: "/api/texttools/count-vowels",
  title: "Count Vowels",
  params: [
    { n: "text", req: true, ph: "Hello World" },
  ],
});
