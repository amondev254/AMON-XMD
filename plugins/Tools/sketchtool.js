import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "sketchtool",
  aliases: [],
  description: "Convert any photo to a pencil sketch effect. Processing takes 10-30 seconds. Supports JPG, PNG and WEBP.",
  endpoint: "/api/tools/photo-to-sketch",
  title: "Photo to Sketch",
  params: [
    { n: "url", req: true, ph: "https://i.imgur.com/example.jpg" },
  ],
});
