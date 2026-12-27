/**
 * PACE MAGAZINE — Optional AI Editorial Enrichment for Pending RSS Queue
 *
 * Uses the Gemini API (`GEMINI_API_KEY` from environment / GitHub Actions Secrets).
 * - Never runs in the browser and never exposes secrets to `dist/`.
 * - Never auto-publishes: every enriched item stays `status: "pending_review"`
 *   for 1-click human approval in `/studio/`.
 * - Gracefully skips if `GEMINI_API_KEY` is not set.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PENDING_PATH = path.resolve(__dirname, '../src/data/pendingArticles.json');

const API_KEY = (process.env.GEMINI_API_KEY || '').trim();
const MODELS = process.env.GEMINI_MODEL
  ? [process.env.GEMINI_MODEL.trim()]
  : ['gemini-flash-lite-latest', 'gemini-flash-latest'];
const MAX_ITEMS = Math.max(1, Number(process.env.MAX_AI_ITEMS || 5));
const REQUEST_TIMEOUT_MS = 35_000;

const VALID_CATEGORIES = new Set([
  'news',
  'marathons',
  'gear',
  'training',
  'trail',
  'nutrition',
  'technology',
]);

function needsEnrichment(article) {
  if (!article || article.status !== 'pending_review') return false;
  const hasEnTitle = Boolean(article.title?.en?.trim());
  const hasFrTitle = Boolean(article.title?.fr?.trim());
  const hasEnExcerpt = Boolean(article.excerpt?.en?.trim());
  const hasFrExcerpt = Boolean(article.excerpt?.fr?.trim());
  return !hasEnTitle || !hasFrTitle || !hasEnExcerpt || !hasFrExcerpt;
}

function buildPrompt(article) {
  const sourceTitle = article.title?.en || article.title?.fr || '';
  const sourceExcerpt = article.excerpt?.en || article.excerpt?.fr || '';
  return [
    'You are an editorial assistant for PACE MAGAZINE, an international bilingual (EN/FR) running magazine.',
    'Based ONLY on the headline and short excerpt below, produce a strict JSON object with these exact keys:',
    '- "titleEn": concise faithful English headline (keep brand, athlete, and race names intact)',
    '- "titleFr": concise faithful French headline (keep brand, athlete, and race names intact)',
    '- "summaryEn": original 1-2 sentence English editorial summary (max 240 chars, neutral journalistic tone, no invented facts, attribute source)',
    '- "summaryFr": original 1-2 sentence French editorial summary (max 240 chars, neutral journalistic tone, no invented facts, attribute source)',
    '- "category": exactly one of ["news","marathons","gear","training","trail","nutrition","technology"]',
    'Do NOT invent dates, prices, results, or quotes not present in the input.',
    'Return ONLY valid JSON with no markdown fences.',
    '',
    `Source: ${article.sourceName || 'Unknown'}`,
    `Original language: ${article.originalLanguage || 'en'}`,
    `Original URL: ${article.originalUrl || ''}`,
    `Headline: ${sourceTitle}`,
    `Excerpt: ${sourceExcerpt}`,
  ].join('\n');
}

function parseAiJson(rawText) {
  const cleaned = String(rawText)
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const parsed = JSON.parse(cleaned);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('AI response is not a JSON object.');
  }
  return parsed;
}

async function callGeminiOnce(model, prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(API_KEY)}`;
  const res = await fetch(url, {
    method: 'POST',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`${model} HTTP ${res.status}: ${body.slice(0, 140)}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error(`Empty response from ${model}.`);
  }
  return parseAiJson(text);
}

async function callGemini(prompt) {
  let lastError;
  for (const model of MODELS) {
    try {
      return await callGeminiOnce(model, prompt);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error('All Gemini models failed.');
}

async function run() {
  if (!API_KEY) {
    console.log(
      '[AI] GEMINI_API_KEY not configured — skipping AI enrichment (RSS queue untouched).',
    );
    return;
  }

  const raw = await fs.readFile(PENDING_PATH, 'utf8');
  const payload = JSON.parse(raw);
  const articles = Array.isArray(payload.articles) ? payload.articles : [];

  const candidates = articles.filter(needsEnrichment).slice(0, MAX_ITEMS);
  if (candidates.length === 0) {
    console.log('[AI] All pending_review articles already have EN/FR summaries.');
    return;
  }

  let enrichedCount = 0;
  let errorCount = 0;

  for (const article of candidates) {
    try {
      const result = await callGemini(buildPrompt(article));
      const titleEn = String(result.titleEn || article.title?.en || '').trim();
      const titleFr = String(result.titleFr || article.title?.fr || '').trim();
      const summaryEn = String(result.summaryEn || article.excerpt?.en || '').trim().slice(0, 260);
      const summaryFr = String(result.summaryFr || article.excerpt?.fr || '').trim().slice(0, 260);
      const category = VALID_CATEGORIES.has(String(result.category || ''))
        ? String(result.category)
        : article.category;

      article.title = {
        en: article.title?.en?.trim() || titleEn,
        fr: article.title?.fr?.trim() || titleFr,
      };
      article.excerpt = {
        en: article.excerpt?.en?.trim() || summaryEn,
        fr: article.excerpt?.fr?.trim() || summaryFr,
      };
      article.category = category;
      article.sections = [
        {
          heading: {
            en: `Editorial Summary (${article.sourceName})`,
            fr: `Résumé éditorial (${article.sourceName})`,
          },
          paragraphs: [
            {
              en: article.excerpt.en,
              fr: article.excerpt.fr,
            },
          ],
        },
      ];
      // Explicitly keep status as pending_review (never auto-publish)
      article.status = 'pending_review';
      enrichedCount += 1;
      console.log(`[AI OK] ${article.id} -> ${category}`);
    } catch (error) {
      errorCount += 1;
      console.warn(
        `[AI WARN] ${article.id}: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  }

  if (enrichedCount > 0) {
    payload.generatedAt = new Date().toISOString();
    await fs.writeFile(PENDING_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  }

  console.log(
    `[AI] Complete — enriched: ${enrichedCount} | errors: ${errorCount} | models: ${MODELS.join(', ')}`,
  );

  if (process.env.GITHUB_STEP_SUMMARY) {
    const lines = [
      '### PACE MAGAZINE — AI Enrichment Report',
      `- Models: \`${MODELS.join(', ')}\``,
      `- Enriched (pending_review, never auto-published): **${enrichedCount}**`,
      `- Errors: **${errorCount}**`,
    ];
    await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, `${lines.join('\n')}\n`, 'utf8');
  }
}

void run();
