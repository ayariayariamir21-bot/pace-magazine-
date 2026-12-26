/**
 * PACE MAGAZINE — Production Readiness Checker (Phase 07.8)
 *
 * Modes:
 *   npm run readiness:check       -> Diagnostic report (always exits 0)
 *   npm run readiness:production  -> Strict launch gate (exits 1 if blockers exist)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const isStrict = process.argv.includes('--strict');

const PLACEHOLDERS = [
  '[CONTACT EMAIL TO BE CONFIGURED]',
  '[PUBLISHER LEGAL IDENTITY TO BE CONFIGURED]',
  '[BUSINESS ADDRESS TO BE CONFIGURED IF APPLICABLE]',
  '[EFFECTIVE DATE TO BE CONFIGURED]',
  '[ADRESSE EMAIL DE CONTACT À CONFIGURER]',
  '[IDENTITÉ JURIDIQUE À CONFIGURER]',
  '[ADRESSE PROFESSIONNELLE À CONFIGURER SI APPLICABLE]',
  '[DATE À CONFIGURER]',
];

const INSTITUTIONAL_SLUGS = [
  'about',
  'contact',
  'editorial-policy',
  'privacy',
  'terms',
  'copyright',
  'corrections',
  'affiliate-disclosure',
];

const blockers = [];
const warnings = [];
const passed = [];

function check(condition, okMsg, failMsg, isBlocker = true) {
  if (condition) {
    passed.push(okMsg);
  } else if (isBlocker) {
    blockers.push(failMsg);
  } else {
    warnings.push(failMsg);
  }
}

// 1. Ensure dist/ exists
check(
  fs.existsSync(DIST),
  'dist/ build directory exists',
  'dist/ directory missing — run `npm run build` first',
);

// 2. Check SITE_URL & sitemap/robots
const siteUrl = (process.env.SITE_URL || '').trim();
check(
  siteUrl.startsWith('https://'),
  `SITE_URL configured (${siteUrl})`,
  'SITE_URL environment variable is not set to an https:// production domain',
);

if (fs.existsSync(DIST)) {
  const sitemapPath = path.join(DIST, 'sitemap.xml');
  const robotsPath = path.join(DIST, 'robots.txt');
  const sitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
  const robots = fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, 'utf8') : '';

  check(
    !sitemap.includes('pace-magazine.example') && !robots.includes('pace-magazine.example'),
    'No pace-magazine.example placeholder domain in sitemap.xml or robots.txt',
    'Placeholder domain pace-magazine.example detected in sitemap.xml or robots.txt',
  );
  check(
    robots.includes('Sitemap: https://'),
    'robots.txt contains absolute HTTPS Sitemap directive',
    'robots.txt missing absolute HTTPS Sitemap directive (set SITE_URL before build)',
  );

  // 3. Institutional HTML routes
  const missingPages = INSTITUTIONAL_SLUGS.filter(
    (slug) => !fs.existsSync(path.join(DIST, slug, 'index.html')),
  );
  check(
    missingPages.length === 0,
    `All ${INSTITUTIONAL_SLUGS.length} institutional pages pre-rendered in dist/`,
    `Missing pre-rendered institutional pages: ${missingPages.join(', ')}`,
  );

  // 4. Scan generated dist HTML + src institutional content for unresolved placeholders
  const foundPlaceholders = new Set();
  const scanTargets = [
    path.join(ROOT, 'src/data/institutionalContent.ts'),
    ...INSTITUTIONAL_SLUGS.map((slug) => path.join(DIST, slug, 'index.html')),
  ];
  for (const target of scanTargets) {
    if (!fs.existsSync(target)) continue;
    const text = fs.readFileSync(target, 'utf8');
    for (const token of PLACEHOLDERS) {
      if (text.includes(token)) {
        foundPlaceholders.add(token);
      }
    }
  }
  check(
    foundPlaceholders.size === 0,
    'Zero unresolved legal/contact placeholders',
    `Unresolved placeholders found (${foundPlaceholders.size}): ${Array.from(foundPlaceholders).join(' | ')}`,
  );

  // 5. Public articles safety check
  const publicPubPath = path.join(DIST, 'data/publishedArticles.json');
  const publicPub = fs.existsSync(publicPubPath)
    ? JSON.parse(fs.readFileSync(publicPubPath, 'utf8'))
    : { articles: [] };
  const nonVerified = (publicPub.articles || []).filter((a) => a.status !== 'verified');
  check(
    nonVerified.length === 0,
    `public/data/publishedArticles.json contains only verified articles (${(publicPub.articles || []).length})`,
    `Non-verified articles found in public/data/publishedArticles.json (${nonVerified.length})`,
  );

  // 6. Private queue exclusion check
  const hasLeakedPending =
    fs.existsSync(path.join(DIST, 'pendingArticles.json')) ||
    fs.existsSync(path.join(DIST, 'data/pendingArticles.json'));
  check(
    !hasLeakedPending,
    'pendingArticles.json is excluded from dist/',
    'pendingArticles.json leaked into dist/!',
  );
}

// 7. Git repository check (warning in dev, blocker in production)
check(
  fs.existsSync(path.join(ROOT, '.git')),
  'Local Git repository initialized (.git present)',
  'Local Git repository not initialized yet (required for GitHub Actions & Cloudflare Pages)',
  true,
);

console.log('\n=== PACE MAGAZINE — Production Readiness Report ===');
console.log(`Mode: ${isStrict ? 'STRICT (production gate)' : 'DIAGNOSTIC (non-blocking)'}\n`);

if (passed.length > 0) {
  console.log('PASS:');
  passed.forEach((msg) => console.log(`  [PASS] ${msg}`));
}
if (warnings.length > 0) {
  console.log('\nWARNINGS:');
  warnings.forEach((msg) => console.log(`  [WARN] ${msg}`));
}
if (blockers.length > 0) {
  console.log('\nLAUNCH BLOCKERS:');
  blockers.forEach((msg) => console.log(`  [BLOCKER] ${msg}`));
}

console.log(
  `\nSummary: ${passed.length} passed | ${warnings.length} warnings | ${blockers.length} launch blockers\n`,
);

if (isStrict && blockers.length > 0) {
  console.error('Production readiness check FAILED. Resolve all blockers before launching.');
  process.exitCode = 1;
}
