import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "fakeuser",
  aliases: [],
  description: "Generate random fake person profile data.",
  endpoint: "/api/fake-user",
  title: "Fake User",
  params: [
    { n: "nat", req: false, ph: "us" },
    { n: "count", req: false, ph: "1" },
  ],
});
