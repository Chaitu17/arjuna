import { createTranslator } from '../translate';
import { DICTIONARIES, en, type StringKey } from '../translations';
import { LANGUAGES } from '../types';

describe('createTranslator', () => {
  it('returns the language string when present', () => {
    const t = createTranslator('hi');
    expect(t('tab.quote')).toBe('श्लोक');
  });

  it('interpolates parameters', () => {
    const t = createTranslator('en');
    expect(t('daily.chapterVerse', { chapter: 2, verse: 47 })).toBe('Chapter 2 · Verse 47');
  });

  it('leaves unknown placeholders untouched', () => {
    const t = createTranslator('en');
    expect(t('daily.of', {})).toBe('of {total}');
  });

  it('returns the key itself when it exists in no dictionary', () => {
    const t = createTranslator('en');
    expect(t('does.not.exist' as StringKey)).toBe('does.not.exist');
  });
});

/**
 * Guards against the failure mode where a new UI string is added to the
 * canonical English dictionary but never translated: the app silently renders
 * English inside an otherwise-localised screen. Failing loudly here is far
 * cheaper than discovering it on a user's device.
 */
describe('translation completeness', () => {
  const englishKeys = Object.keys(en) as StringKey[];

  it.each(LANGUAGES.map(l => l.code))('"%s" defines every English key', code => {
    const dictionary = DICTIONARIES[code];
    const missing = englishKeys.filter(key => dictionary[key] === undefined);
    expect(missing).toEqual([]);
  });
});
