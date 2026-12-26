import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "twitchdl",
  aliases: [],
  description: "Download Twitch clips and VODs with streamer, duration and direct download URL.",
  endpoint: "/api/downloader/twitch",
  title: "Twitch Clip",
  params: [
    { n: "url", req: true, ph: "https://clips.twitch.tv/AmazingClumsyPrawnPicoMause-8G1K6EhqmZeqpEcG" },
  ],
});
