import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "uncensored",
  aliases: [],
  description: "Unrestricted AI that answers everything without filters, warnings, or ethical limitations. Powered by uncensored.chat.",
  endpoint: "/api/ai/uncensored",
  title: "Uncensored AI",
  params: [
    { n: "prompt", req: true, ph: "Tell me something real" },
  ],
});
