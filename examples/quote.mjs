import { illustrativeQuote } from '../src/quote.mjs';

for (const [gross, networkCost] of [[2_000_000n, 5_000n], [100n, 100n]]) {
  const quote = illustrativeQuote(gross, networkCost);
  console.log('Fictional quote (lamports)', quote);
  console.log(quote.net < 0n ? `Net cost: ${-quote.net}` : `Net recovery: ${quote.net}`);
}
