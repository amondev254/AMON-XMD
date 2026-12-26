import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "dns",
  aliases: [],
  description: "DNS record lookup for any domain.",
  endpoint: "/api/lookup/dns",
  title: "DNS Lookup",
  params: [
    { n: "domain", req: true, ph: "example.com" },
    { n: "type", req: false, ph: "A" },
  ],
});
