import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "mathstats",
  aliases: [],
  description: "Compute mean, median, mode, variance, std-dev and range of numbers.",
  endpoint: "/api/math/statistics",
  title: "Statistics",
  params: [
    { n: "numbers", req: true, ph: "5,10,15,20,25" },
  ],
});
