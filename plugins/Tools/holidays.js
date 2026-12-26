import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "holidays",
  aliases: [],
  description: "List all public holidays for any country and year. Uses ISO 3166-1 alpha-2 country codes.",
  endpoint: "/api/data/holiday",
  title: "Public Holidays",
  params: [
    { n: "country", req: false, ph: "US" },
    { n: "year", req: false, ph: "2026" },
  ],
});
