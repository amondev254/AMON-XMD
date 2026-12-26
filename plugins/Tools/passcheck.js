import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "passcheck",
  aliases: [],
  description: "Analyse a password and get a strength score and per-check breakdown.",
  endpoint: "/api/password-strength",
  title: "Password Strength",
  params: [
    { n: "password", req: true, ph: "MyP@ss123!" },
  ],
});
