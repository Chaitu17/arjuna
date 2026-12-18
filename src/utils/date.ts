/**
 * Date helpers for the daily-quote mechanism.
 *
 * All calculations are based on the device's LOCAL calendar day, never UTC.
 * This guarantees the "quote of the day" flips exactly at the user's local
 * midnight regardless of timezone, and stays identical throughout their day.
 */

/**
 * Local calendar-day key in `YYYY-MM-DD` form (timezone-safe, no UTC drift).
 * Two `Date`s on the same local day always produce the same key.
 */
export const getLocalDateKey = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Language code → IETF locale tag used for `Intl.DateTimeFormat`.
 * All supported languages are Indian-script; using the `-IN` region variant
 * ensures month/weekday names match local conventions.
 */
const LOCALE_MAP: Record<string, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  te: 'te-IN',
  ta: 'ta-IN',
  kn: 'kn-IN',
  ml: 'ml-IN',
  mr: 'mr-IN',
  gu: 'gu-IN',
};

/**
 * Returns a two-line formatted date for display on the daily quote screen.
 * Line 0: full weekday name (e.g. "Saturday" / "शनिवार").
 * Line 1: day, month name, and year (e.g. "22 August 2026").
 */
export const formatDisplayDate = (
  date: Date = new Date(),
  languageCode: string = 'en',
): { weekday: string; date: string } => {
  const locale = LOCALE_MAP[languageCode] ?? 'en-IN';
  const weekday = new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(date);
  const datePart = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
  return { weekday, date: datePart };
};

/**
 * Number of whole local days between the Unix epoch and the given date.
 * Used as a stable, monotonically-increasing seed for daily selection so the
 * value advances by exactly one each local day and never repeats.
 */
export const getLocalDayNumber = (date: Date = new Date()): number => {
  // Normalise to local midnight before measuring, so intra-day time is ignored.
  const localMidnight = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const msPerDay = 24 * 60 * 60 * 1000;
  // Subtract the timezone offset so DST changes don't shift the day boundary.
  const offsetMs = localMidnight.getTimezoneOffset() * 60 * 1000;
  return Math.floor((localMidnight.getTime() - offsetMs) / msPerDay);
};
