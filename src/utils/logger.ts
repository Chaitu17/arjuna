import { IS_DEV } from '../config';

/**
 * Minimal logging facade. Centralising logging behind one module means we can
 * later route to a crash/analytics backend (Sentry, Crashlytics) without
 * touching call sites, and it keeps noisy `console.log` calls out of release
 * builds.
 */
type LogArgs = unknown[];

const noop = () => undefined;

export const logger = {
  debug: IS_DEV ? (...args: LogArgs) => console.log('[debug]', ...args) : noop,
  info: IS_DEV ? (...args: LogArgs) => console.info('[info]', ...args) : noop,
  warn: (...args: LogArgs) => console.warn('[warn]', ...args),
  error: (...args: LogArgs) => console.error('[error]', ...args),
};
