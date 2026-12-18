import React from 'react';
import { Animated, StyleSheet } from 'react-native';
import Svg, { Circle, Ellipse, Path } from 'react-native-svg';
import { PALETTE, STAGE } from '../timeline';
import { ramp } from '../useTimeline';

interface Props {
  clock: Animated.Value;
  width: number;
  height: number;
}

/**
 * The brand mark, formed in three beats rather than appearing whole:
 *   1. a centre glow
 *   2. the blue-green eye
 *   3. the gold structure (shaft + barbs)
 *
 * It forms large and centred in the light so it is unmistakably readable on its
 * own — the feather has to work as a brand mark without Krishna. It then
 * dissolves exactly as he emerges in the same spot, handing the motif over to
 * the feather already in his crown.
 *
 * An earlier version shrank it and flew it up onto his head instead. That was
 * worth abandoning: at crown scale the barbs fell below a pixel, leaving only
 * the teal eye on a thin shaft — the one saturated colour in the frame, reading
 * unmistakably as a map pin stuck to his crown.
 */
export const PeacockFeather: React.FC<Props> = ({ clock, width, height }) => {
  const { at, dur } = STAGE.feather;
  const third = dur / 3;

  const glow = ramp(clock, { at, dur: third }, 0, 1);
  const eye = ramp(clock, { at: at + third * 0.6, dur: third }, 0, 1);
  const structure = ramp(clock, { at: at + third * 1.4, dur: third * 1.6 }, 0, 1);

  const formLift = ramp(clock, { at, dur }, 12, 0);
  // Dissolves as Krishna resolves, over the first half of his stage so the two
  // overlap and the motif appears to pass from one to the other.
  const handoff = ramp(clock, { at: STAGE.krishna.at, dur: STAGE.krishna.dur * 0.5 }, 1, 0);
  const expand = ramp(clock, STAGE.krishna, 1, 1.12);

  const box = { width, height };

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        styles.center,
        { opacity: handoff, transform: [{ scale: expand }] },
      ]}>
      <Animated.View
        style={[StyleSheet.absoluteFill, styles.center, { transform: [{ translateY: formLift }] }]}>
        {/* 3. Gold structure — shaft and barbs */}
        <Animated.View style={[StyleSheet.absoluteFill, styles.center, { opacity: structure }]}>
          <Svg {...box} viewBox="0 0 200 240" fill="none">
            <Path
              d="M100 112 C101 156 101 196 100 226"
              stroke={PALETTE.featherGold}
              strokeWidth={2}
              strokeLinecap="round"
            />
            {BARB_PATHS.map(d => (
              <Path
                key={d}
                d={d}
                stroke={PALETTE.featherGold}
                strokeWidth={1.3}
                strokeLinecap="round"
                opacity={0.7}
              />
            ))}
          </Svg>
        </Animated.View>

        {/* 2. The eye — outer gold sheath, teal iris, dark core */}
        <Animated.View style={[StyleSheet.absoluteFill, styles.center, { opacity: eye }]}>
          <Svg {...box} viewBox="0 0 200 240">
            <Ellipse cx={100} cy={70} rx={36} ry={46} fill={PALETTE.featherGold} opacity={0.3} />
            <Ellipse cx={100} cy={72} rx={26} ry={34} fill={PALETTE.featherTeal} opacity={0.92} />
            <Ellipse cx={100} cy={74} rx={14} ry={19} fill={PALETTE.featherCore} />
          </Svg>
        </Animated.View>

        {/* 1. Centre glow — the first thing to exist */}
        <Animated.View style={[StyleSheet.absoluteFill, styles.center, { opacity: glow }]}>
          <Svg {...box} viewBox="0 0 200 240">
            <Circle cx={100} cy={72} r={9} fill={PALETTE.goldHighlight} />
          </Svg>
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
};

/** Barb rows: shorter and more steeply raked toward the tip. */
const BARBS = [
  { y: 122, len: 27, tilt: 7 },
  { y: 140, len: 24, tilt: 7 },
  { y: 158, len: 20, tilt: 6 },
  { y: 176, len: 16, tilt: 6 },
  { y: 194, len: 12, tilt: 5 },
];

/**
 * Barbs pre-flattened into a single list of path strings. Kept flat rather than
 * emitting a Fragment per row because react-native-svg maps children directly
 * onto native nodes and does not reliably handle Fragments inside a container.
 */
const BARB_PATHS: string[] = BARBS.flatMap(({ y, len, tilt }) => {
  const c1 = y - tilt;
  const c2 = y - tilt * 1.6;
  const end = y - tilt * 2.2;
  return [
    `M100 ${y} C ${100 - len * 0.5} ${c1}, ${100 - len * 0.8} ${c2}, ${100 - len} ${end}`,
    `M100 ${y} C ${100 + len * 0.5} ${c1}, ${100 + len * 0.8} ${c2}, ${100 + len} ${end}`,
  ];
});

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
});
