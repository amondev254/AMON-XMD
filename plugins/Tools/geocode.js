import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "geocode",
  aliases: [],
  description: "Convert a street address to coordinates.",
  endpoint: "/api/lookup/geocode",
  title: "Geocode Address",
  params: [
    { n: "address", req: true, ph: "1600 Pennsylvania Ave, Washington DC" },
  ],
});
