import { CHAPTERS, getChapter, getChapterName } from '../../data/chapters';
import { LANGUAGES } from '../../../i18n/types';

describe('CHAPTERS', () => {
  it('covers the eighteen chapters of the standard recension', () => {
    expect(CHAPTERS.map(c => c.number)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
    ]);
    expect(CHAPTERS.reduce((sum, c) => sum + c.verseCount, 0)).toBe(700);
  });

  it('names every chapter in every supported language', () => {
    for (const chapter of CHAPTERS) {
      for (const { code } of LANGUAGES) {
        expect(chapter.names[code].length).toBeGreaterThan(0);
      }
    }
  });

  it('falls back to English, then to the number, for unknown lookups', () => {
    expect(getChapterName(2, 'en')).toBe('Sankhya Yoga');
    expect(getChapterName(2, 'hi')).toBe('सांख्य योग');
    expect(getChapter(99)).toBeUndefined();
    expect(getChapterName(99, 'en')).toBe('99');
  });
});
