import { getLocalDayNumber } from '../../utils/date';
import { selectDailyIndex } from './dailyQuote';
import type { Quote } from './types';
import type { QuoteRepository } from './QuoteRepository';
import type { QuoteSource } from './QuoteSource';

/**
 * Source-agnostic implementation of `QuoteRepository`. All selection and query
 * logic lives here; it delegates raw data access to an injected `QuoteSource`.
 * The same class works unchanged whether the source is local or remote.
 */
export class DefaultQuoteRepository implements QuoteRepository {
  constructor(private readonly source: QuoteSource) {}

  private cache: Quote[] | null = null;

  private async load(): Promise<Quote[]> {
    if (this.cache == null) {
      this.cache = await this.source.getAll();
    }
    return this.cache;
  }

  async getAllQuotes(): Promise<Quote[]> {
    return this.load();
  }

  async getQuoteById(id: string): Promise<Quote | undefined> {
    const quotes = await this.load();
    return quotes.find(q => q.id === id);
  }

  async getQuotesByChapter(chapter: number): Promise<Quote[]> {
    const quotes = await this.load();
    return quotes.filter(q => q.chapter === chapter);
  }

  async getByChapterVerse(chapter: number, verse: number): Promise<Quote | undefined> {
    const quotes = await this.load();
    return quotes.find(q => q.chapter === chapter && q.verse === verse);
  }

  async getRandomQuote(): Promise<Quote | undefined> {
    const quotes = await this.load();
    if (quotes.length === 0) {
      return undefined;
    }
    return quotes[Math.floor(Math.random() * quotes.length)];
  }

  async getDailyQuote(date: Date = new Date()): Promise<Quote | undefined> {
    const quotes = await this.load();
    if (quotes.length === 0) {
      return undefined;
    }
    const index = selectDailyIndex(getLocalDayNumber(date), quotes.length);
    return quotes[index];
  }

  async searchQuotes(query: string): Promise<Quote[]> {
    const quotes = await this.load();
    const q = query.trim().toLowerCase();
    if (!q) {
      return [];
    }
    return quotes.filter(quote => {
      if (quote.sanskrit?.toLowerCase().includes(q)) {
        return true;
      }
      if (quote.transliteration?.toLowerCase().includes(q)) {
        return true;
      }
      return Object.values(quote.translations).some(
        t => t?.text.toLowerCase().includes(q) || t?.meaning?.toLowerCase().includes(q),
      );
    });
  }

  async getTotalCount(): Promise<number> {
    const quotes = await this.load();
    return quotes.length;
  }
}
