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
 * Krishna, crowned and playing the bansuri, cropped from the master artwork.
 *
 * This replaces six rounds of hand-authored SVG silhouette. Assembling a human
 * figure from drawn primitives kept producing recognisable *objects* instead —
 * horns, a jester's cap, a bishop chess piece, a top hat on an egg — and even
 * merging the whole bust into one continuous contour only got as far as a
 * bowling pin. Illustration was the missing input, not more coordinates.
 *
 * The emergence is opacity plus a slight scale down out of the surrounding glow,
 * so he condenses out of the light rather than being pasted on top of it.
 */
export const KrishnaFigure: React.FC<Props> = ({ clock, placement }) => {
  const opacity = ramp(clock, STAGE.krishna, 0, 1);
  const scale = ramp(clock, STAGE.krishna, 1.08, 1);

  return (
    <Animated.Image
      source={require('../../../assets/branding/krishna.png')}
      resizeMode="stretch"
      style={[styles.abs, placement, { opacity, transform: [{ scale }] }]}
    />
  );
};

const styles = StyleSheet.create({
  abs: { position: 'absolute' },
});
