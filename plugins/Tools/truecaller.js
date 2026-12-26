import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "truecaller",
  aliases: [],
  description: "Look up a phone number via Truecaller — returns name, carrier and provider. Supports KE, ID, NG, ZA, GH, PH and many more.",
  endpoint: "/api/lookup/truecaller",
  title: "Truecaller Lookup",
  params: [
    { n: "number", req: true, ph: "0712345678" },
    { n: "countryCode", req: false, ph: "KE" },
  ],
});
