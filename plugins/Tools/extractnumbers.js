import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "extractnumbers",
  aliases: [],
  description: "Extract all numbers (integers and floats) found in text.",
  endpoint: "/api/texttools/extract-numbers",
  title: "Extract Numbers",
  params: [
    { n: "text", req: true, ph: "Price: $12.99, Qty: 5, Tax: 1.25" },
  ],
});
