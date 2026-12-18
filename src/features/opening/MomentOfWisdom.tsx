import React from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from '../../i18n';
import { PALETTE, STAGE, WORDMARK_FONT } from './timeline';
import { ramp } from './useTimeline';

interface Props {
  clock: Animated.Value;
}

/**
 * The closing beat of the launch experience: the threshold between the brand
 * moment and the app.
 *
 * It still carries no verse data. Anything printed here about today's shloka is
 * something the home screen then cannot reveal. What it *can* do — and what a
 * lone held line on empty midnight could not — is sit on top of the dimmed
 * Krishna–Arjuna scene and promise the verse without speaking it.
 */
export const MomentOfWisdom: React.FC<Props> = ({ clock }) => {
  const { t } = useTranslation();

  const opacity = ramp(clock, STAGE.moment, 0, 1);
  const lift = ramp(clock, STAGE.moment, 12, 0);
  const subtitleOpacity = ramp(
    clock,
    { at: STAGE.moment.at + STAGE.moment.dur * 0.45, dur: STAGE.moment.dur },
    0,
    1,
  );
  const ruleScale = ramp(
    clock,
    { at: STAGE.moment.at + STAGE.moment.dur * 0.5, dur: STAGE.moment.dur },
    0,
    1,
  );

  return (
    <View pointerEvents="none" style={styles.root}>
      <Animated.View style={[styles.block, { opacity, transform: [{ translateY: lift }] }]}>
        <Text style={styles.ornament}>ॐ</Text>
        <Text style={styles.title}>{t('opening.moment')}</Text>
        <Animated.View style={[styles.rule, { transform: [{ scaleX: ruleScale }] }]} />
        <Animated.Text style={[styles.subtitle, { opacity: subtitleOpacity }]}>
          {t('opening.awaiting')}
        </Animated.Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 36,
  },
  block: {
    alignItems: 'center',
  },
  ornament: {
    color: PALETTE.gold,
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 16,
    opacity: 0.92,
  },
  title: {
    color: PALETTE.wordmark,
    fontFamily: WORDMARK_FONT,
    fontSize: 24,
    letterSpacing: 1.4,
    textAlign: 'center',
  },
  rule: {
    width: 56,
    height: StyleSheet.hairlineWidth,
    backgroundColor: PALETTE.gold,
    opacity: 0.5,
    marginTop: 18,
    marginBottom: 16,
  },
  subtitle: {
    color: PALETTE.tagline,
    fontSize: 13,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
});
