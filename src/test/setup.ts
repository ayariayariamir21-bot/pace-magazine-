import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | null = null;
  readonly rootMargin: string = '';
  readonly scrollMargin: string = '';
  readonly thresholds: ReadonlyArray<number> = [];
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  configurable: true,
  value: MockIntersectionObserver,
});

Object.defineProperty(window, 'scrollTo', {
  writable: true,
  value: vi.fn(),
});

// Default fetch mock for /data/publishedArticles.json in jsdom
Object.defineProperty(globalThis, 'fetch', {
  writable: true,
  configurable: true,
  value: vi.fn(async () => ({
    ok: true,
    status: 200,
    json: async () => ({ generatedAt: '2026-12-26T00:00:00Z', articles: [] }),
  })),
});
