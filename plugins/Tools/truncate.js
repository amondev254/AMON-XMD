import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "truncate",
  aliases: [],
  description: "Truncate text to a maximum length with a custom suffix.",
  endpoint: "/api/texttools/truncate",
  title: "Truncate Text",
  params: [
    { n: "text", req: true, ph: "A very long text..." },
    { n: "length", req: false, ph: "100" },
    { n: "suffix", req: false, ph: "..." },
  ],
});
