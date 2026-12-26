import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "lorem",
  aliases: [],
  description: "Generate Lorem Ipsum placeholder text.",
  endpoint: "/api/texttools/lorem",
  title: "Lorem Ipsum",
  params: [
    { n: "paragraphs", req: false, ph: "3" },
  ],
});
