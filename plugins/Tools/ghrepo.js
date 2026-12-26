import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "ghrepo",
  aliases: ["gitrepo"],
  description: "GitHub repository stats, topics and metadata.",
  endpoint: "/api/lookup/github-repo",
  title: "GitHub Repo",
  params: [
    { n: "owner", req: true, ph: "expressjs" },
    { n: "repo", req: true, ph: "express" },
  ],
});
