import { useContext } from 'react';
import { LocaleContext } from './LocaleProvider';

/**
 * Access the active language and translator. Must be used within a
 * `LocaleProvider`.
 */
export const useTranslation = () => {
  const ctx = useContext(LocaleContext);
  if (ctx == null) {
    throw new Error('useTranslation must be used within a LocaleProvider');
  }
  return ctx;
};
