import {
  DEMO_ARTICLES,
  DEMO_CATEGORIES,
  DEMO_EVENTS,
  DEMO_PRODUCTS,
} from '@/data/demoContent';
import { deduplicateArticles } from '@/services/rss/feedRegistry';
import type { Article, CategoryInfo, GearProduct, MarathonEvent } from '@/types';

interface PublishedJsonPayload {
  generatedAt?: string;
  articles?: Article[];
}

const PUBLIC_PUBLISHED_URL = '/data/publishedArticles.json';
const INLINE_PUBLISHED_SCRIPT_ID = '__PACE_PUBLISHED__';

function sanitizePublicArticles(raw: unknown): Article[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  return (raw as Article[]).filter(
    (article) => article && article.status === 'verified',
  );
}

function readInlinePrerenderedArticles(): Article[] | null {
  if (typeof document === 'undefined') {
    return null;
  }
  try {
    const el = document.getElementById(INLINE_PUBLISHED_SCRIPT_ID);
    if (!el?.textContent) {
      return null;
    }
    const parsed = JSON.parse(el.textContent) as PublishedJsonPayload;
    return sanitizePublicArticles(parsed.articles ?? parsed);
  } catch {
    return null;
  }
}

const initialInline = readInlinePrerenderedArticles();

let cachedPublishedArticles: Article[] = initialInline ?? [];
let hasLoaded = initialInline !== null;
let loadError: string | null = null;
let inFlightPromise: Promise<Article[]> | null = null;

/**
 * Loads ONLY explicitly approved (`status === "verified"`) published articles
 * asynchronously from `/data/publishedArticles.json` (or from SSG-injected
 * `#__PACE_PUBLISHED__` payload when already pre-rendered).
 */
export async function loadPublishedArticles(force = false): Promise<{
  articles: Article[];
  error: string | null;
}> {
  if (typeof window === 'undefined') {
    return { articles: cachedPublishedArticles, error: null };
  }
  if (hasLoaded && !force) {
    return { articles: cachedPublishedArticles, error: loadError };
  }
  if (inFlightPromise && !force) {
    const articles = await inFlightPromise;
    return { articles, error: loadError };
  }

  inFlightPromise = (async () => {
    try {
      const response = await fetch(PUBLIC_PUBLISHED_URL, {
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const payload = (await response.json()) as PublishedJsonPayload;
      cachedPublishedArticles = sanitizePublicArticles(payload.articles);
      loadError = null;
    } catch (error) {
      loadError = error instanceof Error ? error.message : 'Network error';
      cachedPublishedArticles = [];
    } finally {
      hasLoaded = true;
      inFlightPromise = null;
    }
    return cachedPublishedArticles;
  })();

  const articles = await inFlightPromise;
  return { articles, error: loadError };
}

export function hydratePublishedArticles(articles: Article[]): void {
  cachedPublishedArticles = sanitizePublicArticles(articles);
  hasLoaded = true;
  loadError = null;
}

export function getPublishedArticles(): Article[] {
  return cachedPublishedArticles;
}

export function getPublishedLoadError(): string | null {
  return loadError;
}

export function getRepositoryArticles(): Article[] {
  return deduplicateArticles([...cachedPublishedArticles, ...DEMO_ARTICLES]);
}

export function getRepositoryEvents(): MarathonEvent[] {
  return DEMO_EVENTS;
}

export function getRepositoryProducts(): GearProduct[] {
  return DEMO_PRODUCTS;
}

export function getRepositoryCategories(): CategoryInfo[] {
  return DEMO_CATEGORIES;
}

/** Test helpers for deterministic Vitest isolation */
export function setPublishedArticlesForTest(articles: Article[]): void {
  cachedPublishedArticles = sanitizePublicArticles(articles);
  hasLoaded = true;
  loadError = null;
}

export function resetPublishedArticlesCache(): void {
  cachedPublishedArticles = [];
  hasLoaded = false;
  loadError = null;
  inFlightPromise = null;
}
