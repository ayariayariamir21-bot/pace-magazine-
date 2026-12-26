import { ACTIVE_RSS_FEEDS } from '@/data/feeds';
import { ARTICLE_SOURCES } from '@/data/sources';
import { canonicalizeUrl } from '@/services/rss/feedValidator';
import type { Article, ArticleSource } from '@/types';

export function getAllSources(): ArticleSource[] {
  return ARTICLE_SOURCES;
}

export function getActiveFeeds(): ArticleSource[] {
  return ACTIVE_RSS_FEEDS;
}

export function getSourceById(id: string): ArticleSource | undefined {
  return ARTICLE_SOURCES.find((source) => source.id === id);
}

function normalizeTitleKey(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

/**
 * Deduplicates articles by canonical original URL first, then by normalized title.
 * Preserves the first occurrence (allowing verified/demo editorial entries to win
 * priority when passed before imported items).
 */
export function deduplicateArticles(articles: Article[]): Article[] {
  const seenUrls = new Set<string>();
  const seenTitles = new Set<string>();
  const result: Article[] = [];

  for (const article of articles) {
    const urlKey = article.originalUrl
      ? canonicalizeUrl(article.originalUrl)
      : '';
    const titleKey = normalizeTitleKey(article.title[article.originalLanguage]);

    if (urlKey && seenUrls.has(urlKey)) {
      continue;
    }
    if (titleKey && seenTitles.has(titleKey)) {
      continue;
    }

    if (urlKey) seenUrls.add(urlKey);
    if (titleKey) seenTitles.add(titleKey);
    result.push(article);
  }

  return result;
}
