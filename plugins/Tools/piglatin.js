import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "piglatin",
  aliases: [],
  description: "Convert text to Pig Latin language game. Great for fun obfuscation.",
  endpoint: "/api/texttools/pig-latin",
  title: "Pig Latin",
  params: [
    { n: "text", req: true, ph: "Hello World" },
  ],
});
