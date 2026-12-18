import type { LanguageCode } from './types';
import { DICTIONARIES, en, type StringKey } from './translations';

export type TranslateParams = Record<string, string | number>;

/**
 * The translation function signature exposed to the UI.
 */
export type TFunction = (key: StringKey, params?: TranslateParams) => string;

const interpolate = (template: string, params?: TranslateParams): string => {
  if (!params) {
    return template;
  }
  return template.replace(/\{(\w+)\}/g, (match, token: string) =>
    token in params ? String(params[token]) : match,
  );
};

/**
 * Build a translator bound to a language. Resolution order per key:
 *   language dictionary -> English fallback -> the key itself.
 * Placeholders like `{name}` are then interpolated.
 */
export const createTranslator = (language: LanguageCode): TFunction => {
  const dict = DICTIONARIES[language] ?? {};
  return (key, params) => {
    const template = dict[key] ?? en[key] ?? key;
    return interpolate(template, params);
  };
};
