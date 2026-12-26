import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "dolphin",
  aliases: [],
  description: "Chat with Dolphin AI powered by dolphinserver:24B. Ask any question and get a detailed AI response.",
  endpoint: "/api/ai/dolphin",
  title: "Dolphin AI Chat",
  params: [
    { n: "prompt", req: true, ph: "What is artificial intelligence?" },
  ],
});
