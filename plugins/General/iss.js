import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "iss",
  aliases: [],
  description: "Real-time International Space Station position coordinates.",
  endpoint: "/api/iss-location",
  title: "ISS Location",
  params: [
  ],
});
