import type { Article, ArticleSource, Language } from '@/types';

export interface RawRssItem {
  guid?: string;
  title: string;
  link: string;
  description: string;
  author?: string;
  publishedAt?: string;
  categories?: string[];
  imageUrl?: string;
}

export interface ParsedFeed {
  title: string;
  link?: string;
  language?: Language;
  items: RawRssItem[];
}

export interface FeedValidationResult {
  valid: boolean;
  reason?: string;
}

export interface RssIngestionSummary {
  sourceId: string;
  sourceName: string;
  rssUrl: string | null;
  status: 'ok' | 'skipped' | 'error';
  rawCount: number;
  importedCount: number;
  error?: string;
}

export interface ImportedArticlesPayload {
  generatedAt: string;
  summaries: RssIngestionSummary[];
  articles: Article[];
}

export type RssSourceConfig = ArticleSource;
