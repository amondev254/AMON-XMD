import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "vimeodl",
  aliases: [],
  description: "Download Vimeo videos with full metadata, views, likes and direct download URL.",
  endpoint: "/api/downloader/vimeo",
  title: "Vimeo",
  params: [
    { n: "url", req: true, ph: "https://vimeo.com/76979871" },
  ],
});
