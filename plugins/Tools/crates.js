import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "crates",
  aliases: [],
  description: "Look up any Rust package on crates.io — version, downloads, license and links.",
  endpoint: "/api/lookup/crates",
  title: "Crates.io",
  params: [
    { n: "package", req: true, ph: "serde" },
  ],
});
