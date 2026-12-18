import { Platform } from 'react-native';

/**
 * Art direction for the Arjuna opening sequence.
 *
 * Every timing and colour lives here so the choreography can be re-tuned
 * without touching a single layer component. Stages overlap deliberately —
 * Krishna is still fading in as Arjuna begins to appear — which is what makes
 * the sequence read as one continuous emergence rather than a slideshow.
 */

/** Palette. Midnight blue ground with warm divine gold. */
export const PALETTE = {
  /** Deep midnight blue ground. Matches the native launch screen exactly. */
  background: '#06111F',
  /** Primary divine gold. */
  gold: '#D9A441',
  /** Warmer highlight at the core of the light. */
  goldHighlight: '#F4D27A',
  /** Peacock feather eye — outer ring. */
  featherGold: '#C89B3C',
  /** Peacock feather eye — blue-green iris. */
  featherTeal: '#1F7A8C',
  /** Peacock feather eye — deep centre. */
  featherCore: '#0A2E45',
  /** Wordmark gold. */
  wordmark: '#E8C468',
  /** Tagline, dimmer than the wordmark. */
  tagline: '#9A7C4F',
} as const;

/**
 * Stage boundaries in milliseconds from sequence start.
 * `at` is when the stage begins, `dur` how long it takes to resolve.
 */
export const STAGE = {
  /** A single tiny gold particle on near-black. */
  particle: { at: 0, dur: 200 },
  /** The particle blooms into divine light behind a veil. */
  light: { at: 200, dur: 350 },
  /** Peacock feather forms: glow -> eye -> gold structure. */
  feather: { at: 550, dur: 300 },
  /** Krishna emerges *from* the light, face in shadow. */
  krishna: { at: 850, dur: 400 },
  /** Arjuna appears in the foreground, contemplative. */
  arjuna: { at: 1050, dur: 350 },
  /** Sanskrit-inspired geometry radiates and slowly rotates. */
  geometry: { at: 1350, dur: 300 },
  /** ARJUNA + WISDOM FOR EVERY DAY settle in. */
  wordmark: { at: 1550, dur: 350 },
  /**
   * The finished composition rests.
   *
   * Without this the sequence felt rushed even at two seconds, because every
   * layer resolved at 1900ms and the dissolve began on the same frame — the
   * completed picture was never actually on screen. A title card needs to be
   * *held* to register.
   */
  hold: { at: 1900, dur: 560 },
  /** Composition recedes and the closing line arrives in its place. */
  moment: { at: 2460, dur: 480 },
  /**
   * The closing line rests.
   *
   * Generous on purpose: this beat is a held breath, and at the previous 440ms
   * it was gone before it could register as anything but a flicker.
   */
  momentHold: { at: 2940, dur: 900 },
  /** Dissolve into the app. */
  dissolve: { at: 3840, dur: 300 },
} as const;

/**
 * How long the master clock runs: everything up to but excluding the dissolve,
 * which is driven separately so a skip can dissolve from wherever it happens.
 */
export const CLOCK_MS = STAGE.dissolve.at;

/** Total wall-clock duration of the launch experience. */
export const SEQUENCE_MS = STAGE.dissolve.at + STAGE.dissolve.dur;

/**
 * Wordmark typeface.
 *
 * The logo's ARJUNA is a high-contrast classical Roman serif, and rendering it
 * in the system sans was the single biggest reason the animation did not read as
 * an extension of the logo. Didot is the closest match iOS ships; Android falls
 * back to its generic serif. Bundling Cinzel or Trajan would match exactly.
 */
export const WORDMARK_FONT = Platform.select({
  ios: 'Didot',
  default: 'serif',
});

/**
 * Collapsed timings used when the OS reports "reduce motion". The sequence
 * still plays so branding is preserved, but movement is minimised and the
 * whole thing is over quickly.
 */
export const REDUCED_MOTION_MS = 520;
