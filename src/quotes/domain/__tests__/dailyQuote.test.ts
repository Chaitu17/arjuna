import { coprimeStep, selectDailyIndex } from '../dailyQuote';

describe('selectDailyIndex', () => {
  it('returns 0 for empty or single-item sets', () => {
    expect(selectDailyIndex(123, 0)).toBe(0);
    expect(selectDailyIndex(123, 1)).toBe(0);
  });

  it('always returns an in-range index', () => {
    const count = 25;
    for (let day = 0; day < 200; day += 1) {
      const index = selectDailyIndex(day, count);
      expect(index).toBeGreaterThanOrEqual(0);
      expect(index).toBeLessThan(count);
    }
  });

  it('is deterministic for the same day', () => {
    expect(selectDailyIndex(42, 25)).toBe(selectDailyIndex(42, 25));
  });

  it('produces no repeats within one full cycle (each quote once)', () => {
    const count = 25;
    const seen = new Set<number>();
    for (let day = 0; day < count; day += 1) {
      seen.add(selectDailyIndex(day, count));
    }
    expect(seen.size).toBe(count);
  });

  it('handles negative day numbers without going out of range', () => {
    const index = selectDailyIndex(-3, 25);
    expect(index).toBeGreaterThanOrEqual(0);
    expect(index).toBeLessThan(25);
  });

  it('advances to a different quote on consecutive days', () => {
    expect(selectDailyIndex(10, 25)).not.toBe(selectDailyIndex(11, 25));
  });
});

describe('coprimeStep', () => {
  it('returns a value coprime to count', () => {
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    [7, 12, 25, 100].forEach(count => {
      expect(gcd(coprimeStep(count), count)).toBe(1);
    });
  });
});
