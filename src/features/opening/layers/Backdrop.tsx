import React from 'react';
import { Animated, StyleSheet } from 'react-native';
import { STAGE } from '../timeline';
import { ramp } from '../useTimeline';
import type { Placement } from '../artwork';

interface Props {
  clock: Animated.Value;
  placement: Placement;
}

/**
 * The lit scene the figures stand in: the master artwork's glow, blurred.
 *
 * This layer exists to solve a compositing problem rather than for its own sake.
 * The figure crops have bright golden interiors, so placed directly on the
 * midnight ground their feathered edges still read as rectangles no matter how
 * soft the feather. Behind them, a blurred copy of the same artwork gives every
 * figure edge a surrounding colour that matches it exactly — because it is the
 * same pixels — and the seams stop existing.
 *
 * It arrives across the feather and Krishna stages so the light appears to
 * deepen into a place, rather than a photograph cutting in.
 */
export const Backdrop: React.FC<Props> = ({ clock, placement }) => {
  const opacity = ramp(
    clock,
    { at: STAGE.feather.at, dur: STAGE.krishna.at + STAGE.krishna.dur - STAGE.feather.at },
    0,
    1,
  );
  // Settles inward a touch as it resolves, so the glow feels like it is drawing
  // together rather than sitting still.
  const scale = ramp(clock, STAGE.krishna, 1.06, 1);

  return (
    <Animated.Image
      source={require('../../../assets/branding/backdrop.png')}
      resizeMode="stretch"
      style={[styles.abs, placement, { opacity, transform: [{ scale }] }]}
    />
  );
};

const styles = StyleSheet.create({
  abs: { position: 'absolute' },
});
