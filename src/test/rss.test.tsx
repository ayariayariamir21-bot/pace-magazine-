import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@/i18n';
import { App } from '@/app/App';
import {
  getAllArticles,
  filterArticles,
} from '@/services/content/articleService';
import {
  loadPublishedArticles,
  resetPublishedArticlesCache,
  setPublishedArticlesForTest,
} from '@/services/content/contentRepository';
import { searchAll } from '@/services/content/searchService';
import { getSourceById, deduplicateArticles } from '@/services/rss/feedRegistry';
import { normalizeIsoDate, validateFeedUrl } from '@/services/rss/feedValidator';
import { adaptRssItemToArticle } from '@/services/rss/rssAdapter';
import { cleanWordPressResidues, parseRssXml, stripHtmlToExcerpt } from '@/services/rss/rssParser';
import { getLocalizedText } from '@/utils/formatters';
import type { Article, ArticleSource } from '@/types';

const TEST_SOURCE: ArticleSource = {
  id: 'test-source',
  name: 'Test Source',
  officialUrl: 'https://example.com',
  rssUrl: 'https://example.com/feed',
  categories: ['news'],
  language: 'fr',
  updateFrequency: 'Daily',
  termsNote: { en: 'Demo test', fr: 'Test démo' },
  availability: 'available',
  enabled: true,
  allowImages: false,
};

function makeSampleArticle(overrides: Partial<Article>): Article {
  return {
    id: 'ver-01',
    slug: 'verified-alpine-report',
    category: 'trail',
    title: { en: 'Verified Alpine Report', fr: '' },
    excerpt: { en: 'Short verified editorial summary.', fr: '' },
    author: 'iRunFar',
    publishedAt: '2026-12-25',
    readingTimeMinutes: 3,
    imageUrl: '',
    imageAlt: { en: 'Verified Alpine Report', fr: 'Verified Alpine Report' },
    isDemo: false,
    status: 'verified',
    originalLanguage: 'en',
    sourceId: 'irunfar',
    sourceName: 'iRunFar',
    originalUrl: 'https://www.irunfar.com/verified-alpine-report',
    sections: [
      {
        heading: { en: 'Summary', fr: 'Résumé' },
        paragraphs: [{ en: 'Short verified editorial summary.', fr: '' }],
      },
    ],
    ...overrides,
  };
}

afterEach(() => {
  resetPublishedArticlesCache();
  vi.restoreAllMocks();
});

describe('Stage B: Cleaning & RSS Parsing', () => {
  it('removes WordPress residues and HTML tags from excerpts', () => {
    const raw =
      '<p>A short <strong>trail</strong> film summary.</p> <p>The post Trail Film appeared first on iRunFar.</p> […]';
    expect(stripHtmlToExcerpt(raw)).toBe('A short trail film summary.');
    expect(
      cleanWordPressResidues('Texte court. L’article Ultra Alpin est apparu en premier sur Distances+.'),
    ).toBe('Texte court.');
  });

  it('rejects invalid XML, non-HTTPS feed URLs, and normalizes bad dates', () => {
    expect(() => parseRssXml('<html>no rss</html>')).toThrow();
    expect(validateFeedUrl('http://insecure.example.com/feed').valid).toBe(false);
    expect(validateFeedUrl(null).valid).toBe(false);
    expect(normalizeIsoDate('bad-date', '2026-12-26T06:00:00Z')).toBe('2026-12-26');
  });

  it('deduplicates by canonical URL and normalized title', () => {
    const a1 = adaptRssItemToArticle(
      {
        title: 'Marathon Fueling',
        link: 'https://example.com/fueling?utm_source=rss',
        description: 'One',
      },
      TEST_SOURCE,
      '2026-12-26T06:00:00Z',
    )!;
    const a2 = adaptRssItemToArticle(
      {
        title: 'Marathon Fueling!',
        link: 'https://other.example.com/copy',
        description: 'Two',
      },
      TEST_SOURCE,
      '2026-12-26T06:00:00Z',
    )!;
    expect(deduplicateArticles([a1, a2])).toHaveLength(1);
  });

  it('keeps unavailable sources documented without invented RSS URLs', () => {
    const wa = getSourceById('world-athletics');
    expect(wa?.rssUrl).toBeNull();
    expect(wa?.availability).toBe('unavailable');
  });
});

describe('Stage C: Editorial Gate & Async Public JSON Repository', () => {
  it('excludes pending_review and rejected articles from public repository', () => {
    const verified = makeSampleArticle({ id: 'v1', status: 'verified' });
    const pending = makeSampleArticle({ id: 'p1', slug: 'pending', status: 'pending_review' });
    const rejected = makeSampleArticle({ id: 'r1', slug: 'rejected', status: 'rejected' });

    setPublishedArticlesForTest([verified, pending, rejected]);
    const all = getAllArticles();

    expect(all.some((a) => a.id === 'v1')).toBe(true);
    expect(all.some((a) => a.id === 'p1')).toBe(false);
    expect(all.some((a) => a.id === 'r1')).toBe(false);
  });

  it('loads verified articles asynchronously from /data/publishedArticles.json', async () => {
    const verified = makeSampleArticle({ id: 'async-1', slug: 'async-verified-story' });
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({
        generatedAt: '2026-12-26T06:00:00Z',
        articles: [
          verified,
          makeSampleArticle({ id: 'async-pending', status: 'pending_review' }),
        ],
      }),
    } as Response);

    const result = await loadPublishedArticles(true);
    expect(result.error).toBeNull();
    expect(result.articles).toHaveLength(1);
    expect(result.articles[0]?.id).toBe('async-1');
  });

  it('handles network errors gracefully without crashing', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network down'));

    const result = await loadPublishedArticles(true);
    expect(result.error).toBe('Network down');
    expect(result.articles).toHaveLength(0);
    // Demo articles remain safely available
    expect(getAllArticles().some((a) => a.status === 'demo')).toBe(true);
  });

  it('falls back cleanly when a translation is intentionally empty', () => {
    expect(getLocalizedText({ en: 'Original English', fr: '' }, 'fr')).toBe(
      'Original English',
    );
    expect(getLocalizedText({ en: '', fr: 'Texte original français' }, 'en')).toBe(
      'Texte original français',
    );
  });

  it('searches and renders verified article with external source attribution and no image', async () => {
    const verified = makeSampleArticle({
      id: 'v-render',
      slug: 'verified-alpine-report',
      imageUrl: '',
    });
    setPublishedArticlesForTest([verified]);

    expect(filterArticles({ status: 'verified' })).toHaveLength(1);
    expect(searchAll('iRunFar').articles).toHaveLength(1);

    window.history.pushState({}, '', '/article/verified-alpine-report');
    render(<App />);

    expect(
      await screen.findByRole('link', { name: /Read Original Article/i }),
    ).toHaveAttribute('href', verified.originalUrl);
    expect(screen.getAllByText(/iRunFar/i).length).toBeGreaterThan(0);
  });
});
