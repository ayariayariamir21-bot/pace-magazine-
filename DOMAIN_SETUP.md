# PACE MAGAZINE — Custom `.com` Domain Setup Guide

> **Status:** No domain has been purchased, no availability check or pricing claim is made here, and no DNS records have been modified.

## Lifecycle Distinction
1. **Domain purchased:** Registered in your own registrar account (e.g. Cloudflare Registrar or another registrar).
2. **Domain configured:** Nameservers/DNS records point to Cloudflare Pages.
3. **Domain verified:** Cloudflare marks the custom domain **Active** with a valid SSL certificate.
4. **Site published:** Production build succeeds with `SITE_URL=https://[YOUR-REAL-DOMAIN.COM]` and serves live traffic.

---

## Step 1 — Choose & Purchase a `.com` Domain (User Action)
- Choose a short, memorable running-media domain name.
- Check live availability and current renewal pricing directly with your chosen registrar.
- Enable registrar lock and 2FA on your account.

## Step 2 — Add the Domain to Cloudflare
- In the Cloudflare dashboard, choose **Add a domain**.
- Update your registrar's nameservers to the two nameservers assigned by Cloudflare (if registered outside Cloudflare).
- Wait for DNS propagation until Cloudflare reports the zone as **Active**.

## Step 3 — Connect the Domain to Cloudflare Pages
- Open your Pages project → **Custom domains → Set up a custom domain**.
- Add your chosen apex domain (e.g. `[your-domain.com]`).
- Cloudflare Pages automatically creates the required DNS record and provisions the SSL/TLS certificate.

## Step 4 — Choose Canonical Host (`www` vs. Apex)
Pick **one** canonical host and redirect the other with HTTP `301`:
- **Recommended:** Apex (`https://[your-domain.com]`) as canonical, with a Cloudflare Redirect Rule sending `https://www.[your-domain.com]/*` → `https://[your-domain.com]/$1` (`301`).
- Keep `SITE_URL` strictly equal to that chosen canonical origin (no trailing slash).

## Step 5 — Set `SITE_URL` & Rebuild
In Cloudflare Pages → **Settings → Environment variables → Production**:
```env
SITE_URL=https://[YOUR-REAL-DOMAIN.COM]
```
Trigger a production rebuild so that:
- `scripts/generate-sitemap.mjs` outputs absolute `<loc>` URLs in `dist/sitemap.xml` and emits `Sitemap: https://[YOUR-REAL-DOMAIN.COM]/sitemap.xml` in `dist/robots.txt`.
- `scripts/prerender.mjs` writes absolute `<link rel="canonical">` and `og:url` values into all 32 pre-rendered HTML files.

## Step 6 — Final Verification
- Confirm HTTPS loads with no certificate warning.
- Confirm `http://` redirects to `https://`.
- Confirm non-canonical host (`www` or apex) redirects `301` to the canonical host.
- Confirm `https://[YOUR-REAL-DOMAIN.COM]/sitemap.xml` and `/robots.txt` return HTTP `200` with matching absolute URLs.
