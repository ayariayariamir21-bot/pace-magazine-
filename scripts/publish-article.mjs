/**
 * Git-versioned Editorial Publishing CLI for PACE MAGAZINE (Phase 04).
 * Usage:
 *   npm run editorial:approve -- <article-id>
 *   npm run editorial:reject -- <article-id>
 *   npm run editorial:sync
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PENDING_PATH = path.resolve(__dirname, '../src/data/pendingArticles.json');
const PUBLISHED_PATH = path.resolve(__dirname, '../src/data/publishedArticles.json');
const PUBLIC_PUBLISHED_PATH = path.resolve(__dirname, '../public/data/publishedArticles.json');

async function readJson(filePath, fallback) {
  try {
    return JSON.parse(await fs.readFile(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

async function writeJson(filePath, data) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

async function syncPublic(publishedPayload) {
  const verifiedOnly = (publishedPayload.articles ?? []).filter(
    (article) => article.status === 'verified',
  );
  await writeJson(PUBLIC_PUBLISHED_PATH, {
    generatedAt: publishedPayload.generatedAt ?? new Date().toISOString(),
    articles: verifiedOnly,
  });
  return verifiedOnly.length;
}

async function run() {
  const [command, targetId] = process.argv.slice(2);
  const pending = await readJson(PENDING_PATH, { generatedAt: '', summaries: [], articles: [] });
  const published = await readJson(PUBLISHED_PATH, { generatedAt: new Date().toISOString(), articles: [] });

  if (command === 'sync') {
    const count = await syncPublic(published);
    console.log(`[SYNC] Exported ${count} verified article(s) to public/data/publishedArticles.json`);
    return;
  }

  if (!targetId) {
    console.error('Usage: node scripts/publish-article.mjs <approve|reject|sync> [article-id]');
    process.exitCode = 1;
    return;
  }

  const index = (pending.articles ?? []).findIndex((a) => a.id === targetId);
  if (index < 0) {
    console.error(`Article id "${targetId}" not found in pendingArticles.json`);
    process.exitCode = 1;
    return;
  }

  const article = pending.articles[index];
  if (command === 'approve') {
    const approved = {
      ...article,
      status: 'verified',
      verifiedAt: new Date().toISOString(),
    };
    pending.articles.splice(index, 1);
    published.articles = [approved, ...(published.articles ?? [])];
    published.generatedAt = new Date().toISOString();
    await writeJson(PENDING_PATH, pending);
    await writeJson(PUBLISHED_PATH, published);
    const count = await syncPublic(published);
    console.log(`[APPROVED] ${targetId} -> published (${count} total verified)`);
    return;
  }

  if (command === 'reject') {
    pending.articles[index] = {
      ...article,
      status: 'rejected',
      rejectedAt: new Date().toISOString(),
    };
    await writeJson(PENDING_PATH, pending);
    console.log(`[REJECTED] ${targetId} marked as rejected (kept for deduplication)`);
    return;
  }

  console.error(`Unknown command "${command}". Use approve, reject, or sync.`);
  process.exitCode = 1;
}

void run();
