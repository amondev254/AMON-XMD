import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "urban",
  aliases: [],
  description: "Look up a word or phrase in Urban Dictionary.",
  endpoint: "/api/lookup/urban",
  title: "Urban Dictionary",
  params: [
    { n: "term", req: true, ph: "yolo" },
  ],
});
