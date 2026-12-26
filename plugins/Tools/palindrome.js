import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "palindrome",
  aliases: [],
  description: "Check if text is a palindrome.",
  endpoint: "/api/text/palindrome",
  title: "Palindrome",
  params: [
    { n: "text", req: true, ph: "racecar" },
  ],
});
