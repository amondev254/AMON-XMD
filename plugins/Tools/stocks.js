import { nyxCommand } from '../../lib/nyxCommands.js';

export default nyxCommand({
  name: "stocks",
  aliases: [],
  description: "Real-time stock price, daily change and market state for any symbol via Yahoo Finance.",
  endpoint: "/api/data/stocks",
  title: "Stock Price",
  params: [
    { n: "symbol", req: true, ph: "AAPL" },
  ],
});
