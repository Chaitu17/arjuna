import { config } from '../../config';
import { logger } from '../../utils/logger';
import { DefaultQuoteRepository } from '../domain/DefaultQuoteRepository';
import type { QuoteRepository } from '../domain/QuoteRepository';
import type { QuoteSource } from '../domain/QuoteSource';
import { LocalQuoteSource } from './LocalQuoteSource';
import { RemoteQuoteSource } from './RemoteQuoteSource';

/**
 * Composition root for the quote layer. This is the ONLY place that decides
 * which concrete source backs the repository. Switching from local to remote
 * is a single config change (`config.quoteSource` + `config.api.baseUrl`),
 * with zero impact on screens, hooks, or the repository itself.
 */
const createSource = (): QuoteSource => {
  if (config.quoteSource === 'remote' && config.api.baseUrl) {
    return new RemoteQuoteSource(config.api.baseUrl);
  }
  if (config.quoteSource === 'remote') {
    logger.warn('quoteSource is "remote" but api.baseUrl is not set; using local data.');
  }
  return new LocalQuoteSource();
};

let repository: QuoteRepository | null = null;

/** Lazily-instantiated singleton repository shared across the app. */
export const getQuoteRepository = (): QuoteRepository => {
  if (repository == null) {
    repository = new DefaultQuoteRepository(createSource());
  }
  return repository;
};
