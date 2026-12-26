import { resolveCategorySlug as resolveSlug } from '@/data/demoContent';
import {
  getRepositoryArticles,
  getRepositoryCategories,
} from '@/services/content/contentRepository';
import type { CategoryInfo, CategorySlug } from '@/types';

export function getAllCategories(): CategoryInfo[] {
  const articles = getRepositoryArticles();
  return getRepositoryCategories().map((cat) => ({
    ...cat,
    articleCount: articles.filter((a) => a.category === cat.slug).length,
  }));
}

export function resolveCategorySlug(rawSlug?: string): CategorySlug | null {
  return resolveSlug(rawSlug);
}
