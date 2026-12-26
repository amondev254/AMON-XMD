import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "kebabcase",
  aliases: [],
  description: "Convert text to kebab-case. Standard for CSS classes and URL slugs.",
  endpoint: "/api/texttools/kebabcase",
  title: "kebab-case",
  params: [
    { n: "text", req: true, ph: "Hello World Example" },
  ],
});
