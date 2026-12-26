import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "initials",
  aliases: [],
  description: "Extract initials from a full name or phrase.",
  endpoint: "/api/texttools/initials",
  title: "Get Initials",
  params: [
    { n: "text", req: true, ph: "John Paul Smith" },
  ],
});
