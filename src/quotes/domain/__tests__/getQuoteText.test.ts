import { getQuoteText, type Quote } from '../types';

const quote: Quote = {
  id: 'x',
  chapter: 1,
  verse: 1,
  translations: {
    en: { text: 'English text' },
    hi: { text: 'हिंदी पाठ' },
  },
};

describe('getQuoteText', () => {
  it('returns the requested language when available', () => {
    expect(getQuoteText(quote, 'hi').text).toBe('हिंदी पाठ');
  });

  it('falls back to English when the language is missing', () => {
    expect(getQuoteText(quote, 'ta').text).toBe('English text');
  });

  it('falls back to any available translation when English is missing', () => {
    const onlyTamil: Quote = {
      id: 'y',
      chapter: 1,
      verse: 2,
      translations: { ta: { text: 'தமிழ்' } },
    };
    expect(getQuoteText(onlyTamil, 'hi').text).toBe('தமிழ்');
  });

  it('returns an empty string for a quote with no translations', () => {
    const empty: Quote = { id: 'z', chapter: 1, verse: 3, translations: {} };
    expect(getQuoteText(empty, 'en').text).toBe('');
  });
});
