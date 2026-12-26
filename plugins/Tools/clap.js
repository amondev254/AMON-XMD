import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "clap",
  aliases: [],
  description: "Add clapping emoji between every word for emphasis. Perfect for social media posts.",
  endpoint: "/api/fun/clap",
  title: "Clap Text",
  params: [
    { n: "text", req: true, ph: "this is the best api" },
  ],
});
