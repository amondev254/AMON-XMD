import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "jwtdecode",
  aliases: [],
  description: "Decode and inspect a JWT token (without verifying signature).",
  endpoint: "/api/validate/jwt",
  title: "Validate JWT",
  params: [
    { n: "token", req: true, ph: "eyJhbGc..." },
  ],
});
