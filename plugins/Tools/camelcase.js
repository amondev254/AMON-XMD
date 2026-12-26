import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "camelcase",
  aliases: [],
  description: "Convert any text to camelCase format. Useful for variable naming.",
  endpoint: "/api/texttools/camelcase",
  title: "camelCase",
  params: [
    { n: "text", req: true, ph: "hello world example" },
  ],
});
