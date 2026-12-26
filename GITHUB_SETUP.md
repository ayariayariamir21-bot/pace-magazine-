# PACE MAGAZINE — GitHub Setup Guide

> **Status:** Local Git repository initialized on `main`. No remote GitHub repository has been created and no push has been executed yet.

## 1. Create the GitHub Repository (Manual User Action)
1. Sign in to GitHub and click **New repository**.
2. Name it (e.g., `pace-magazine`).
3. Choose visibility:
   - **Private** (recommended while legal placeholders and demo content are being finalized), or
   - **Public** (ready for open collaboration later).
4. **Do not** initialize with a README, `.gitignore`, or license (they already exist locally).

## 2. Connect Remote & Push `main`
After creating the empty repository on GitHub, run from `E:\pace-magazine`:
```bash
git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO>.git
git branch -M main
git push -u origin main
```

## 3. Protect the `main` Branch
In **Settings → Branches → Add branch protection rule** (`main`):
- Require a pull request before merging.
- Require status checks to pass before merging: select **`Typecheck, Lint, Test & SSG Build`** (from `.github/workflows/ci.yml`).
- Restrict direct force pushes and branch deletion.

## 4. Enable & Verify GitHub Actions
In **Settings → Actions → General**:
- Allow GitHub Actions to run for this repository.
- Under **Workflow permissions**:
  - Keep **Read repository contents and packages permissions** as the repository default.
  - `.github/workflows/ingest-rss.yml` explicitly requests `permissions: contents: write` only for committing `src/data/pendingArticles.json`.
- `.github/workflows/ci.yml` requests strictly `permissions: contents: read`.

## 5. Security Checklist
- Never commit `.env` files, personal access tokens, or Cloudflare API keys.
- Use GitHub Repository Secrets only if a future phase requires automated API deployment.
- Keep `src/data/pendingArticles.json` under Git review — never auto-publish to `publishedArticles.json`.
