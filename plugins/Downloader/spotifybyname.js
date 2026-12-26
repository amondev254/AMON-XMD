import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "spotifybyname",
  aliases: [],
  description: "Search a song by name and return a downloadable audio URL via YouTube.",
  endpoint: "/api/downloader/spotify-by-name",
  title: "Spotify by Name",
  params: [
    { n: "name", req: true, ph: "Blinding Lights The Weeknd" },
  ],
});
