import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "valjson",
  aliases: [],
  description: "Check if a string is valid JSON and return the parsed object.",
  endpoint: "/api/validate/json",
  title: "Validate JSON",
  params: [
    { n: "json", req: true, ph: "{\"key\":\"value\"}" },
  ],
});
