import type { Quote } from './types';

/**
 * The single abstraction the UI/domain depends on for quotes (Dependency
 * Inversion). Screens and hooks never touch a concrete source or hardcoded
 * data — they consume this interface, which is resolved by `QuoteProvider`.
 *
 * The method surface deliberately mirrors the planned backend API so that a
 * `RemoteQuoteSource`-backed implementation maps 1:1 onto HTTP endpoints:
 *   getDailyQuote  -> GET /quotes/daily
 *   getByChapter   -> GET /quotes?chapter=
 *   getById        -> GET /quotes/{id}
 *   getRandom      -> GET /quotes/random
 *   search         -> GET /quotes/search?q=
 */
export interface QuoteRepository {
  getAllQuotes(): Promise<Quote[]>;
  getQuoteById(id: string): Promise<Quote | undefined>;
  getQuotesByChapter(chapter: number): Promise<Quote[]>;
  getByChapterVerse(chapter: number, verse: number): Promise<Quote | undefined>;
  getRandomQuote(): Promise<Quote | undefined>;
  /**
   * Deterministic "quote of the day" for the given local date. Same date =>
   * same quote, every device, offline. Replaceable later by a backend call.
   */
  getDailyQuote(date?: Date): Promise<Quote | undefined>;
  /** Free-text search across translations, meaning and sanskrit. */
  searchQuotes(query: string): Promise<Quote[]>;
  getTotalCount(): Promise<number>;
}
