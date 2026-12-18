import { Animated } from 'react-native';

export interface Stage {
  at: number;
  dur: number;
}

/**
 * The whole sequence is driven by ONE `Animated.Value` that counts
 * milliseconds. Layers derive their own opacity/transform from it via
 * `interpolate`, which means:
 *   - a single native-driver animation drives everything (no drift between
 *     layers, no JS-thread coordination),
 *   - stages can overlap freely just by declaring overlapping windows,
 *   - the sequence can be scrubbed or skipped by setting the clock directly.
 */

/** Interpolate across a stage window, holding the end values outside it. */
export const ramp = (
  clock: Animated.Value,
  stage: Stage,
  from: number,
  to: number,
): Animated.AnimatedInterpolation<number> =>
  clock.interpolate({
    inputRange: [stage.at, stage.at + stage.dur],
    outputRange: [from, to],
    extrapolate: 'clamp',
  });

/**
 * Fade a layer in over `stage`, then back out over `outStage`.
 * Used for elements that hand off to the next beat (e.g. the feather yielding
 * to Krishna) rather than persisting to the end.
 */
export const rampInOut = (
  clock: Animated.Value,
  stage: Stage,
  outStage: Stage,
  peak = 1,
): Animated.AnimatedInterpolation<number> =>
  clock.interpolate({
    inputRange: [stage.at, stage.at + stage.dur, outStage.at, outStage.at + outStage.dur],
    outputRange: [0, peak, peak, 0],
    extrapolate: 'clamp',
  });

/** Degrees helper for rotate transforms. */
export const rampDeg = (
  clock: Animated.Value,
  stage: Stage,
  fromDeg: number,
  toDeg: number,
): Animated.AnimatedInterpolation<string> =>
  clock.interpolate({
    inputRange: [stage.at, stage.at + stage.dur],
    outputRange: [`${fromDeg}deg`, `${toDeg}deg`],
    extrapolate: 'clamp',
  });
