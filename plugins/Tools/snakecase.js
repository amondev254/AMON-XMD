import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "snakecase",
  aliases: [],
  description: "Convert text to snake_case. Common in Python and database column names.",
  endpoint: "/api/texttools/snakecase",
  title: "snake_case",
  params: [
    { n: "text", req: true, ph: "Hello World Example" },
  ],
});
