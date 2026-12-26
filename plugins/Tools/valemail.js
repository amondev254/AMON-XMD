import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "valemail",
  aliases: [],
  description: "Check if an email address is valid and properly formatted.",
  endpoint: "/api/validate/email",
  title: "Validate Email",
  params: [
    { n: "email", req: true, ph: "user@example.com" },
  ],
});
