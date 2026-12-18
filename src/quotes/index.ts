export type { Quote, QuoteText } from './domain/types';
export { getQuoteText } from './domain/types';
export type { QuoteRepository } from './domain/QuoteRepository';
export { getQuoteRepository } from './data/QuoteProvider';
export { selectDailyIndex } from './domain/dailyQuote';
export { CHAPTERS, getChapter, getChapterName } from './data/chapters';
export type { ChapterMeta } from './data/chapters';
