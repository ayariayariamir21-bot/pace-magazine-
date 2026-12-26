# PACE MAGAZINE — Production Launch Checklist

Use `npm run readiness:check` during development (non-blocking diagnostic) and `npm run readiness:production` before launch (strict blocking gate).

## A. Project & Build
- [x] `npm run typecheck` passes (0 errors)
- [x] `npm run lint` passes (0 errors, 0 warnings)
- [x] `npm test` passes (27/27 tests)
- [x] `npm run build` succeeds and runs `verify:dist`
- [ ] Local Git repository initialized and pushed to GitHub (`NO_GIT_REPO` currently)

## B. Security
- [x] `npm audit --omit=dev` reports 0 vulnerabilities
- [x] `public/_headers` includes CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`
- [x] No API keys, tokens, or secrets in frontend code
- [x] `src/data/pendingArticles.json` excluded from `dist/` and JS bundle
- [x] External links use `rel="noopener noreferrer"`

## C. Editorial Data
- [x] 3-stage RSS pipeline collects strictly into `pending_review`
- [x] Only manually approved `verified` articles appear in `public/data/publishedArticles.json`
- [x] Demo events, gear, and sample stories are clearly labeled `Demo`
- [ ] Replace remaining demo events/gear with real verified data as needed

## D. Institutional Pages (Placeholders Blocking Launch)
- [x] All 8 institutional pages created in EN & FR and pre-rendered via SSG
- [ ] Replace `[CONTACT EMAIL TO BE CONFIGURED]`
- [ ] Replace `[PUBLISHER LEGAL IDENTITY TO BE CONFIGURED]`
- [ ] Replace `[BUSINESS ADDRESS TO BE CONFIGURED IF APPLICABLE]`
- [ ] Replace `[EFFECTIVE DATE TO BE CONFIGURED]`
- [ ] Legal review of `/privacy` and `/terms`

## E. Domain & DNS
- [ ] `.com` domain purchased
- [ ] Domain active on Cloudflare
- [ ] Canonical host (`www` vs. apex) redirect rule configured (`301`)
- [ ] `SITE_URL=https://[YOUR-REAL-DOMAIN.COM]` configured in Cloudflare Pages Production env

## F. Cloudflare Pages
- [ ] Project connected to GitHub `main` branch
- [ ] Build command: `npm run build`, Output directory: `dist`
- [ ] Node version `22` confirmed via `.nvmrc`
- [ ] HTTPS / SSL `Full (strict)` & Always Use HTTPS enabled
- [ ] Real HTTP `404` confirmed on unknown URL

## G. SEO
- [x] Pre-rendered HTML generated for 32 routes including `404.html`
- [x] `/search` and `/bookmarks` marked `noindex, nofollow` and excluded from `sitemap.xml`
- [ ] Absolute `SITE_URL` verified in live `sitemap.xml`, `robots.txt`, and canonical tags
- [ ] Sitemap submitted to Google Search Console & Bing Webmaster Tools
- [ ] Future phase: localized `/fr/` pre-rendering + `hreflang` for full bilingual SEO

## H. Performance
- [x] Route-level lazy loading & Vite vendor chunk splitting (`vendor-react`, `vendor-motion`, `vendor-i18n`)
- [x] Immutable cache on `/assets/*`, short revalidation on HTML & `/data/*`
- [ ] Run real Lighthouse audit on deployed production URL (targets: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+)

## I. Responsive
- [x] Audited at `1440px`, `1280px`, `768px`, `390px`, and `360px` with 0 horizontal overflow
- [ ] Re-verify on physical iOS and Android devices after deployment

## J. PWA
- [x] `manifest.webmanifest` with PNG `192×192`, `512×512`, and maskable `512×512` icons
- [x] Versioned Service Worker cache (`CACHE_NAME` bumped every build)
- [x] `/sw.js` served with `no-cache, no-store, must-revalidate`
- [ ] Manually test offline mode & update cycle in Chrome DevTools on live HTTPS origin

## K. Analytics & Privacy
- [x] Zero tracking cookies or unconfigured analytics scripts currently active
- [ ] If analytics is added later, choose a privacy-friendly tool or configure consent banner & update `/privacy`

## L. Post-Launch Verification
- [ ] Run `npm run readiness:production` with `SITE_URL` set (must exit 0)
- [ ] Spot-check `/`, `/news`, `/events`, `/gear`, `/about`, `/privacy`, `/article/:slug`, and `/404-test`
- [ ] Verify console has 0 errors and CSP blocks nothing required

## M. Launch Sign-Off
- [ ] Explicit user authorization before public deployment
