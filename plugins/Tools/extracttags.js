import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "extracttags",
  aliases: [],
  description: "Extract all hashtags from a social media post or text.",
  endpoint: "/api/texttools/extract-hashtags",
  title: "Extract Hashtags",
  params: [
    { n: "text", req: true, ph: "Love #coding and #javascript everyday" },
  ],
});
