import { isSafeHttpUrl, normalizeIsoDate } from '@/services/rss/feedValidator';
import type { RawRssItem } from '@/services/rss/types';
import type { Article, ArticleSource, CategorySlug } from '@/types';

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

function simpleHash(input: string): string {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash.toString(36);
}

function inferCategory(item: RawRssItem, source: ArticleSource): CategorySlug {
  const haystack = `${item.title} ${item.description} ${(item.categories ?? []).join(' ')}`.toLowerCase();

  if (/\b(trail|utmb|ultra|mountain|montagne|vertical|skyrun)\b/.test(haystack)) {
    return 'trail';
  }
  if (/\b(garmin|coros|suunto|polar|gps|watch|montre|hrv|sensor|firmware|wearable)\b/.test(haystack)) {
    return 'technology';
  }
  if (/\b(shoe|chaussure|carbon|carbone|foam|review|gear|apparel|vest|gel)\b/.test(haystack)) {
    return 'gear';
  }
  if (/\b(marathon|half-marathon|semi-marathon|42\.195|boston|berlin|london|paris)\b/.test(haystack)) {
    return 'marathons';
  }
  if (/\b(nutrition|fueling|carb|glucide|hydration|electrolyte|gel|diet)\b/.test(haystack)) {
    return 'nutrition';
  }
  if (/\b(training|workout|threshold|seuil|vo2|recovery|interval|plan)\b/.test(haystack)) {
    return 'training';
  }

  return source.categories[0] ?? 'news';
}

export function adaptRssItemToArticle(
  item: RawRssItem,
  source: ArticleSource,
  fetchedAtIso: string,
): Article | null {
  if (!item.title.trim() || !isSafeHttpUrl(item.link)) {
    return null;
  }

  const publishedAt = normalizeIsoDate(item.publishedAt, fetchedAtIso);
  const category = inferCategory(item, source);
  const idSuffix = simpleHash(`${source.id}:${item.guid ?? item.link}`);
  const id = `rss-${source.id}-${idSuffix}`;
  const slugBase = slugify(item.title) || idSuffix;
  const slug = `${source.id}-${slugBase}-${idSuffix.slice(0, 4)}`;

  const summary =
    item.description.trim() ||
    (source.language === 'fr'
      ? `Résumé éditorial indisponible. Consultez l'article original sur ${source.name}.`
      : `Editorial excerpt unavailable. Read the original story on ${source.name}.`);

  const allowedImage =
    source.allowImages && item.imageUrl && isSafeHttpUrl(item.imageUrl)
      ? item.imageUrl
      : '';

  return {
    id,
    slug,
    category,
    title: {
      en: item.title,
      fr: item.title,
    },
    excerpt: {
      en: summary,
      fr: summary,
    },
    author: item.author ?? source.name,
    publishedAt,
    fetchedAt: fetchedAtIso,
    readingTimeMinutes: 3,
    imageUrl: allowedImage,
    imageAlt: {
      en: item.title,
      fr: item.title,
    },
    isDemo: false,
    status: 'imported',
    originalLanguage: source.language,
    sourceId: source.id,
    sourceName: source.name,
    originalUrl: item.link.trim(),
    sections: [
      {
        heading: {
          en: `Editorial Summary (${source.name})`,
          fr: `Résumé éditorial (${source.name})`,
        },
        paragraphs: [
          {
            en: summary,
            fr: summary,
          },
        ],
      },
    ],
  };
}
