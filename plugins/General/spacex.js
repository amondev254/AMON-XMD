import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "spacex",
  aliases: [],
  description: "Get the most recent SpaceX launch — mission name, date, success status and links.",
  endpoint: "/api/data/spacex",
  title: "Latest SpaceX Launch",
  params: [
  ],
});
