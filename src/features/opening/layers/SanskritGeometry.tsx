import React from 'react';
import { Animated, StyleSheet } from 'react-native';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { PALETTE, STAGE } from '../timeline';
import { ramp, rampDeg } from '../useTimeline';

interface Props {
  clock: Animated.Value;
  size: number;
}

/**
 * Sacred geometry radiating around Krishna.
 *
 * Deliberately almost-invisible: two thin concentric rings, a ring of tick
 * marks, and four diamond markers on the cardinal points. It rotates ~6°
 * across its stage — enough to feel alive, not enough to read as "spinning".
 * No Sanskrit text is used; at this scale lettering becomes noise, so the
 * reference to scripture is carried by the geometry instead.
 */
export const SanskritGeometry: React.FC<Props> = ({ clock, size }) => {
  const opacity = ramp(clock, STAGE.geometry, 0, 0.8);
  const spread = ramp(clock, STAGE.geometry, 0.86, 1);
  const spin = rampDeg(
    clock,
    { at: STAGE.geometry.at, dur: STAGE.dissolve.at - STAGE.geometry.at },
    -3,
    3,
  );

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        styles.center,
        { opacity, transform: [{ scale: spread }, { rotate: spin }] },
      ]}>
      <Svg width={size} height={size} viewBox="0 0 300 300" fill="none">
        <G stroke={PALETTE.gold} fill="none">
          <Circle cx={150} cy={150} r={144} strokeWidth={1.4} opacity={0.7} />
          <Circle cx={150} cy={150} r={132} strokeWidth={0.8} opacity={0.45} />
          <Circle cx={150} cy={150} r={104} strokeWidth={0.8} opacity={0.4} />

          {/* Tick marks between the two outer rings */}
          {TICKS.map(angle => (
            <Path
              key={angle}
              d="M150 6 L150 18"
              strokeWidth={1.4}
              strokeLinecap="round"
              opacity={0.6}
              rotation={angle}
              origin="150, 150"
            />
          ))}

          {/* Lotus petals on the inner ring, echoing the logo's mandala */}
          {PETALS.map(angle => (
            <Path
              key={`p${angle}`}
              d="M150 104 C158 116 158 128 150 138 C142 128 142 116 150 104 Z"
              strokeWidth={1}
              opacity={0.5}
              rotation={angle}
              origin="150, 150"
            />
          ))}
        </G>

        {/* Diamond markers on the cardinal points */}
        <G fill={PALETTE.gold} opacity={0.8}>
          {[0, 90, 180, 270].map(angle => (
            <Path
              key={angle}
              d="M150 0 L158 12 L150 24 L142 12 Z"
              rotation={angle}
              origin="150, 150"
            />
          ))}
        </G>
      </Svg>
    </Animated.View>
  );
};

const TICKS = Array.from({ length: 36 }, (_, i) => i * 10).filter(angle => angle % 90 !== 0);

const PETALS = Array.from({ length: 12 }, (_, i) => i * 30);

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
});
