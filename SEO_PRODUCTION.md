# PACE MAGAZINE — Production SEO Guide

## 1. Current Technical SEO Architecture
- **Static Site Generation (SSG):** `scripts/prerender.mjs` pre-renders **32 HTML files** during `npm run build`:
  - 9 editorial pages (`/`, `/news`, `/events`, `/gear`, `/training`, `/trail`, `/nutrition`, `/category/marathons`, `/category/technology`)
  - 8 institutional pages (`/about`, `/contact`, `/editorial-policy`, `/privacy`, `/terms`, `/copyright`, `/corrections`, `/affiliate-disclosure`)
  - All `status: "verified"` articles from `src/data/publishedArticles.json` (currently 1)
  - Demo event & gear detail sheets (clearly marked Demo)
  - `dist/404.html` (`noindex, nofollow`)
- **Initial HTML metadata:** Every pre-rendered page contains `<title>`, `<meta name="description">`, `<meta name="robots">`, `<link rel="canonical">`, Open Graph, Twitter Cards, and JSON-LD (`WebSite`, `NewsArticle`, `SportsEvent`, `Product`).
- **Exclusions:** `/search` and `/bookmarks` carry `noindex, nofollow`, are disallowed in `robots.txt`, and are excluded from `sitemap.xml` (**18 indexable URLs**).
- **Dynamic cleanup:** `src/utils/seo.ts` removes stale `og:image` / `twitter:image` tags when navigating from an image page to a page without an image.

## 2. International SEO EN/FR (Honest Assessment)
> **Important:** Pace Magazine is **not yet full bilingual SEO** on search engines.

Current behavior:
- Routes do **not** have language prefixes (`/news`, `/about`, etc.).
- `scripts/prerender.mjs` pre-renders **English** (`<html lang="en">`) as the default static HTML.
- French translation works dynamically client-side via `i18next` and `LocalStorage`.

To achieve full EN/FR search engine indexing in a future phase:
1. Introduce distinct URLs per language (e.g., `/en/...` and `/fr/...`, or `/fr/...` alongside default English).
2. Pre-render both language trees in `scripts/prerender.mjs`.
3. Emit bidirectional `<link rel="alternate" hreflang="en" ...>`, `hreflang="fr"`, and `hreflang="x-default"` tags.
4. Set a self-referencing canonical URL per language version.
5. Expand `sitemap.xml` with `xhtml:link` alternates.
6. Provide genuine French editorial summaries for every published article (never auto-translate copyrighted full articles).

## 3. Search Engine Registration (Post-Launch User Actions)
- **Google Search Console:**
  1. Verify domain ownership via DNS TXT record on Cloudflare.
  2. Submit `https://[YOUR-REAL-DOMAIN.COM]/sitemap.xml`.
  3. Inspect `/`, `/news`, and verified `/article/:slug` URLs with the URL Inspection tool.
  4. Monitor Coverage / 404 reports and Core Web Vitals.
- **Bing Webmaster Tools:**
  1. Import from Google Search Console or verify via DNS.
  2. Submit `https://[YOUR-REAL-DOMAIN.COM]/sitemap.xml`.

## 4. Social Sharing Images Note
- Imported RSS articles leave `imageUrl: ""` by default for copyright compliance. Adding a branded default Open Graph fallback image (`1200×630` PNG) hosted locally under `public/` is recommended before major social campaigns.
