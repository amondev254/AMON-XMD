import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "randomint",
  aliases: [],
  description: "Generate a random integer within a specified range.",
  endpoint: "/api/math/random-int",
  title: "Random Integer",
  params: [
    { n: "min", req: false, ph: "1" },
    { n: "max", req: false, ph: "100" },
  ],
});
