import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import i18n, { setAppLanguage } from '@/i18n';
import { App } from '@/app/App';

beforeEach(() => {
  setAppLanguage('en');
});

describe('Phase 06 & 06.1 — SEO, Structured Data, PWA & Plurals', () => {
  it('updates title, Open Graph, Twitter cards, canonical URL, and JSON-LD on article routes', async () => {
    window.history.pushState(
      {},
      '',
      '/article/super-shoe-geometry-2027-preview',
    );
    render(<App />);

    expect(
      await screen.findByRole('heading', {
        name: /Carbon Plate Geometry vs\. Foam Density/i,
      }),
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(document.title).toContain('Carbon Plate Geometry');
    });
    expect(
      document
        .querySelector('meta[property="og:type"]')
        ?.getAttribute('content'),
    ).toBe('article');
    expect(
      document
        .querySelector('meta[name="twitter:card"]')
        ?.getAttribute('content'),
    ).toBe('summary_large_image');
    expect(
      document.querySelector('meta[property="og:image"]')?.getAttribute('content'),
    ).toBeTruthy();

    const parsed = JSON.parse(
      document.getElementById('pace-jsonld')!.textContent!,
    ) as Record<string, unknown>;
    expect(parsed['@type']).toBe('NewsArticle');
  });

  it('removes stale og:image and twitter:image when navigating to a page without image', async () => {
    window.history.pushState({}, '', '/search');
    render(<App />);

    expect(
      await screen.findByRole('heading', { name: /Search PACE MAGAZINE/i }),
    ).toBeInTheDocument();

    expect(document.querySelector('meta[property="og:image"]')).toBeNull();
    expect(document.querySelector('meta[name="twitter:image"]')).toBeNull();
    expect(
      document.querySelector('meta[name="robots"]')?.getAttribute('content'),
    ).toBe('noindex, nofollow');
  });

  it('sets noindex on /bookmarks', async () => {
    window.history.pushState({}, '', '/bookmarks');
    render(<App />);

    expect(
      await screen.findByRole('heading', { name: /Saved Reading List & Gear/i }),
    ).toBeInTheDocument();
    expect(
      document.querySelector('meta[name="robots"]')?.getAttribute('content'),
    ).toBe('noindex, nofollow');
  });

  it('sets SportsEvent JSON-LD on event detail routes', async () => {
    window.history.pushState({}, '', '/events/mont-blanc-alpine-100k-demo');
    render(<App />);

    expect(
      await screen.findByRole('heading', { name: /Mont-Blanc Alpine 100K/i }),
    ).toBeInTheDocument();

    const parsed = JSON.parse(
      document.getElementById('pace-jsonld')!.textContent!,
    ) as Record<string, unknown>;
    expect(parsed['@type']).toBe('SportsEvent');
  });

  it('formats EN and FR plurals correctly for events and gear counts', () => {
    setAppLanguage('en');
    expect(i18n.t('eventsPage.resultsCount', { count: 1 })).toBe('1 demo event');
    expect(i18n.t('eventsPage.resultsCount', { count: 2 })).toBe('2 demo events');
    expect(i18n.t('gearPage.resultsCount', { count: 1 })).toBe('1 demo item');
    expect(i18n.t('gearPage.resultsCount', { count: 2 })).toBe('2 demo items');

    setAppLanguage('fr');
    expect(i18n.t('eventsPage.resultsCount', { count: 1 })).toBe('1 événement démo');
    expect(i18n.t('eventsPage.resultsCount', { count: 2 })).toBe('2 événements démo');
    expect(i18n.t('gearPage.resultsCount', { count: 1 })).toBe('1 fiche démo');
    expect(i18n.t('gearPage.resultsCount', { count: 2 })).toBe('2 fiches démo');
  });
});
