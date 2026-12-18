/**
 * Supported UI + content languages.
 *
 * Adding a new language is intentionally a two-step, low-friction change:
 *   1. Add its code here.
 *   2. Register its metadata in `LANGUAGES` and (optionally) a UI dictionary.
 * Missing UI strings or quote translations gracefully fall back to English.
 */
export type LanguageCode = 'en' | 'hi' | 'te' | 'ta' | 'kn' | 'ml' | 'mr' | 'gu';

export interface LanguageMeta {
  code: LanguageCode;
  /** English name, e.g. "Hindi". */
  label: string;
  /** Endonym rendered in the language's own script, e.g. "हिंदी". */
  nativeLabel: string;
  /** Right-to-left script. None of the initial languages are RTL, but the
   *  flag keeps the rendering pipeline RTL-ready for future additions. */
  isRTL: boolean;
}

export const DEFAULT_LANGUAGE: LanguageCode = 'en';

/**
 * Ordered list used to render language pickers. Order = rough popularity.
 */
export const LANGUAGES: readonly LanguageMeta[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', isRTL: false },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिंदी', isRTL: false },
  { code: 'te', label: 'Telugu', nativeLabel: 'తెలుగు', isRTL: false },
  { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்', isRTL: false },
  { code: 'kn', label: 'Kannada', nativeLabel: 'ಕನ್ನಡ', isRTL: false },
  { code: 'ml', label: 'Malayalam', nativeLabel: 'മലയാളം', isRTL: false },
  { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी', isRTL: false },
  { code: 'gu', label: 'Gujarati', nativeLabel: 'ગુજરાતી', isRTL: false },
] as const;

const LANGUAGE_BY_CODE: Record<LanguageCode, LanguageMeta> = LANGUAGES.reduce(
  (acc, meta) => {
    acc[meta.code] = meta;
    return acc;
  },
  {} as Record<LanguageCode, LanguageMeta>,
);

export const getLanguageMeta = (code: LanguageCode): LanguageMeta =>
  LANGUAGE_BY_CODE[code] ?? LANGUAGE_BY_CODE[DEFAULT_LANGUAGE];

export const isSupportedLanguage = (value: string | null | undefined): value is LanguageCode =>
  value != null && value in LANGUAGE_BY_CODE;
