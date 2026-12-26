/**
 * Automatic Service Worker cache versioning script (Phase 06.1).
 * Injects a fresh build version into `public/sw.js` so old caches are evicted
 * cleanly on `activate` after every deployment.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SW_PATH = path.resolve(__dirname, '../public/sw.js');

async function run() {
  const versionStamp =
    process.env.BUILD_VERSION ||
    new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 14);
  const newCacheName = `pace-magazine-${versionStamp}`;

  const content = await fs.readFile(SW_PATH, 'utf8');
  const updated = content.replace(
    /const CACHE_NAME = ['"][^'"]+['"];/,
    `const CACHE_NAME = '${newCacheName}';`,
  );

  if (updated === content) {
    throw new Error('Could not find CACHE_NAME declaration in public/sw.js');
  }

  await fs.writeFile(SW_PATH, updated, 'utf8');
  console.log(`[PWA] Service Worker CACHE_NAME updated to ${newCacheName}`);
}

void run();
