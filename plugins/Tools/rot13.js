import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "rot13",
  aliases: [],
  description: "Apply ROT13 substitution cipher — rotate letters by 13 positions.",
  endpoint: "/api/texttools/rot13",
  title: "ROT13 Cipher",
  params: [
    { n: "text", req: true, ph: "Hello World" },
  ],
});
