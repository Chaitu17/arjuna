import React from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { PALETTE, STAGE, WORDMARK_FONT } from '../timeline';
import { ramp } from '../useTimeline';

interface Props {
  clock: Animated.Value;
}

/**
 * ARJUNA + WISDOM FOR EVERY DAY.
 *
 * Intentionally undramatic: opacity 0 -> 1 with scale 0.98 -> 1. A zoom or
 * bounce here would undercut the stillness the rest of the sequence builds.
 * The tagline trails the wordmark slightly so the eye lands on the name first.
 */
export const Wordmark: React.FC<Props> = ({ clock }) => {
  const { at, dur } = STAGE.wordmark;

  const nameOpacity = ramp(clock, { at, dur: dur * 0.8 }, 0, 1);
  const nameScale = ramp(clock, { at, dur }, 0.98, 1);
  const taglineOpacity = ramp(clock, { at: at + dur * 0.45, dur: dur * 0.7 }, 0, 1);
  // scaleX rather than width: `width` is a layout prop and cannot be driven by
  // the native driver, and wiring one to a natively-driven value corrupts the
  // animated node graph at runtime.
  const ruleScale = ramp(clock, { at: at + dur * 0.35, dur: dur * 0.8 }, 0, 1);

  return (
    <View pointerEvents="none" style={styles.wrap}>
      <Animated.Text
        style={[styles.name, { opacity: nameOpacity, transform: [{ scale: nameScale }] }]}>
        ARJUNA
      </Animated.Text>

      <Animated.View
        style={[styles.rule, { opacity: taglineOpacity, transform: [{ scaleX: ruleScale }] }]}
      />

      <Animated.View style={{ opacity: taglineOpacity }}>
        <Text style={styles.tagline}>WISDOM FOR EVERY DAY</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
  },
  name: {
    color: PALETTE.wordmark,
    fontFamily: WORDMARK_FONT,
    fontSize: 46,
    letterSpacing: 9,
    // Optical centring: the trailing letter-space pushes the word left.
    marginLeft: 9,
  },
  rule: {
    width: 132,
    height: StyleSheet.hairlineWidth,
    backgroundColor: PALETTE.gold,
    opacity: 0.6,
    marginTop: 12,
    marginBottom: 10,
  },
  tagline: {
    color: PALETTE.tagline,
    fontSize: 10,
    fontWeight: '500',
    letterSpacing: 4.5,
    marginLeft: 4.5,
  },
});
