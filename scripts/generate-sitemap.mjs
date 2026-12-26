/**
 * Build-time SEO generator for PACE MAGAZINE (Phase 06.1).
 * - Generates `public/sitemap.xml` (excluding noindex routes `/search` and `/bookmarks`).
 * - Generates `public/robots.txt` from `SITE_URL` without leaving placeholder domains.
 * - Includes RSS articles strictly when `status === "verified"`.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLISHED_PATH = path.resolve(__dirname, '../public/data/publishedArticles.json');
const SITEMAP_OUTPUT_PATH = path.resolve(__dirname, '../public/sitemap.xml');
const ROBOTS_OUTPUT_PATH = path.resolve(__dirname, '../public/robots.txt');

const rawSiteUrl = (process.env.SITE_URL || '').trim().replace(/\/+$/, '');
const hasExplicitSiteUrl = rawSiteUrl.length > 0;

const INDEXABLE_ROUTES = [
  '/',
  '/news',
  '/events',
  '/gear',
  '/training',
  '/trail',
  '/nutrition',
  '/category/marathons',
  '/category/technology',
  '/about',
  '/contact',
  '/editorial-policy',
  '/privacy',
  '/terms',
  '/copyright',
  '/corrections',
  '/affiliate-disclosure',
];

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function run() {
  const today = new Date().toISOString().slice(0, 10);

  // Robots.txt generation (no placeholder domain ever emitted)
  const robotsLines = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /search',
    'Disallow: /bookmarks',
    'Disallow: /admin',
    'Disallow: /studio',
  ];
  if (hasExplicitSiteUrl) {
    robotsLines.push('', `Sitemap: ${rawSiteUrl}/sitemap.xml`);
  } else {
    robotsLines.push(
      '',
      '# Set the SITE_URL environment variable at build time to emit the production Sitemap URL.',
    );
  }
  await fs.writeFile(ROBOTS_OUTPUT_PATH, `${robotsLines.join('\n')}\n`, 'utf8');

  // Sitemap generation
  const baseUrl = hasExplicitSiteUrl ? rawSiteUrl : '';
  const urls = INDEXABLE_ROUTES.map((route) => ({
    loc: baseUrl ? `${baseUrl}${route}` : route,
    lastmod: today,
  }));

  try {
    const raw = JSON.parse(await fs.readFile(PUBLISHED_PATH, 'utf8'));
    const articles = Array.isArray(raw.articles) ? raw.articles : [];
    for (const article of articles) {
      if (article.status === 'verified' && article.slug) {
        const route = `/article/${article.slug}`;
        urls.push({
          loc: baseUrl ? `${baseUrl}${route}` : route,
          lastmod: article.publishedAt || today,
        });
      }
    }
  } catch {
    // Keep static editorial routes if publishedArticles.json is absent
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (entry) =>
        `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>\n  </url>`,
    ),
    '</urlset>',
    '',
  ].join('\n');

  await fs.writeFile(SITEMAP_OUTPUT_PATH, xml, 'utf8');
  console.log(
    `[SEO] Generated public/robots.txt and public/sitemap.xml (${urls.length} indexable URLs, SITE_URL=${hasExplicitSiteUrl ? rawSiteUrl : 'relative'})`,
  );
}

void run();
