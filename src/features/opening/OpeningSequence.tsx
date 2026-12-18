import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Pressable,
  StatusBar,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { CLOCK_MS, PALETTE, REDUCED_MOTION_MS, STAGE } from './timeline';
import { ramp } from './useTimeline';
import { layout } from './artwork';
import { DivineLight } from './layers/DivineLight';
import { PeacockFeather } from './layers/PeacockFeather';
import { Backdrop } from './layers/Backdrop';
import { KrishnaFigure } from './layers/KrishnaFigure';
import { ArjunaFigure } from './layers/ArjunaFigure';
import { SanskritGeometry } from './layers/SanskritGeometry';
import { Wordmark } from './layers/Wordmark';
import { MomentOfWisdom } from './MomentOfWisdom';

interface Props {
  onComplete: () => void;
}

/** Top of the wordmark block, as a fraction of screen height. */
const WORDMARK_Y = 0.78;

/**
 * The cinematic opening: darkness -> light -> feather -> Krishna -> Arjuna ->
 * geometry -> wordmark -> a held closing line -> dissolve.
 *
 * Design notes:
 * - A single `Animated.Value` counts milliseconds and every layer derives its
 *   own opacity/transform from it. One native-driver animation drives the whole
 *   composition, so layers cannot drift out of sync and stages can overlap just
 *   by declaring overlapping windows in `timeline.ts`.
 * - The first beats are drawn (a particle, a bloom, the feather forming); the
 *   figures are crops of the master artwork, positioned by `artwork.ts`. The
 *   drawn light hands over to the artwork's own glow as the backdrop arrives, so
 *   the two never both claim to be the light source.
 * - Tapping anywhere skips ahead. A first-run brand moment is welcome; being
 *   made to sit through it on every cold start is not.
 * - When the OS reports "reduce motion" we render the *resolved* composition
 *   and simply cross-fade it in. Speeding the animation up would still be
 *   motion; this removes it.
 */
export const OpeningSequence: React.FC<Props> = ({ onComplete }) => {
  const { width, height } = useWindowDimensions();
  const clock = useRef(new Animated.Value(0)).current;
  const exit = useRef(new Animated.Value(1)).current;
  const [reduceMotion, setReduceMotion] = useState<boolean | null>(null);
  const finished = useRef(false);

  /** Fade the composition out, then hand off. Safe to call more than once. */
  const finish = useCallback(() => {
    if (finished.current) {
      return;
    }
    finished.current = true;
    Animated.timing(exit, {
      toValue: 0,
      duration: STAGE.dissolve.dur,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start(() => onComplete());
  }, [exit, onComplete]);

  // Resolve the accessibility preference before starting, so we never play
  // motion and then retract it.
  useEffect(() => {
    let cancelled = false;
    AccessibilityInfo.isReduceMotionEnabled()
      .then(enabled => {
        if (!cancelled) {
          setReduceMotion(enabled);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setReduceMotion(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (reduceMotion === null) {
      return;
    }

    if (reduceMotion) {
      // Jump straight to the end state; the only change over time is opacity.
      clock.setValue(CLOCK_MS);
      const timer = setTimeout(finish, REDUCED_MOTION_MS);
      return () => clearTimeout(timer);
    }

    const animation = Animated.timing(clock, {
      toValue: CLOCK_MS,
      duration: CLOCK_MS,
      // Linear: the clock is a timeline, so easing belongs to individual
      // stages, not to time itself.
      easing: Easing.linear,
      useNativeDriver: true,
    });
    animation.start(({ finished: done }) => {
      if (done) {
        finish();
      }
    });
    return () => animation.stop();
  }, [reduceMotion, clock, finish]);

  const art = layout(width, height);

  // The drawn light blooms where the artwork's own glow will be, centred on
  // Krishna's face, so the handoff between them lands in the same place.
  const lightSize = width * 1.5;
  const lightY = art.krishna.top + art.krishna.height * 0.5;

  // The feather forms in that same light, then dissolves as Krishna resolves.
  const featherH = width * 0.46;
  const featherW = featherH * (200 / 240);

  // A crisp ring behind Krishna's head. The backdrop carries a mandala too, but
  // blurred into the glow; this puts a defined edge back on it.
  const geometrySize = width * 0.72;

  // The whole scene lifts a few points as the wordmark settles, which reads as
  // the composition "coming to rest".
  const settle = ramp(clock, STAGE.wordmark, 0, -10);

  // The composition recedes to hand the frame over to the closing line. This is
  // a cross-fade inside one component rather than a separate screen, so the
  // launch reads as a single continuous piece instead of animation-then-screen.
  // Fully leaves before the closing beat. Holding it underneath made the
  // second screen feel like a caption on top of the landing art, which is the
  // opposite of a clean handoff.
  const sceneOpacity = ramp(clock, STAGE.moment, 1, 0);

  if (reduceMotion === null) {
    // Hold the ground colour rather than flashing white while we wait.
    return <View style={styles.root} />;
  }

  return (
    <Pressable
      style={styles.root}
      accessibilityRole="button"
      accessibilityLabel="Skip introduction"
      onPress={finish}>
      <StatusBar barStyle="light-content" backgroundColor={PALETTE.background} />

      <Animated.View style={[StyleSheet.absoluteFill, { opacity: exit }]}>
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            { opacity: sceneOpacity, transform: [{ translateY: settle }] },
          ]}>
          {/* The lit scene the figures stand in */}
          <Backdrop clock={clock} placement={art.backdrop} />

          {/* Drawn light: the opening particle and bloom, before the artwork's
              own glow takes over */}
          <View
            style={[
              styles.abs,
              {
                top: lightY - lightSize / 2,
                left: (width - lightSize) / 2,
                width: lightSize,
                height: lightSize,
              },
            ]}>
            <DivineLight clock={clock} size={lightSize} />
          </View>

          {/* Sacred geometry, behind the figures */}
          <View
            style={[
              styles.abs,
              {
                top: lightY - geometrySize / 2,
                left: (width - geometrySize) / 2,
                width: geometrySize,
                height: geometrySize,
              },
            ]}>
            <SanskritGeometry clock={clock} size={geometrySize} />
          </View>

          {/* Peacock feather: forms in the light, dissolves into his crown */}
          <View
            style={[
              styles.abs,
              {
                top: lightY - featherH / 2,
                left: (width - featherW) / 2,
                width: featherW,
                height: featherH,
              },
            ]}>
            <PeacockFeather clock={clock} width={featherW} height={featherH} />
          </View>

          <KrishnaFigure clock={clock} placement={art.krishna} />
          <ArjunaFigure clock={clock} placement={art.arjuna} rise={height * 0.04} />

          {/* Wordmark */}
          <View style={[styles.abs, styles.wordmarkRow, { top: height * WORDMARK_Y }]}>
            <Wordmark clock={clock} />
          </View>
        </Animated.View>

        {/* Closing beat, cross-fading in as the composition recedes */}
        <MomentOfWisdom clock={clock} />
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: PALETTE.background,
    overflow: 'hidden',
  },
  abs: {
    position: 'absolute',
  },
  wordmarkRow: {
    left: 0,
    right: 0,
  },
});
