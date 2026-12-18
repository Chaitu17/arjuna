import React from 'react';
import { Animated, StyleSheet } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import { PALETTE, STAGE } from '../timeline';
import { ramp } from '../useTimeline';

interface Props {
  clock: Animated.Value;
  size: number;
}

/**
 * The light the entire sequence emerges from.
 *
 * Three nested elements so the bloom reads as depth rather than a flat circle:
 *   Veil — very wide, very faint falloff; the outermost suggestion of light
 *   Halo — the mid falloff that actually lights the silhouettes
 *   Core — small, near-white gold; this is the "tiny particle" at t=0
 *
 * Deliberately built only from stacked radial gradients. An earlier version
 * drew radiating spokes, but hard-edged strokes read as a pinwheel rather than
 * "warm light behind a veil", so all directional rays were removed.
 *
 * Every animated value is applied to an `Animated.View` wrapper, never to an
 * SVG prop: react-native-svg props are set through JS, so animating them would
 * silently drag the whole timeline off the native driver.
 */
export const DivineLight: React.FC<Props> = ({ clock, size }) => {
  // The particle blooms continuously from its first appearance through the
  // light stage, so there is no visible seam between the two beats.
  const bloom = ramp(
    clock,
    { at: STAGE.particle.at, dur: STAGE.light.at + STAGE.light.dur - STAGE.particle.at },
    0.05,
    1,
  );

  const coreOpacity = ramp(clock, STAGE.particle, 0, 1);
  const haloOpacity = ramp(clock, STAGE.light, 0, 1);
  const veilOpacity = ramp(clock, STAGE.light, 0, 0.7);

  /**
   * Hands the light over to the artwork.
   *
   * This layer's job is only the first two beats — the particle and the bloom —
   * before there is anything else on screen. Once the backdrop has resolved, the
   * artwork carries its own glow, and leaving this at full strength put two
   * light sources in the frame: a flat drawn disc washing out the illustrated
   * one. It fades to a low residue rather than to nothing, which keeps a little
   * warmth in the midnight above and below the backdrop's soft edges.
   */
  const handoff = ramp(clock, STAGE.krishna, 1, 0.18);

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        styles.center,
        { opacity: handoff, transform: [{ scale: bloom }] },
      ]}>
      <Animated.View style={[StyleSheet.absoluteFill, styles.center, { opacity: veilOpacity }]}>
        <Svg width={size} height={size} viewBox="0 0 400 400">
          <Defs>
            <RadialGradient id="veil" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={PALETTE.gold} stopOpacity={0.3} />
              <Stop offset="45%" stopColor={PALETTE.gold} stopOpacity={0.14} />
              <Stop offset="100%" stopColor={PALETTE.gold} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx={200} cy={200} r={200} fill="url(#veil)" />
        </Svg>
      </Animated.View>

      <Animated.View style={[StyleSheet.absoluteFill, styles.center, { opacity: haloOpacity }]}>
        <Svg width={size} height={size} viewBox="0 0 400 400">
          <Defs>
            {/* Bright and wide: this is what the silhouettes are read against,
                so its reach determines how much of each figure is legible. */}
            <RadialGradient id="halo" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={PALETTE.goldHighlight} stopOpacity={0.92} />
              <Stop offset="30%" stopColor={PALETTE.gold} stopOpacity={0.6} />
              <Stop offset="62%" stopColor={PALETTE.gold} stopOpacity={0.24} />
              <Stop offset="100%" stopColor={PALETTE.gold} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx={200} cy={200} r={176} fill="url(#halo)" />
        </Svg>
      </Animated.View>

      <Animated.View style={[StyleSheet.absoluteFill, styles.center, { opacity: coreOpacity }]}>
        <Svg width={size} height={size} viewBox="0 0 400 400">
          <Defs>
            <RadialGradient id="core" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={PALETTE.goldHighlight} stopOpacity={1} />
              <Stop offset="45%" stopColor={PALETTE.gold} stopOpacity={0.75} />
              <Stop offset="100%" stopColor={PALETTE.gold} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx={200} cy={200} r={62} fill="url(#core)" />
        </Svg>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
