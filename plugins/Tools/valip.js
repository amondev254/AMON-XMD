import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "valip",
  aliases: [],
  description: "Check if a string is a valid IPv4 address.",
  endpoint: "/api/validate/ipv4",
  title: "Validate IPv4",
  params: [
    { n: "ip", req: true, ph: "192.168.1.1" },
  ],
});
