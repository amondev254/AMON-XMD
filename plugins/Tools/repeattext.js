import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "repeattext",
  aliases: [],
  description: "Repeat a string N times.",
  endpoint: "/api/texttools/repeat",
  title: "Repeat Text",
  params: [
    { n: "text", req: true, ph: "hello" },
    { n: "times", req: false, ph: "3" },
  ],
});
