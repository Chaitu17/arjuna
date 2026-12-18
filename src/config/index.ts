/**
 * Centralised runtime configuration and feature flags.
 *
 * Keeping this in one typed module means environment handling and rollout
 * toggles never leak as magic values across the codebase. When a backend is
 * introduced, `api.baseUrl` and `quoteSource` are the only switches needed to
 * move from local to remote data (see `QuoteProvider`).
 */

export type QuoteSourceKind = 'local' | 'remote';

/**
 * How often the cinematic launch experience (opening sequence + "a moment of
 * wisdom") plays.
 *
 * - `everyLaunch` — on every cold start, as originally art-directed.
 * - `daily`       — only the first cold start of each local calendar day.
 *
 * The trade-off: the full experience runs about 4.6 seconds. As a once-a-day
 * ritual that mirrors the one-verse-a-day product idea, that is time well
 * spent; on the fifth cold start of the same afternoon it is just latency.
 */
export type OpeningFrequency = 'everyLaunch' | 'daily';

export interface AppConfig {
  readonly appName: string;
  readonly version: string;
  readonly api: {
    readonly baseUrl: string | null;
    readonly timeoutMs: number;
  };
  /** Which data source backs the quote repository. */
  readonly quoteSource: QuoteSourceKind;
  /** How often the cinematic launch experience plays. */
  readonly openingFrequency: OpeningFrequency;
  readonly featureFlags: FeatureFlags;
}

export interface FeatureFlags {
  /** Show the favourites feature (UI is not yet built; flag reserved). */
  readonly favorites: boolean;
  /** Allow sharing the daily quote. */
  readonly sharing: boolean;
  /** Allow switching between light/dark/system themes in settings. */
  readonly themeSwitching: boolean;
}

const isDev = typeof __DEV__ !== 'undefined' && __DEV__;

export const config: AppConfig = {
  appName: 'Arjuna',
  version: '1.0.0',
  api: {
    baseUrl: null, // set when the backend exists, e.g. 'https://api.arjuna.app'
    timeoutMs: 10_000,
  },
  quoteSource: 'local',
  // Always play in development: an opening you cannot see is an opening you
  // cannot art-direct. Change the release half to 'everyLaunch' if the brand
  // moment should run on every cold start.
  openingFrequency: isDev ? 'everyLaunch' : 'daily',
  featureFlags: {
    favorites: false,
    sharing: true,
    themeSwitching: true,
  },
};

export const IS_DEV = isDev;
