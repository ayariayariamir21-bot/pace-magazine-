import { ARTICLE_SOURCES } from '@/data/sources';
import type { ArticleSource } from '@/types';

/**
 * Active RSS feeds eligible for build-time Node.js ingestion.
 * Never fetch these directly from the browser due to CORS restrictions.
 */
export const ACTIVE_RSS_FEEDS: ArticleSource[] = ARTICLE_SOURCES.filter(
  (source) => source.enabled && source.availability === 'available' && source.rssUrl !== null,
);
