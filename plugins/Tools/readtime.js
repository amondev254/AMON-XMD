import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "readtime",
  aliases: [],
  description: "Estimate how long it takes to read text at a given WPM.",
  endpoint: "/api/texttools/reading-time",
  title: "Reading Time",
  params: [
    { n: "text", req: true, ph: "Paste your article here..." },
    { n: "wpm", req: false, ph: "200" },
  ],
});
