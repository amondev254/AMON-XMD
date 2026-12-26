import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "obfuscate",
  aliases: [],
  description: "Obfuscate and minify JavaScript code. Renames variables and functions with random identifiers.",
  endpoint: "/api/tools/obfuscate",
  title: "JS Obfuscator",
  params: [
    { n: "code", req: true, ph: "function hello() { return \"world\"; }" },
  ],
});
