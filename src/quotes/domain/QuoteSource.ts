import type { Quote } from './types';

/**
 * Low-level data access boundary. A source knows only how to fetch raw quote
 * data from somewhere (bundled JSON, HTTP, cache). It contains no selection or
 * business logic — that lives in the repository.
 *
 * Both `LocalQuoteSource` and the future `RemoteQuoteSource` implement this,
 * so swapping the backing store is a one-line change in `QuoteProvider`.
 * Methods are async so a remote implementation is a drop-in replacement.
 */
export interface QuoteSource {
  getAll(): Promise<Quote[]>;
}
