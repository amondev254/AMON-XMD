import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "dare",
  aliases: [],
  description: "Random truth question or dare challenge.",
  endpoint: "/api/fun/truth-or-dare",
  title: "Truth or Dare",
  params: [
    { n: "type", req: false, ph: "truth or dare" },
  ],
});
