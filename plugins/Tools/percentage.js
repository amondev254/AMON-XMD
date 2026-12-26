import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "percentage",
  aliases: [],
  description: "Calculate what percentage part is of whole.",
  endpoint: "/api/math/percentage",
  title: "Percentage",
  params: [
    { n: "part", req: true, ph: "25" },
    { n: "whole", req: true, ph: "200" },
  ],
});
