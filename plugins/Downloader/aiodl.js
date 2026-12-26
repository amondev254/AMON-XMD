import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "aiodl",
  aliases: [],
  description: "Download from 50+ platforms including TikTok, Instagram, YouTube, Reddit, Spotify, SoundCloud and more via a single endpoint.",
  endpoint: "/api/downloader/aio",
  title: "All-In-One Downloader",
  params: [
    { n: "url", req: true, ph: "https://www.tiktok.com/@user/video/123" },
  ],
});
