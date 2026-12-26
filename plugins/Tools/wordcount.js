import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "wordcount",
  aliases: [],
  description: "Detailed word count analysis — characters, words, sentences, paragraphs, reading time and top words.",
  endpoint: "/api/tools/wordcount",
  title: "Word Counter",
  params: [
    { n: "text", req: true, ph: "Paste your text here..." },
  ],
});
