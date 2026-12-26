import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "altcase",
  aliases: ["mock", "spongebob"],
  description: "Convert text to aLtErNaTiNg case. Popular SpongeBob mocking meme format.",
  endpoint: "/api/texttools/alternatecase",
  title: "Alternate Case",
  params: [
    { n: "text", req: true, ph: "hello world" },
  ],
});
