/**
 * Pure, deterministic daily-quote selection.
 *
 * Given a monotonically increasing day number and the number of available
 * quotes, returns an index in [0, count). Properties guaranteed:
 *   - Deterministic: same inputs => same index (offline-safe, no RNG).
 *   - Full-cycle: every quote is shown exactly once before any repeats
 *     (no duplicate within a `count`-day window).
 *   - Non-sequential: consecutive days jump around the set rather than
 *     stepping 1, 2, 3… which feels more varied to the reader.
 *
 * This is achieved with a multiplicative step that is coprime to `count`,
 * making `day -> (day * step) mod count` a bijection over each cycle.
 */

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/** Smallest step >= count/2 that is coprime to `count`. */
export const coprimeStep = (count: number): number => {
  if (count <= 2) {
    return 1;
  }
  let step = Math.floor(count / 2);
  while (step < count && gcd(step, count) !== 1) {
    step += 1;
  }
  return gcd(step, count) === 1 ? step : 1;
};

export const selectDailyIndex = (dayNumber: number, count: number): number => {
  if (count <= 0) {
    return 0;
  }
  if (count === 1) {
    return 0;
  }
  const step = coprimeStep(count);
  const normalizedDay = ((dayNumber % count) + count) % count;
  return (normalizedDay * step) % count;
};
