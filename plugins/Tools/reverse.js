import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "reverse",
  aliases: [],
  description: "Reverse any text string backwards.",
  endpoint: "/api/text/reverse",
  title: "Reverse Text",
  params: [
    { n: "text", req: true, ph: "Hello World" },
  ],
});
