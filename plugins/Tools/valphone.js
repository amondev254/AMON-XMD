import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "valphone",
  aliases: [],
  description: "Validate an international phone number format.",
  endpoint: "/api/validate/phone",
  title: "Validate Phone",
  params: [
    { n: "phone", req: true, ph: "+1-555-555-5555" },
  ],
});
