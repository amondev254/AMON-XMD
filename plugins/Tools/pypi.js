import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "pypi",
  aliases: [],
  description: "Look up any Python package on PyPI — version, author, license and links.",
  endpoint: "/api/lookup/pypi",
  title: "PyPI Package",
  params: [
    { n: "package", req: true, ph: "requests" },
  ],
});
