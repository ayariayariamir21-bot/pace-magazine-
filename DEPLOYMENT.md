# PACE MAGAZINE — Deployment & CI/CD Guide (Phase 07.5)

## Target Architecture
`GitHub → GitHub Actions (CI) → Vite + SSG Build → Cloudflare Pages → Custom .com Domain`

> **Status:** Local Git repository pushed to GitHub (`main`). CI/CD and Cloudflare Pages configuration files are prepared. No Cloudflare account or public deployment is currently connected.

---

## 1. Continuous Integration (`.github/workflows/ci.yml`)

### Triggers
- **Pull Requests** targeting `main`
- **Pushes** to `main` (ignoring `src/data/pendingArticles.json` and `**.md` so RSS moderation queue updates and documentation edits do not trigger unnecessary builds)
- **Manual run** via `workflow_dispatch`

### Quality Gates (fail-fast)
1. Checkout repository (`contents: read` — least privilege)
2. Setup Node.js from `.nvmrc` (Node `22` LTS) with npm cache
3. `npm ci` (reproducible lockfile install)
4. `npm run typecheck` (TypeScript strict mode)
5. `npm run lint` (ESLint)
6. `npm test` (Vitest + React Testing Library)
7. `npm run build` (SEO sitemap & robots generation, Service Worker versioning, Vite client build, SSG prerendering of 32 HTML files including `404.html`, and `scripts/verify-dist.mjs`)

### Troubleshooting Failing CI
- **`npm ci` fails:** Run `npm install` locally and commit the updated `package-lock.json`.
- **`typecheck` fails:** Run `npm run typecheck` locally and fix reported TypeScript errors.
- **`lint` fails:** Run `npm run lint` locally and resolve ESLint findings (never disable rules to silence bugs).
- **`test` fails:** Run `npm test` locally to inspect the failing assertion.
- **`build` / `verify-dist` fails:** Check `scripts/verify-dist.mjs` output (missing headers, placeholder domains, leaked pending articles, or invalid PNG icons).

---

## 2. Interaction Between `ci.yml` and `ingest-rss.yml`

- **`ingest-rss.yml`** runs every 12 hours (or manually) and **only** updates `src/data/pendingArticles.json` (`status: "pending_review"`). It **never** touches `publishedArticles.json` and **never** publishes articles automatically.
- **`ci.yml`** uses `paths-ignore: ['src/data/pendingArticles.json', '**.md']` on pushes to `main`, preventing queue-only RSS commits from triggering redundant builds or future Cloudflare deployments.
- When an editor approves an article locally (`npm run editorial:approve -- <id>`) and merges changes to `src/data/publishedArticles.json` and `public/data/publishedArticles.json`, `ci.yml` runs the full quality gate and rebuilds the SSG HTML.

---

## 3. Cloudflare Pages Settings (Pending Authorization)

- **Framework preset:** Vite / React
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Production branch:** `main`
- **Environment variable (required at launch):**
  - `SITE_URL=https://[your-real-domain.com]`
- **Files already prepared:**
  - `public/_headers` (CSP, security headers, cache rules)
  - `public/_redirects` (no blanket `/* /index.html 200`, true HTTP `404` via `dist/404.html`)
  - `.nvmrc` (Node `22` LTS)

> Do **not** store Cloudflare API tokens or personal secrets inside the repository. If a GitHub Actions deployment step is added later, use GitHub Repository Secrets with minimal Cloudflare Pages permissions.
