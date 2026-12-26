/**
 * Post-build verification script for Phase 06.1 & Phase 07.2 (SSG).
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

// 1. SEO & PWA files
const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
const sw = fs.readFileSync(path.join(DIST, 'sw.js'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(DIST, 'manifest.webmanifest'), 'utf8'));

assert(!sitemap.includes('/search'), 'sitemap.xml must exclude /search');
assert(!sitemap.includes('/bookmarks'), 'sitemap.xml must exclude /bookmarks');
assert(!sitemap.includes('pace-magazine.example'), 'sitemap.xml contains placeholder domain');
assert(!robots.includes('pace-magazine.example'), 'robots.txt contains placeholder domain');
assert(robots.includes('Disallow: /search'), 'robots.txt must disallow /search');
assert(robots.includes('Disallow: /bookmarks'), 'robots.txt must disallow /bookmarks');
assert(/const CACHE_NAME = 'pace-magazine-[0-9]{14}';/.test(sw), 'sw.js must use versioned CACHE_NAME');

for (const icon of ['icons/pace-192.png', 'icons/pace-512.png', 'icons/pace-maskable-512.png']) {
  const buf = fs.readFileSync(path.join(DIST, icon));
  assert.equal(buf.subarray(0, 4).toString('hex'), '89504e47', `${icon} is not a valid PNG`);
}

assert(manifest.icons.some((i) => i.sizes === '192x192' && i.type === 'image/png'), 'Manifest missing 192x192 PNG');
assert(manifest.icons.some((i) => i.sizes === '512x512' && i.type === 'image/png'), 'Manifest missing 512x512 PNG');
assert(manifest.icons.some((i) => i.purpose === 'maskable' && i.type === 'image/png'), 'Manifest missing maskable PNG');

// 2. SSG prerendered HTML verification
const published = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/publishedArticles.json'), 'utf8'));
const pending = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/pendingArticles.json'), 'utf8'));

const homeHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
assert(homeHtml.includes('Inside the Modern Negative Split'), 'Homepage HTML missing hero headline');
assert(homeHtml.includes('id="__PACE_PUBLISHED__"'), 'Homepage HTML missing inline published payload');
assert(!homeHtml.includes('animate-spin'), 'Homepage HTML must not contain Suspense spinner');

const newsHtml = fs.readFileSync(path.join(DIST, 'news/index.html'), 'utf8');
assert(newsHtml.includes('Running News &amp; Features') || newsHtml.includes('Running News & Features'), '/news HTML missing heading');
assert(newsHtml.includes('rel="canonical"'), '/news HTML missing canonical');

const notFoundHtml = fs.readFileSync(path.join(DIST, '404.html'), 'utf8');
assert(notFoundHtml.includes('404'), '404.html missing 404 code');
assert(notFoundHtml.includes('noindex, nofollow'), '404.html must be noindex');

// Verified articles MUST exist in dist
for (const article of published.articles) {
  if (article.status === 'verified') {
    const file = path.join(DIST, 'article', article.slug, 'index.html');
    assert(fs.existsSync(file), `Missing prerendered verified article: ${article.slug}`);
    const html = fs.readFileSync(file, 'utf8');
    assert(html.includes('NewsArticle'), `Verified article ${article.slug} missing NewsArticle JSON-LD`);
  }
}

// Pending/rejected articles MUST NEVER exist in dist
for (const article of pending.articles) {
  const file = path.join(DIST, 'article', article.slug, 'index.html');
  assert(!fs.existsSync(file), `Pending/rejected article leaked into dist: ${article.slug}`);
  assert(!newsHtml.includes(article.slug), `Pending/rejected article leaked into /news HTML: ${article.slug}`);
}

// 3. Cloudflare Pages configuration & security checks (Phase 07.3)
const headers = fs.readFileSync(path.join(DIST, '_headers'), 'utf8');
const redirects = fs.readFileSync(path.join(DIST, '_redirects'), 'utf8');
const nvmrc = fs.readFileSync(path.join(ROOT, '.nvmrc'), 'utf8').trim();
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

assert(headers.includes('X-Content-Type-Options: nosniff'), 'Missing X-Content-Type-Options header');
assert(headers.includes('Referrer-Policy:'), 'Missing Referrer-Policy header');
assert(headers.includes('Permissions-Policy:'), 'Missing Permissions-Policy header');
assert(headers.includes('Content-Security-Policy:'), 'Missing CSP header');
assert(headers.includes('/sw.js') && headers.includes('no-cache'), 'Missing strict Cache-Control for /sw.js');
assert(headers.includes('/assets/*') && headers.includes('immutable'), 'Missing immutable Cache-Control for /assets/*');
assert(!/^\s*\/\*\s+\/index\.html\s+200\s*$/m.test(redirects), 'Blanket /* /index.html 200 catch-all must be removed');
assert(!fs.existsSync(path.join(DIST, 'pendingArticles.json')), 'Private pendingArticles.json must never appear in dist/');
assert(!fs.existsSync(path.join(DIST, 'data/pendingArticles.json')), 'Private pendingArticles.json must never appear in dist/data/');
assert.equal(nvmrc, '22', '.nvmrc should pin Node 22 LTS');
assert(pkg.engines?.node?.includes('22'), 'package.json engines.node must declare Node 22+');

// Institutional pages check (Phase 07.7)
for (const slug of [
  'about',
  'contact',
  'editorial-policy',
  'privacy',
  'terms',
  'copyright',
  'corrections',
  'affiliate-disclosure',
]) {
  const file = path.join(DIST, slug, 'index.html');
  assert(fs.existsSync(file), `Missing prerendered institutional page: /${slug}`);
  const html = fs.readFileSync(file, 'utf8');
  assert(html.includes('rel="canonical"'), `/${slug} HTML missing canonical`);
}

console.log('[VERIFY DIST] PASS — SEO, PWA, PNG icons, SSG HTML, institutional pages, _headers, _redirects, Node config, and private data exclusion verified.');
