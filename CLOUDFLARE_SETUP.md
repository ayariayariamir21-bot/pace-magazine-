# PACE MAGAZINE — Cloudflare Pages Setup Guide

> **Status:** Preparation only. No Cloudflare account, GitHub repository, or public deployment is currently connected. Every step below that touches an external account requires **explicit user authorization**.

## 1. Prerequisites
- A verified Cloudflare account (free tier supports static sites and Pages).
- A GitHub repository containing `E:\pace-magazine` (`https://github.com/ayariayariamir21-bot/pace-magazine-.git`, branch `main`).
- Explicit approval to connect GitHub to Cloudflare.

## 2. Project Configuration on Cloudflare Pages
In **Workers & Pages → Create → Pages → Connect to Git**:
- **Production branch:** `main`
- **Framework preset:** `Vite` (or `None` / custom static)
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node.js version:** Automatically matched via `.nvmrc` (`22` LTS) — optionally set `NODE_VERSION=22` in environment variables.

## 3. Environment Variables
Configure in **Settings → Environment variables**:
- **Production:**
  - `SITE_URL=https://[YOUR-REAL-DOMAIN.COM]` *(required so `sitemap.xml`, `robots.txt`, and SSG canonical URLs emit absolute URLs)*
- **Preview:**
  - Leave `SITE_URL` unset or point to the preview domain so preview builds do not emit the production canonical URL.

> Never store private API keys, personal tokens, or passwords in Cloudflare Pages client-exposed build variables.

## 4. Verifying `_headers`, `_redirects`, and `404.html`
Our build outputs these files directly into `dist/`:
- `dist/_headers` — Security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`) and granular `Cache-Control` rules (`/assets/*` immutable, `/sw.js` `no-cache`, `/data/*` 5 min, HTML `max-age=0, must-revalidate`).
- `dist/_redirects` — Contains **no** blanket `/* /index.html 200` catch-all. Explicitly rewrites `/search` and `/bookmarks` (client-only `noindex` pages) and redirects `/category/marathon` → `/category/marathons` (`301`).
- `dist/404.html` — Pre-rendered 404 page (`noindex, nofollow`). Unknown URLs return a **true HTTP `404` status** on Cloudflare Pages.

## 5. HTTPS & SSL
Once a custom domain is attached:
- Cloudflare provisions an automated SSL/TLS certificate.
- Enable **Always Use HTTPS**.
- Recommended SSL/TLS encryption mode: **Full (strict)**.

## 6. Preview vs. Production Deployments
- **Pull Requests / non-`main` branches:** Automatically generate isolated Preview URLs on `*.pages.dev`.
- **Merge to `main`:** Triggers a Production deployment (quality gates run separately in `.github/workflows/ci.yml`).
- Notice: `.github/workflows/ci.yml` ignores `src/data/pendingArticles.json` and `**.md` on push to `main` so pending RSS queue commits do not cause redundant builds.

## 7. Post-Deployment Verification (Requires Live URL)
- Open `/`, `/news`, `/events`, `/gear`, `/about`, and a verified `/article/:slug`.
- Verify an unknown route (e.g. `/does-not-exist-check`) returns **HTTP `404`** (not `200`).
- Inspect response headers (`curl -I https://[DOMAIN]/`) to confirm `_headers` rules are active.
- Confirm `/sw.js` returns `Cache-Control: no-cache, no-store, must-revalidate`.
