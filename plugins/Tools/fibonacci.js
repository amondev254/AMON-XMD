import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "fibonacci",
  aliases: [],
  description: "Generate Fibonacci sequence up to N numbers.",
  endpoint: "/api/math/fibonacci",
  title: "Fibonacci Sequence",
  params: [
    { n: "n", req: false, ph: "10" },
  ],
});
