import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "extractemails",
  aliases: [],
  description: "Extract all email addresses found in a block of text.",
  endpoint: "/api/texttools/extract-emails",
  title: "Extract Emails",
  params: [
    { n: "text", req: true, ph: "Contact john@example.com or jane@test.com" },
  ],
});
