import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "leapyear",
  aliases: [],
  description: "Check if a given year is a leap year.",
  endpoint: "/api/time/is-leap-year",
  title: "Leap Year Check",
  params: [
    { n: "year", req: true, ph: "2024" },
  ],
});
