import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "multihash",
  aliases: [],
  description: "Compute MD5, SHA-1, SHA-256, SHA-512 and SHA-3 hashes of text all at once.",
  endpoint: "/api/tools/multi-hash",
  title: "Multi Hash",
  params: [
    { n: "text", req: true, ph: "hello world" },
  ],
});
