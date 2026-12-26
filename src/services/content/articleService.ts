import { getRepositoryArticles } from '@/services/content/contentRepository';
import type { Article, CategorySlug, ContentStatus } from '@/types';

export interface ArticleFilterOptions {
  category?: CategorySlug | 'all';
  status?: ContentStatus | 'all';
  sourceId?: string | 'all';
  query?: string;
  sortBy?: 'latest' | 'popular';
}

export function getAllArticles(): Article[] {
  return getRepositoryArticles();
}

export function getFeaturedArticle(): Article {
  const articles = getRepositoryArticles();
  return articles.find((a) => a.featured) ?? articles[0]!;
}

export function getArticleBySlug(slug: string | undefined): Article | undefined {
  if (!slug) return undefined;
  return getRepositoryArticles().find((article) => article.slug === slug);
}

export function getArticlesByCategory(category: CategorySlug): Article[] {
  return getRepositoryArticles().filter((article) => article.category === category);
}

export function getPopularArticles(limit = 4): Article[] {
  return getRepositoryArticles()
    .filter((article) => article.popular)
    .slice(0, limit);
}

export function getAdjacentArticles(slug: string | undefined): {
  previous: Article | undefined;
  next: Article | undefined;
} {
  const articles = getRepositoryArticles();
  const index = articles.findIndex((article) => article.slug === slug);
  if (index < 0) return { previous: undefined, next: undefined };
  return {
    previous: index > 0 ? articles[index - 1] : undefined,
    next: index < articles.length - 1 ? articles[index + 1] : undefined,
  };
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const all = getRepositoryArticles().filter((item) => item.id !== article.id);
  const sameCategory = all.filter((item) => item.category === article.category);
  const otherCategory = all.filter((item) => item.category !== article.category);
  return [...sameCategory, ...otherCategory].slice(0, limit);
}

export function filterArticles(options: ArticleFilterOptions): Article[] {
  const {
    category = 'all',
    status = 'all',
    sourceId = 'all',
    query = '',
    sortBy = 'latest',
  } = options;
  const normalized = query.trim().toLowerCase();

  const list = getRepositoryArticles().filter((article) => {
    if (category !== 'all' && article.category !== category) return false;
    if (status !== 'all' && article.status !== status) return false;
    if (sourceId !== 'all' && article.sourceId !== sourceId) return false;
    if (!normalized) return true;
    return `${article.title.en} ${article.title.fr} ${article.excerpt.en} ${article.excerpt.fr} ${article.author} ${article.sourceName} ${article.category}`
      .toLowerCase()
      .includes(normalized);
  });

  if (sortBy === 'popular') {
    return [...list].sort(
      (a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)),
    );
  }
  return [...list].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
