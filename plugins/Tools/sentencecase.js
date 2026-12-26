import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "sentencecase",
  aliases: [],
  description: "Convert text to Sentence case. Capitalizes start of each sentence only.",
  endpoint: "/api/texttools/sentencecase",
  title: "Sentence Case",
  params: [
    { n: "text", req: true, ph: "HELLO WORLD. HOW ARE YOU." },
  ],
});
