import { useCallback, useEffect, useState } from 'react';
import { config } from '../../config';
import { storage, StorageKeys } from '../../services/storage';
import { getLocalDateKey } from '../../utils/date';

/**
 * Phases of the launch experience.
 *
 * `resolving` exists so we never flash the wrong screen while we read the
 * "have we already played this today?" flag off disk.
 *
 * There is no separate interstitial phase: the closing "a moment of wisdom"
 * beat is part of the opening sequence itself, so the launch reads as one
 * continuous piece rather than an animation followed by another screen.
 */
export type LaunchPhase = 'resolving' | 'sequence' | 'app';

/**
 * Decides how much of the launch experience to play, and advances through it.
 *
 * Frequency is governed by `config.openingFrequency`, not decided here — see
 * that flag for the reasoning behind the default.
 */
export const useLaunchPhase = () => {
  const [phase, setPhase] = useState<LaunchPhase>('resolving');

  useEffect(() => {
    let cancelled = false;

    (async () => {
      if (config.openingFrequency === 'everyLaunch') {
        setPhase('sequence');
        return;
      }

      const today = getLocalDateKey();
      const lastShown = await storage.get<string>(StorageKeys.openingShown);
      if (cancelled) {
        return;
      }

      if (lastShown === today) {
        setPhase('app');
        return;
      }

      // Record immediately rather than on completion: if the user kills the app
      // mid-sequence we still treat today's moment as spent, so a crash loop or
      // an impatient user can't be shown the opening repeatedly.
      await storage.set(StorageKeys.openingShown, today);
      if (!cancelled) {
        setPhase('sequence');
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const advance = useCallback(() => {
    setPhase(current => (current === 'sequence' ? 'app' : current));
  }, []);

  return { phase, advance };
};
