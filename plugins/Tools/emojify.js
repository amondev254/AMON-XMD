import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "emojify",
  aliases: [],
  description: "Add relevant emojis throughout any text using AI. Keeps all original words and inserts emojis naturally.",
  endpoint: "/api/fun/emojify",
  title: "Emojify Text",
  params: [
    { n: "text", req: true, ph: "I love pizza and coding" },
  ],
});
