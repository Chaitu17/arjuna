import type { LanguageCode } from '../types';
import { en, type Dictionary } from './en';
import { hi } from './hi';
import { te } from './te';
import { ta } from './ta';
import { kn } from './kn';
import { ml } from './ml';
import { mr } from './mr';
import { gu } from './gu';

/**
 * Registry of UI dictionaries by language. English is complete (canonical);
 * others are partial and fall back to English per-key. To localise the UI into
 * a new language, add its partial dictionary here — no other change needed.
 */
export const DICTIONARIES: Record<LanguageCode, Partial<Dictionary>> = {
  en,
  hi,
  te,
  ta,
  kn,
  ml,
  mr,
  gu,
};

export { en };
export type { Dictionary, StringKey } from './en';
