import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { getQuoteRepository } from '../../quotes';
import type { Quote } from '../../quotes';
import { storage, StorageKeys } from '../../services/storage';
import { getLocalDateKey, getLocalDayNumber } from '../../utils/date';
import { logger } from '../../utils/logger';

type Status = 'loading' | 'ready' | 'error';

interface DailyQuoteCache {
  dateKey: string;
  quoteId: string;
}

export interface DailyQuoteResult {
  quote: Quote | null;
  status: Status;
  /** Sequential position in the rotation, 1..total (for the "Day X of N" badge). */
  dayInCycle: number;
  total: number;
  reload: () => void;
}

/**
 * Provides the quote of the day.
 *
 * Behaviour:
 *   - Reads a persisted `{ dateKey, quoteId }`; if it matches today's local
 *     date, that exact quote is reused (stable all day, survives restarts).
 *   - Otherwise computes today's deterministic quote, renders it, and persists
 *     the cache.
 * The persisted cache is what makes a future backend "Quote of the Day" a
 * drop-in swap: the repository call becomes remote while caching/offline
 * behaviour here stays identical.
 */
export const useDailyQuote = (): DailyQuoteResult => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [status, setStatus] = useState<Status>('loading');
  const [total, setTotal] = useState(0);
  const [nonce, setNonce] = useState(0);
  /** Local date the currently-shown quote was resolved for. */
  const resolvedDateRef = useRef<string | null>(null);

  const reload = useCallback(() => setNonce(n => n + 1), []);

  // Re-resolve when the app returns to the foreground on a new local day, so
  // the quote flips at midnight without needing an app relaunch.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => {
      if (
        state === 'active' &&
        resolvedDateRef.current !== null &&
        resolvedDateRef.current !== getLocalDateKey()
      ) {
        reload();
      }
    });
    return () => subscription.remove();
  }, [reload]);

  useEffect(() => {
    let cancelled = false;
    const repository = getQuoteRepository();
    const today = getLocalDateKey();

    const resolve = async () => {
      setStatus('loading');
      try {
        const count = await repository.getTotalCount();
        if (!cancelled) {
          setTotal(count);
        }

        const cached = await storage.get<DailyQuoteCache>(StorageKeys.dailyQuote);

        let resolved: Quote | undefined;
        if (cached && cached.dateKey === today) {
          resolved = await repository.getQuoteById(cached.quoteId);
        }
        if (!resolved) {
          resolved = await repository.getDailyQuote();
          if (resolved) {
            await storage.set<DailyQuoteCache>(StorageKeys.dailyQuote, {
              dateKey: today,
              quoteId: resolved.id,
            });
          }
        }

        if (cancelled) {
          return;
        }
        if (resolved) {
          resolvedDateRef.current = today;
          setQuote(resolved);
          setStatus('ready');
        } else {
          setStatus('error');
        }
      } catch (error) {
        logger.error('useDailyQuote failed', error);
        if (!cancelled) {
          setStatus('error');
        }
      }
    };

    resolve();
    return () => {
      cancelled = true;
    };
  }, [nonce]);

  const dayInCycle = total > 0 ? (getLocalDayNumber() % total) + 1 : 0;

  return { quote, status, dayInCycle, total, reload };
};
