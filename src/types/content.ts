import type { ContentStatus, Language, LocalizedText } from '@/types/common';

export type CategorySlug =
  | 'news'
  | 'marathons'
  | 'gear'
  | 'training'
  | 'trail'
  | 'nutrition'
  | 'technology';

export interface Author {
  id: string;
  name: string;
  role?: LocalizedText;
}

export interface ArticleSource {
  id: string;
  name: string;
  officialUrl: string;
  rssUrl: string | null;
  categories: CategorySlug[];
  language: Language;
  updateFrequency: string;
  termsNote: LocalizedText;
  availability: 'available' | 'unavailable';
  enabled: boolean;
  allowImages: boolean;
}

export interface ArticleSection {
  heading: LocalizedText;
  paragraphs: LocalizedText[];
}

export interface Article {
  id: string;
  slug: string;
  category: CategorySlug;
  title: LocalizedText;
  excerpt: LocalizedText;
  author: string;
  authorRole?: LocalizedText;
  publishedAt: string;
  fetchedAt?: string;
  readingTimeMinutes: number;
  imageUrl: string;
  imageAlt: LocalizedText;
  imageCaption?: LocalizedText;
  featured?: boolean;
  popular?: boolean;
  isDemo: boolean;
  status: ContentStatus;
  originalLanguage: Language;
  sourceId: string;
  sourceName: string;
  originalUrl?: string;
  tag?: LocalizedText;
  sections: ArticleSection[];
}

export interface CategoryInfo {
  slug: CategorySlug;
  imageUrl: string;
  imageAlt: LocalizedText;
  articleCount: number;
  accentLabel: string;
}
