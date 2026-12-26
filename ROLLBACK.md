# PACE MAGAZINE — Rollback & Incident Recovery Guide

> **Note:** This document defines the recovery procedure for future production incidents. No rollback has been executed because the site is not yet deployed.

## 1. Incident Detection
Common triggers requiring rollback:
- Broken homepage, navigation, or article rendering.
- Accidental publication of an unverified or inaccurate article.
- CSP or header misconfiguration blocking fonts, scripts, or images.
- Service Worker serving stale assets after a release.
- Broken `sitemap.xml`, `robots.txt`, or HTTP 404 handling.

## 2. Cloudflare Pages Instant Rollback
1. Open **Cloudflare Dashboard → Workers & Pages → [Your Pages Project] → Deployments**.
2. Locate the last known good production deployment.
3. Click the **⋮** menu → **Rollback to this deployment**.
4. Cloudflare switches edge routing back immediately without waiting for a rebuild.

## 3. Git Recovery (Source of Truth)
Keep Git aligned with production so the next merge does not reintroduce the issue:
```bash
git log --oneline -n 10
git revert <bad-commit-sha>
git push origin main
```
Prefer `git revert` over `git reset --hard` on `main` to preserve audit history.

## 4. Service Worker & Cache Recovery
- Every build runs `scripts/version-sw.mjs`, generating a new `CACHE_NAME` (`pace-magazine-<timestamp>`).
- On `activate`, the new Service Worker deletes all previous caches automatically.
- `/sw.js` carries `Cache-Control: no-cache, no-store, must-revalidate` in `public/_headers`.
- If a defective Service Worker was deployed, push a clean rebuild immediately so clients fetch the updated `sw.js` and purge the broken cache.

## 5. Restoring Public Editorial Content
If an article was mistakenly approved:
1. Revert the commit touching `src/data/publishedArticles.json` and `public/data/publishedArticles.json`.
2. Run `npm run editorial:sync` if editing manually.
3. Rebuild and verify with `npm run build` (`verify:dist` checks that no pending/rejected item leaks into `dist/`).

## 6. Post-Rollback Verification
- Confirm `/` and `/news` render HTTP `200` with expected content.
- Confirm an unknown URL returns HTTP `404`.
- Confirm `/data/publishedArticles.json` contains only approved `verified` articles.
- Confirm `/sitemap.xml` and `/robots.txt` match `SITE_URL`.
- Check browser console for zero errors or CSP violations.
