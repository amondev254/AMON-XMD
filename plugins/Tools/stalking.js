import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "stalking",
  aliases: ["githubstalk"],
  description: "Deep-dive a GitHub user: bio, location, followers, following, gists and top repos.",
  endpoint: "/api/stalk/github",
  title: "GitHub",
  params: [
    { n: "username", req: true, ph: "torvalds" },
  ],
});
