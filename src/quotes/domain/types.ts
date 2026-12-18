import type { LanguageCode } from '../../i18n/types';

/**
 * A single localized rendering of a verse.
 */
export interface QuoteText {
  /** The translated verse text. */
  text: string;
  /** Optional expanded commentary/meaning. */
  meaning?: string;
}

/**
 * Locale-agnostic verse entity.
 *
 * Language is data, not shape: adding a language means adding a key to
 * `translations`, never changing this type. UI reads through
 * `getQuoteText()` which applies English fallback for missing locales.
 * Note: user state (e.g. favourite) is intentionally NOT stored here — it
 * lives in the favourites store, keeping content and user state separate.
 */
export interface Quote {
  id: string;
  chapter: number;
  verse: number;
  /** Original Devanagari Sanskrit shloka. */
  sanskrit?: string;
  /** Romanized pronunciation, shared across UI languages. */
  transliteration?: string;
  translations: Partial<Record<LanguageCode, QuoteText>>;
}

/**
 * Resolve the best available text for a quote in the requested language,
 * falling back to English, then to any available translation.
 */
export const getQuoteText = (quote: Quote, language: LanguageCode): QuoteText => {
  const preferred = quote.translations[language];
  if (preferred) {
    return preferred;
  }
  const english = quote.translations.en;
  if (english) {
    return english;
  }
  const anyAvailable = Object.values(quote.translations)[0];
  return anyAvailable ?? { text: '' };
};
