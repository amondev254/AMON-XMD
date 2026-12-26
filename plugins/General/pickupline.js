import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "pickupline",
  aliases: [],
  description: "Random clever (mostly tech) pickup line.",
  endpoint: "/api/fun/pickup-line",
  title: "Pickup Line",
  params: [
  ],
});
