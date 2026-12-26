import type { FeedValidationResult } from '@/services/rss/types';

export function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateFeedUrl(url: string | null | undefined): FeedValidationResult {
  if (!url || !url.trim()) {
    return { valid: false, reason: 'Missing RSS feed URL' };
  }
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== 'https:') {
      return { valid: false, reason: 'Feed URL must use HTTPS' };
    }
    return { valid: true };
  } catch {
    return { valid: false, reason: 'Malformed RSS feed URL' };
  }
}

export function normalizeIsoDate(rawDate: string | undefined, fallbackIso: string): string {
  if (!rawDate || !rawDate.trim()) {
    return fallbackIso.slice(0, 10);
  }
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) {
    return fallbackIso.slice(0, 10);
  }
  return parsed.toISOString().slice(0, 10);
}

export function canonicalizeUrl(url: string): string {
  try {
    const parsed = new URL(url.trim());
    parsed.hash = '';
    const paramsToRemove = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    paramsToRemove.forEach((param) => parsed.searchParams.delete(param));
    const normalizedPath = parsed.pathname.replace(/\/+$/, '') || '/';
    return `${parsed.origin.toLowerCase()}${normalizedPath}${parsed.search}`;
  } catch {
    return url.trim().toLowerCase();
  }
}
