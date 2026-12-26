import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "wyr",
  aliases: ["wouldyourather"],
  description: "Random would-you-rather dilemma to spark a debate.",
  endpoint: "/api/fun/would-you-rather",
  title: "Would You Rather",
  params: [
  ],
});
