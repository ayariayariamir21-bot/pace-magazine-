/**
 * PACE MAGAZINE — Phase 04 Automated RSS Pipeline (Stages A & B)
 *
 * A. Collecte: Fetches configured RSS feeds in Node.js (never in the browser),
 *    tracks per-source status, and skips duplicates already present in
 *    pendingArticles.json (pending_review or rejected) or publishedArticles.json (verified).
 * B. Préparation: Strips HTML, decodes entities, removes WordPress residues
 *    ("The post ... appeared first on ..."), validates dates/URLs, and limits excerpts.
 * C. Publication: Never auto-publishes! All newly collected entries enter
 *    `src/data/pendingArticles.json` with `status: "pending_review"`.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PENDING_PATH = path.resolve(__dirname, '../src/data/pendingArticles.json');
const PUBLISHED_PATH = path.resolve(__dirname, '../src/data/publishedArticles.json');
const MAX_ITEMS_PER_FEED = 5;
const FETCH_TIMEOUT_MS = 10_000;

const FEEDS = [
  {
    id: 'irunfar',
    name: 'iRunFar',
    officialUrl: 'https://www.irunfar.com',
    rssUrl: 'https://www.irunfar.com/feed',
    categories: ['trail', 'news'],
    language: 'en',
  },
  {
    id: 'dcrainmaker',
    name: 'DC Rainmaker',
    officialUrl: 'https://www.dcrainmaker.com',
    rssUrl: 'https://www.dcrainmaker.com/feed',
    categories: ['technology', 'gear'],
    language: 'en',
  },
  {
    id: 'athletics-weekly',
    name: 'Athletics Weekly',
    officialUrl: 'https://athleticsweekly.com',
    rssUrl: 'https://athleticsweekly.com/feed',
    categories: ['news', 'marathons'],
    language: 'en',
  },
  {
    id: 'distances-plus',
    name: 'Distances+',
    officialUrl: 'https://distances.plus',
    rssUrl: 'https://distances.plus/feed/',
    categories: ['trail', 'news'],
    language: 'fr',
  },
  {
    id: 'believe-in-the-run',
    name: 'Believe in the Run',
    officialUrl: 'https://believeintherun.com',
    rssUrl: 'https://believeintherun.com/feed/',
    categories: ['gear', 'news'],
    language: 'en',
  },
  {
    id: 'canadian-running',
    name: 'Canadian Running Magazine',
    officialUrl: 'https://runningmagazine.ca',
    rssUrl: 'https://runningmagazine.ca/feed/',
    categories: ['news', 'marathons', 'training'],
    language: 'en',
  },
];

function decodeEntities(input) {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(\d+);/g, (_m, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_m, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&apos;|&#039;|&#39;/gi, "'");
}

function cleanWordPressResidues(text) {
  return text
    .replace(/\bThe post\b[\s\S]*?\bappeared first on\b[^.]*\.?/gi, ' ')
    .replace(/\bL[’']article\b[\s\S]*?\best apparu en premier sur\b[^.]*\.?/gi, ' ')
    .replace(/\bContinue reading\b[\s\S]*$/gi, ' ')
    .replace(/\[(?:&hellip;|…|\.{3})\]/g, ' ')
    .replace(/\s+([.,;:!?])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripHtmlToExcerpt(raw, maxLength = 260) {
  const cleaned = cleanWordPressResidues(
    decodeEntities(
      raw
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' '),
    ),
  );
  if (cleaned.length <= maxLength) return cleaned;
  const sliced = cleaned.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

function extractTag(block, tag) {
  const match = block.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return match?.[1] ? decodeEntities(match[1]).trim() : undefined;
}

function isSafeHttpUrl(url) {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function canonicalizeUrl(url) {
  try {
    const parsed = new URL(url.trim());
    parsed.hash = '';
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach((k) =>
      parsed.searchParams.delete(k),
    );
    return `${parsed.origin.toLowerCase()}${parsed.pathname.replace(/\/+$/, '') || '/'}${parsed.search}`;
  } catch {
    return url.trim().toLowerCase();
  }
}

function normalizeTitleKey(title) {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

function hashString(input) {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash.toString(36);
}

function inferCategory(title, description, source) {
  const haystack = `${title} ${description}`.toLowerCase();
  if (/\b(trail|utmb|ultra|mountain|montagne|vertical|skyrun)\b/.test(haystack)) return 'trail';
  if (/\b(garmin|coros|suunto|polar|gps|watch|montre|hrv|sensor|firmware|wearable)\b/.test(haystack)) return 'technology';
  if (/\b(shoe|chaussure|carbon|carbone|foam|review|gear|apparel|vest)\b/.test(haystack)) return 'gear';
  if (/\b(marathon|half-marathon|semi-marathon|42\.195|boston|berlin|london|paris)\b/.test(haystack)) return 'marathons';
  if (/\b(nutrition|fueling|carb|glucide|hydration|electrolyte|diet)\b/.test(haystack)) return 'nutrition';
  if (/\b(training|workout|threshold|seuil|vo2|recovery|interval)\b/.test(haystack)) return 'training';
  return source.categories[0] ?? 'news';
}

function normalizeDate(raw, fallbackIso) {
  if (!raw) return fallbackIso.slice(0, 10);
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? fallbackIso.slice(0, 10) : parsed.toISOString().slice(0, 10);
}

function parseItems(xml) {
  const items = [];
  const regex = /<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi;
  let match = regex.exec(xml);
  while (match !== null) {
    const block = match[1] ?? '';
    const title = extractTag(block, 'title');
    const link = extractTag(block, 'link');
    const rawDesc = extractTag(block, 'description') ?? extractTag(block, 'content:encoded') ?? '';
    if (title && link && isSafeHttpUrl(link)) {
      items.push({
        guid: extractTag(block, 'guid') ?? link,
        title: stripHtmlToExcerpt(title, 180),
        link: link.trim(),
        description: stripHtmlToExcerpt(rawDesc, 260),
        author: extractTag(block, 'dc:creator') ?? extractTag(block, 'author'),
        publishedAt: extractTag(block, 'pubDate'),
      });
    }
    match = regex.exec(xml);
  }
  return items;
}

async function readJsonPayload(filePath, fallback) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

async function run() {
  const fetchedAt = new Date().toISOString();
  const existingPending = await readJsonPayload(PENDING_PATH, {
    generatedAt: fetchedAt,
    summaries: [],
    articles: [],
  });
  const existingPublished = await readJsonPayload(PUBLISHED_PATH, {
    generatedAt: fetchedAt,
    articles: [],
  });

  const seenUrls = new Set();
  const seenTitles = new Set();

  // Register already-known URLs/titles so verified, rejected, and queued items
  // are never duplicated or overwritten.
  for (const existing of [
    ...(existingPending.articles ?? []),
    ...(existingPublished.articles ?? []),
  ]) {
    if (existing.originalUrl) seenUrls.add(canonicalizeUrl(existing.originalUrl));
    const lang = existing.originalLanguage ?? 'en';
    const titleText = existing.title?.[lang] ?? existing.title?.en ?? '';
    if (titleText) seenTitles.add(normalizeTitleKey(titleText));
  }

  const newlyQueued = [];
  const summaries = [];

  for (const source of FEEDS) {
    try {
      const response = await fetch(source.rssUrl, {
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        headers: { 'User-Agent': 'PaceMagazinePipeline/1.0 (+https://pace-magazine.local)' },
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const xml = await response.text();
      const rawItems = parseItems(xml);
      let addedCount = 0;

      for (const item of rawItems.slice(0, MAX_ITEMS_PER_FEED)) {
        const urlKey = canonicalizeUrl(item.link);
        const titleKey = normalizeTitleKey(item.title);
        if (seenUrls.has(urlKey) || seenTitles.has(titleKey)) continue;
        seenUrls.add(urlKey);
        seenTitles.add(titleKey);

        const hash = hashString(`${source.id}:${item.guid}`);
        const summary =
          item.description ||
          (source.language === 'fr'
            ? `Consultez l'article original sur ${source.name}.`
            : `Read the original story on ${source.name}.`);

        newlyQueued.push({
          id: `rss-${source.id}-${hash}`,
          slug: `${source.id}-${slugify(item.title) || hash}-${hash.slice(0, 4)}`,
          category: inferCategory(item.title, summary, source),
          title:
            source.language === 'fr'
              ? { en: '', fr: item.title }
              : { en: item.title, fr: '' },
          excerpt:
            source.language === 'fr'
              ? { en: '', fr: summary }
              : { en: summary, fr: '' },
          author: item.author ? stripHtmlToExcerpt(item.author, 80) : source.name,
          publishedAt: normalizeDate(item.publishedAt, fetchedAt),
          fetchedAt,
          readingTimeMinutes: 3,
          imageUrl: '',
          imageAlt: { en: item.title, fr: item.title },
          isDemo: false,
          status: 'pending_review',
          originalLanguage: source.language,
          sourceId: source.id,
          sourceName: source.name,
          originalUrl: item.link,
          sections: [
            {
              heading: {
                en: `Editorial Summary (${source.name})`,
                fr: `Résumé éditorial (${source.name})`,
              },
              paragraphs: [
                source.language === 'fr'
                  ? { en: '', fr: summary }
                  : { en: summary, fr: '' },
              ],
            },
          ],
        });
        addedCount += 1;
      }

      summaries.push({
        sourceId: source.id,
        sourceName: source.name,
        rssUrl: source.rssUrl,
        status: 'ok',
        rawCount: rawItems.length,
        addedToQueue: addedCount,
      });
      console.log(`[OK] ${source.name}: ${addedCount} new / ${rawItems.length} raw`);
    } catch (error) {
      summaries.push({
        sourceId: source.id,
        sourceName: source.name,
        rssUrl: source.rssUrl,
        status: 'error',
        rawCount: 0,
        addedToQueue: 0,
        error: error instanceof Error ? error.message : String(error),
      });
      console.warn(`[WARN] ${source.name}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  const mergedPending = [...newlyQueued, ...(existingPending.articles ?? [])].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );

  // Only update pendingArticles.json if there are new queued articles or file did not exist.
  if (newlyQueued.length > 0 || (existingPending.articles ?? []).length === 0) {
    const payload = {
      generatedAt: fetchedAt,
      summaries,
      articles: mergedPending,
    };
    await fs.mkdir(path.dirname(PENDING_PATH), { recursive: true });
    await fs.writeFile(PENDING_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  }

  const pendingCount = mergedPending.filter((a) => a.status === 'pending_review').length;
  const rejectedCount = mergedPending.filter((a) => a.status === 'rejected').length;
  const publishedCount = (existingPublished.articles ?? []).filter(
    (a) => a.status === 'verified',
  ).length;

  console.log(
    `\nPipeline complete — added: ${newlyQueued.length} | pending_review: ${pendingCount} | rejected: ${rejectedCount} | published (verified): ${publishedCount}`,
  );

  // Write GitHub Actions step summary if running in CI
  if (process.env.GITHUB_STEP_SUMMARY) {
    const lines = [
      '### PACE MAGAZINE — RSS Pipeline Report',
      `- Added to queue: **${newlyQueued.length}**`,
      `- Pending review: **${pendingCount}**`,
      `- Rejected: **${rejectedCount}**`,
      `- Published (verified, untouched): **${publishedCount}**`,
      '',
      '| Source | Status | Raw | Added |',
      '| :--- | :--- | ---: | ---: |',
      ...summaries.map(
        (s) =>
          `| ${s.sourceName} | ${s.status === 'ok' ? 'OK' : `ERROR (${s.error ?? ''})`} | ${s.rawCount} | ${s.addedToQueue} |`,
      ),
    ];
    await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, `${lines.join('\n')}\n`, 'utf8');
  }
}

void run();
