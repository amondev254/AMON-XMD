import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "caesar",
  aliases: [],
  description: "Encode text using the Caesar cipher with a custom shift value.",
  endpoint: "/api/texttools/caesar",
  title: "Caesar Cipher",
  params: [
    { n: "text", req: true, ph: "Hello World" },
    { n: "shift", req: false, ph: "13" },
  ],
});
