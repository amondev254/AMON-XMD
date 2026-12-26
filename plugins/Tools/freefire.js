import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "freefire",
  aliases: [],
  description: "Generate a fake Free Fire player profile with custom username. Returns realistic stats and lobby data.",
  endpoint: "/api/tools/fake-freefire",
  title: "Fake Free Fire",
  params: [
    { n: "username", req: false, ph: "xhclinton" },
  ],
});
