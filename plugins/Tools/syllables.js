import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "syllables",
  aliases: [],
  description: "Count the number of syllables in any English word or phrase.",
  endpoint: "/api/tools/syllables",
  title: "Syllable Counter",
  params: [
    { n: "text", req: true, ph: "beautiful programming" },
  ],
});
