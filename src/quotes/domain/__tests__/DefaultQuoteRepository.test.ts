import { DefaultQuoteRepository } from '../DefaultQuoteRepository';
import type { Quote } from '../types';
import type { QuoteSource } from '../QuoteSource';

const quotes: Quote[] = [
  {
    id: 'a',
    chapter: 2,
    verse: 47,
    sanskrit: 'karma',
    translations: { en: { text: 'Do your duty' }, hi: { text: 'कर्म करो' } },
  },
  {
    id: 'b',
    chapter: 2,
    verse: 20,
    translations: { en: { text: 'The soul is eternal', meaning: 'atman' } },
  },
  {
    id: 'c',
    chapter: 4,
    verse: 7,
    translations: { en: { text: 'Whenever dharma declines' } },
  },
];

class FakeSource implements QuoteSource {
  async getAll(): Promise<Quote[]> {
    return quotes;
  }
}

const makeRepo = () => new DefaultQuoteRepository(new FakeSource());

describe('DefaultQuoteRepository', () => {
  it('returns all quotes and total count', async () => {
    const repo = makeRepo();
    expect(await repo.getAllQuotes()).toHaveLength(3);
    expect(await repo.getTotalCount()).toBe(3);
  });

  it('finds by id and by chapter/verse', async () => {
    const repo = makeRepo();
    expect((await repo.getQuoteById('b'))?.id).toBe('b');
    expect((await repo.getByChapterVerse(4, 7))?.id).toBe('c');
    expect(await repo.getQuoteById('missing')).toBeUndefined();
  });

  it('filters by chapter', async () => {
    const repo = makeRepo();
    expect(await repo.getQuotesByChapter(2)).toHaveLength(2);
  });

  it('searches across text, meaning and sanskrit', async () => {
    const repo = makeRepo();
    expect(await repo.searchQuotes('duty')).toHaveLength(1);
    expect(await repo.searchQuotes('atman')).toHaveLength(1);
    expect(await repo.searchQuotes('karma')).toHaveLength(1);
    expect(await repo.searchQuotes('')).toHaveLength(0);
  });

  it('returns a deterministic daily quote for a given date', async () => {
    const repo = makeRepo();
    const date = new Date(2026, 0, 15);
    const first = await repo.getDailyQuote(date);
    const second = await repo.getDailyQuote(date);
    expect(first?.id).toBe(second?.id);
  });
});
