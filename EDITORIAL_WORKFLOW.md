# PACE MAGAZINE — Editorial Publishing Workflow (Phase 04)

PACE MAGAZINE uses a **frontend-only, Git-versioned editorial workflow**. Automated RSS ingestion **never** publishes articles directly to the public site.

## Files
- `src/data/pendingArticles.json` — Moderation queue (`pending_review` and `rejected` items). **Never imported into the browser bundle.**
- `src/data/publishedArticles.json` — Source of truth for explicitly approved (`verified`) articles.
- `public/data/publishedArticles.json` — Public static JSON loaded asynchronously at runtime by React (`/data/publishedArticles.json`).
- `src/data/demoContent.ts` — Clearly labeled demonstration entries (`status: "demo"`).

## 6-Step Editorial Process

1. **Review newly collected articles**  
   Run `npm run ingest:rss` (or inspect the automated GitHub Actions PR/commit on `src/data/pendingArticles.json`). Review items with `status: "pending_review"`.
2. **Verify the original source**  
   Open `originalUrl` to confirm the story is authentic, current, and comes from an authorized running publication.
3. **Edit or write an original summary**  
   Replace raw excerpts with a concise, original summary in English (`en`) and/or French (`fr`). Leave a language blank (`""`) rather than inserting an unverified machine translation — the frontend falls back cleanly to the available language.
4. **Verify image rights**  
   Keep `imageUrl: ""` unless you hold explicit permission or a verified license for the photograph. The UI renders a styled editorial placeholder automatically when `imageUrl` is empty.
5. **Approve or reject**  
   - To approve: `npm run editorial:approve -- <article-id>`  
     This moves the article from `pendingArticles.json` to `publishedArticles.json`, sets `status: "verified"`, and syncs `public/data/publishedArticles.json`.
   - To reject: `npm run editorial:reject -- <article-id>`  
     This keeps the article in `pendingArticles.json` with `status: "rejected"` so future RSS runs do not re-queue it as a duplicate.
   - To re-sync manually: `npm run editorial:sync`
6. **Publish via Git**  
   Commit and push `src/data/pendingArticles.json`, `src/data/publishedArticles.json`, and `public/data/publishedArticles.json`. Rebuild/deploy the site.

## Security Note
There is no fake frontend admin dashboard or hardcoded password. Publishing access is governed exclusively by Git repository permissions and pull request review.
