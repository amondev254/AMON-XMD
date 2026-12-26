import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "uuidgen",
  aliases: ["uuid"],
  description: "Generate one or more random UUID v4 values.",
  endpoint: "/api/uuid-generate",
  title: "UUID Generate",
  params: [
    { n: "count", req: false, ph: "1" },
  ],
});
