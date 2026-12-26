import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "slugify",
  aliases: [],
  description: "Convert text to URL-friendly slug format. Removes special chars and replaces spaces with dashes.",
  endpoint: "/api/texttools/slugify",
  title: "Slugify Text",
  params: [
    { n: "text", req: true, ph: "Hello World" },
  ],
});
