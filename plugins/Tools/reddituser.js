import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "reddituser",
  aliases: [],
  description: "Reddit user profile, karma breakdown, gold status, mod status and account info.",
  endpoint: "/api/lookup/reddit",
  title: "Reddit User",
  params: [
    { n: "username", req: true, ph: "spez" },
  ],
});
