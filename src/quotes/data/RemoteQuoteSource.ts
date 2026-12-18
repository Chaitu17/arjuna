import type { Quote } from '../domain/types';
import type { QuoteSource } from '../domain/QuoteSource';

/**
 * Placeholder for the future HTTP-backed source. It intentionally implements
 * the same `QuoteSource` contract, so enabling a backend is a matter of
 * fleshing this out and flipping `config.quoteSource` to `'remote'` in
 * `QuoteProvider` — no UI or repository changes required.
 *
 * Expected endpoint (see QuoteRepository docs): GET {baseUrl}/quotes
 */
export class RemoteQuoteSource implements QuoteSource {
  constructor(private readonly baseUrl: string) {}

  async getAll(): Promise<Quote[]> {
    // Example shape (to implement when the backend is live):
    // const res = await fetch(`${this.baseUrl}/quotes`);
    // return (await res.json()) as Quote[];
    throw new Error(`RemoteQuoteSource is not implemented yet (baseUrl: ${this.baseUrl})`);
  }
}
