import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "screaming",
  aliases: [],
  description: "Convert text to SCREAMING_SNAKE_CASE format used for constants.",
  endpoint: "/api/texttools/screaming-snake",
  title: "SCREAMING_SNAKE_CASE",
  params: [
    { n: "text", req: true, ph: "hello world" },
  ],
});
