import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "jsonformat",
  aliases: ["json"],
  description: "Validate, format (pretty-print) or minify any JSON string.",
  endpoint: "/api/tools/json-format",
  title: "JSON Formatter",
  params: [
    { n: "json", req: true, ph: "{\"name\":\"John\",\"age\":30}" },
    { n: "action", req: false, ph: "format" },
  ],
});
