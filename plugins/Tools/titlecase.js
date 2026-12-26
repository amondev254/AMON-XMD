import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "titlecase",
  aliases: [],
  description: "Convert text to Title Case. Capitalizes the first letter of every word.",
  endpoint: "/api/texttools/titlecase",
  title: "Title Case",
  params: [
    { n: "text", req: true, ph: "the quick brown fox" },
  ],
});
