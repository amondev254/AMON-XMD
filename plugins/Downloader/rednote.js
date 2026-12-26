import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "rednote",
  aliases: [],
  description: "Download videos and images from Xiaohongshu RedNote posts.",
  endpoint: "/api/downloader/rednote",
  title: "RedNote Downloader",
  params: [
    { n: "url", req: true, ph: "https://www.xiaohongshu.com/discovery/item/..." },
  ],
});
