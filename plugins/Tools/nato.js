import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "nato",
  aliases: [],
  description: "Convert any text to NATO phonetic alphabet — Alpha, Bravo, Charlie style. Great for clarity over the phone.",
  endpoint: "/api/fun/nato",
  title: "NATO Phonetic Alphabet",
  params: [
    { n: "text", req: true, ph: "Hello World" },
  ],
});
