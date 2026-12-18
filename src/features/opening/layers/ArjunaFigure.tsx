import React from 'react';
import { Animated, StyleSheet } from 'react-native';
import { STAGE } from '../timeline';
import { ramp } from '../useTimeline';
import type { Placement } from '../artwork';

interface Props {
  clock: Animated.Value;
  placement: Placement;
  /** Travel distance for the rise-in, in points. */
  rise: number;
}

/**
 * Arjuna seated with his back to us, bow at rest, cropped from the master
 * artwork.
 *
 * Seen from behind, which is the artwork's own choice and the right one: it puts
 * the viewer in Arjuna's position looking up at Krishna, and it keeps the beat
 * about seeking an answer rather than about a battle.
 *
 * He rises into frame instead of fading in place, so he reads as arriving at the
 * scene while Krishna materialises within it.
 */
export const ArjunaFigure: React.FC<Props> = ({ clock, placement, rise }) => {
  const opacity = ramp(clock, STAGE.arjuna, 0, 1);
  const translateY = ramp(clock, STAGE.arjuna, rise, 0);

  return (
    <Animated.Image
      source={require('../../../assets/branding/arjuna.png')}
      resizeMode="stretch"
      style={[styles.abs, placement, { opacity, transform: [{ translateY }] }]}
    />
  );
};

const styles = StyleSheet.create({
  abs: { position: 'absolute' },
});
