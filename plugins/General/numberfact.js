import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "numberfact",
  aliases: [],
  description: "Get an interesting math fact about any number. Omit n for a random one.",
  endpoint: "/api/data/numberfact",
  title: "Number Fact",
  params: [
    { n: "n", req: false, ph: "42" },
  ],
});
