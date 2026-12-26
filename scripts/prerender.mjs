/**
 * PACE MAGAZINE — Phase 07.2 Static Site Generation (SSG) Prerender Script
 *
 * Uses the SSR bundle (`dist-server/entry-server.js`) to pre-render all
 * editorial routes, ONLY `verified` articles from `src/data/publishedArticles.json`,
 * demo events/gear sheets, and `dist/404.html`.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const SERVER_DIR = path.resolve(ROOT_DIR, 'dist-server');
const PUBLISHED_PATH = path.resolve(ROOT_DIR, 'src/data/publishedArticles.json');
const EVENTS_PATH = path.resolve(ROOT_DIR, 'src/data/events.json');
const PRODUCTS_PATH = path.resolve(ROOT_DIR, 'src/data/products.json');

const SITE_URL = (process.env.SITE_URL || '').trim().replace(/\/+$/, '');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function safeJsonForScript(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function buildHeadTags(meta) {
  const fullTitle = meta.title.includes('PACE MAGAZINE')
    ? meta.title
    : `${meta.title} — PACE MAGAZINE`;
  const canonical = SITE_URL ? `${SITE_URL}${meta.path}` : meta.path;
  const robots = meta.noIndex ? 'noindex, nofollow' : 'index, follow';

  const tags = [
    `<title>${escapeHtml(fullTitle)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<meta property="og:site_name" content="PACE MAGAZINE" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${escapeHtml(fullTitle)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:type" content="${meta.type || 'website'}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta name="twitter:card" content="${meta.imageUrl ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${escapeHtml(fullTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
  ];

  if (meta.imageUrl) {
    tags.push(`<meta property="og:image" content="${escapeHtml(meta.imageUrl)}" />`);
    tags.push(`<meta name="twitter:image" content="${escapeHtml(meta.imageUrl)}" />`);
  }

  if (meta.jsonLd) {
    tags.push(
      `<script id="pace-jsonld" type="application/ld+json">${safeJsonForScript(meta.jsonLd)}</script>`,
    );
  }

  return tags.join('\n    ');
}

function injectIntoTemplate(template, appHtml, meta, inlinePublishedScript) {
  // Strip existing default tags we replace per route to prevent duplicates
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[^>]*>/gi, '')
    .replace(/<meta\s+property="og:[^"]*"[^>]*>/gi, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>/gi, '')
    .replace(/<script\s+id="pace-jsonld"[^>]*>[\s\S]*?<\/script>/gi, '');

  const headTags = buildHeadTags(meta);
  html = html.replace('</head>', `    ${headTags}\n  </head>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>\n    ${inlinePublishedScript}`,
  );
  return html;
}

async function run() {
  const template = await fs.readFile(path.join(DIST_DIR, 'index.html'), 'utf8');
  const publishedRaw = JSON.parse(await fs.readFile(PUBLISHED_PATH, 'utf8'));
  const verifiedArticles = (publishedRaw.articles || []).filter(
    (article) => article && article.status === 'verified' && article.slug,
  );

  const eventsRaw = JSON.parse(await fs.readFile(EVENTS_PATH, 'utf8'));
  const productsRaw = JSON.parse(await fs.readFile(PRODUCTS_PATH, 'utf8'));
  const eventsList = Array.isArray(eventsRaw.events) ? eventsRaw.events : [];
  const productsList = Array.isArray(productsRaw.products) ? productsRaw.products : [];

  const serverEntry = await import(
    pathToFileURL(path.join(SERVER_DIR, 'entry-server.js')).href
  );

  const inlinePublishedScript = `<script id="__PACE_PUBLISHED__" type="application/json">${safeJsonForScript({
    generatedAt: publishedRaw.generatedAt || new Date().toISOString(),
    articles: verifiedArticles,
  })}</script>`;

  const routes = [
    {
      path: '/',
      title: 'PACE MAGAZINE — The World of Running. One Destination.',
      description:
        'International running news, marathons, trail running, gear, training, and nutrition.',
    },
    {
      path: '/news',
      title: 'Running News & Features',
      description:
        'Browse running dispatches across road racing, trail, gear, training, nutrition, and sports technology.',
    },
    {
      path: '/events',
      title: 'Marathons & Trail Events',
      description:
        'International running calendar for marathons, half-marathons, 10Ks, and alpine ultras (demo entries).',
    },
    {
      path: '/gear',
      title: 'Running Gear & Tech',
      description:
        'Running shoes, trail shoes, GPS watches, apparel, headphones, recovery gear, and nutrition (demo catalog).',
    },
    {
      path: '/training',
      title: 'Training',
      description:
        'Periodization, lactate threshold work, biomechanics, and recovery science.',
    },
    {
      path: '/trail',
      title: 'Trail',
      description:
        'Alpine ultras, vertical kilometers, mountain safety, and endurance culture.',
    },
    {
      path: '/nutrition',
      title: 'Nutrition',
      description:
        'Carb-loading protocols, race-day fueling, hydration, and micronutrient strategy.',
    },
    {
      path: '/category/marathons',
      title: 'Marathons',
      description:
        'Major city courses, pacing guides, qualifying standards, and race reports.',
    },
    {
      path: '/category/technology',
      title: 'Technology',
      description:
        'Dual-band GNSS watches, HRV recovery metrics, wearables, and sports data.',
    },
    {
      path: '/about',
      title: 'About Pace Magazine',
      description:
        'Learn about Pace Magazine, our mission, and our international running coverage.',
    },
    {
      path: '/contact',
      title: 'Contact Pace Magazine',
      description:
        'How to contact Pace Magazine for editorial inquiries, corrections, and copyright requests.',
    },
    {
      path: '/editorial-policy',
      title: 'Editorial Policy',
      description:
        'Editorial standards, human RSS moderation, and clear labeling between verified and demo content.',
    },
    {
      path: '/privacy',
      title: 'Privacy Policy',
      description:
        'Privacy policy describing LocalStorage usage and absence of tracking cookies on Pace Magazine.',
    },
    {
      path: '/terms',
      title: 'Terms of Use',
      description:
        'General terms of use for browsing and referencing Pace Magazine.',
    },
    {
      path: '/copyright',
      title: 'Copyright & Attribution',
      description:
        'How Pace Magazine attributes external RSS sources and handles copyright requests.',
    },
    {
      path: '/corrections',
      title: 'Corrections Policy',
      description:
        'How to report factual errors and how Pace Magazine documents corrections.',
    },
    {
      path: '/affiliate-disclosure',
      title: 'Affiliate Disclosure',
      description:
        'Disclosure confirming the current status of affiliate partnerships on Pace Magazine.',
    },
    {
      path: '/studio',
      title: 'PACE Studio — Admin',
      description: 'Private editorial dashboard for PACE MAGAZINE.',
      noIndex: true,
    },
  ];

  // Add ONLY verified articles from publishedArticles.json
  for (const article of verifiedArticles) {
    const title = article.title?.en?.trim() || article.title?.fr?.trim() || article.slug;
    const description =
      article.excerpt?.en?.trim() || article.excerpt?.fr?.trim() || title;
    routes.push({
      path: `/article/${article.slug}`,
      title,
      description,
      type: 'article',
      imageUrl: article.imageUrl || undefined,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: title,
        description,
        datePublished: article.publishedAt,
        author: { '@type': 'Person', name: article.author },
        publisher: { '@type': 'Organization', name: 'PACE MAGAZINE' },
        ...(article.originalUrl ? { isBasedOn: article.originalUrl } : {}),
      },
    });
  }

  // Add event sheets from src/data/events.json
  for (const evt of eventsList) {
    if (!evt || !evt.slug) continue;
    const baseName = evt.name
      ? String(evt.name).replace(/\s*\(Demo\)$/i, '').trim()
      : evt.slug
          .replace(/-demo$/i, '')
          .split('-')
          .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
          .join(' ');
    const isDemo = Boolean(evt.isDemo);
    routes.push({
      path: `/events/${evt.slug}`,
      title: isDemo ? `${baseName} (Demo)` : baseName,
      description: isDemo
        ? `Illustrative demo event sheet for ${baseName} on PACE MAGAZINE.`
        : evt.description?.en || evt.description?.fr || baseName,
      imageUrl: evt.imageUrl || undefined,
    });
  }

  // Add product sheets from src/data/products.json
  for (const product of productsList) {
    if (!product || !product.slug) continue;
    const baseName = product.name
      ? String(product.name).replace(/\s*\(Demo\)$/i, '').trim()
      : product.slug
          .replace(/-demo$/i, '')
          .split('-')
          .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
          .join(' ');
    const isDemo = Boolean(product.isDemo);
    routes.push({
      path: `/gear/${product.slug}`,
      title: isDemo ? `${baseName} (Demo)` : baseName,
      description: isDemo
        ? `Illustrative demo running gear specification for ${baseName} on PACE MAGAZINE.`
        : product.description?.en || product.description?.fr || baseName,
      type: 'product',
      imageUrl: product.imageUrl || undefined,
    });
  }

  let renderedCount = 0;

  for (const route of routes) {
    const appHtml = serverEntry.renderRoute({
      url: route.path,
      publishedArticles: verifiedArticles,
    });
    const fullHtml = injectIntoTemplate(template, appHtml, route, inlinePublishedScript);

    const outPath =
      route.path === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.path.replace(/^\/+/, ''), 'index.html');

    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, fullHtml, 'utf8');
    renderedCount += 1;
  }

  // Generate true 404.html
  const notFoundHtml = serverEntry.renderRoute({
    url: '/__404__',
    publishedArticles: verifiedArticles,
  });
  const full404 = injectIntoTemplate(
    template,
    notFoundHtml,
    {
      path: '/404',
      title: '404 — Page Not Found',
      description: 'This page is not on the route.',
      noIndex: true,
    },
    inlinePublishedScript,
  );
  await fs.writeFile(path.join(DIST_DIR, '404.html'), full404, 'utf8');
  renderedCount += 1;

  // Clean temporary SSR build directory
  await fs.rm(SERVER_DIR, { recursive: true, force: true });

  console.log(
    `[SSG] Pre-rendered ${renderedCount} HTML files (${verifiedArticles.length} verified article(s), ${eventsList.length} events, ${productsList.length} products, + 404.html).`,
  );
}

void run();
