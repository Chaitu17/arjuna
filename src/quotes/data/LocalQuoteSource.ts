import type { Quote } from '../domain/types';
import type { QuoteSource } from '../domain/QuoteSource';
import { LOCAL_QUOTES } from './local/quotes';

/**
 * Serves quotes from data bundled with the app. Works fully offline and is the
 * default source today. Async signature matches `QuoteSource` so it is
 * interchangeable with a remote implementation.
 */
export class LocalQuoteSource implements QuoteSource {
  async getAll(): Promise<Quote[]> {
    return LOCAL_QUOTES;
  }
}
