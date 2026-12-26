/**
 * Repository independence tests
 * -----------------------------
 * COSYdictionary must render with nothing but its own files. Two checks:
 *
 *  1. Static: no page loads CSS, JS, a font or an image from a sibling
 *     repository (scripts/check-no-cross-repo-assets.cjs).
 *  2. Live: the browser makes no stylesheet/script/font/image request to a
 *     sibling repository, and the dictionary still renders real entries.
 *
 * Data fetches (JSON from COSYpractice or COSYlanguages) are out of scope:
 * they are optional content and degrade to an empty widget.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startStaticServer } from './helpers/static-server.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SIBLING_ORIGIN = 'https://cosylanguages.github.io/';
const ASSET_TYPES = new Set(['stylesheet', 'script', 'font', 'image', 'media']);
function isSiblingAsset(url) {
  const parsed = new URL(url);
  if (parsed.hostname !== 'cosylanguages.github.io') return false;
  return !(parsed.pathname === '/COSYdictionary' || parsed.pathname.startsWith('/COSYdictionary/'));
}

test('no page references a sibling repository asset', () => {
  const output = execFileSync(process.execPath, ['scripts/check-no-cross-repo-assets.cjs'], { cwd: ROOT, encoding: 'utf8' });
  assert.match(output, /No cross-repository or missing runtime assets/);
});

test('pages render without loading sibling repository assets', async () => {
  const { base, close } = await startStaticServer(ROOT);
  let browser;

  try {
    browser = await chromium.launch({ headless: true });
    const page = await (await browser.newContext()).newPage();
    const violations = [];
    const fonts = [];
    page.on('request', (request) => {
      if (!ASSET_TYPES.has(request.resourceType())) return;
      if (!isSiblingAsset(request.url())) return;
      violations.push(`${request.resourceType()} ${request.url()}`);
    });
    page.on('response', (response) => {
      if (response.request().resourceType() === 'font') fonts.push(response.status());
    });

    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('#dictionary-app .cosy-dict-wotd-word', { timeout: 20000 });
    assert.deepEqual(violations, [], 'dictionary page asset requests stay on this repository');
    assert.ok(fonts.length > 0, 'self-hosted fonts were requested');
    assert.ok(fonts.every((status) => status === 200), `font files resolve locally: ${fonts.join(', ')}`);

    violations.length = 0;
    await page.goto(base, { waitUntil: 'networkidle' });
    assert.deepEqual(violations, [], 'hub page asset requests stay on this repository');

    violations.length = 0;
    await page.goto(base + 'products/statistics/', { waitUntil: 'networkidle' });
    await page.waitForSelector('body[data-rendered="true"]', { timeout: 20000 });
    assert.deepEqual(violations, [], 'statistics page asset requests stay on this repository');

    const published = JSON.parse(fs.readFileSync(path.join(ROOT, 'stats.json'), 'utf8'));
    const shownEntries = await page.textContent('[data-stat="entries"]');
    assert.equal(Number(shownEntries.replace(/[^0-9]/g, '')), published.totals.entries, 'statistics page shows the published entry count');
    assert.equal(await page.locator('#languages tr').count(), published.languages.length, 'one table row per language');
  } finally {
    if (browser) await browser.close();
    await close();
  }
});

test('hub daily strip reads local data and exposes no sibling links', async () => {
  const { base, close } = await startStaticServer(ROOT);
  let browser;

  try {
    browser = await chromium.launch({ headless: true });
    const page = await (await browser.newContext()).newPage();
    const requests = [];
    page.on('request', (request) => {
      if (/^https:\/\/cosylanguages\.github\.io\/COSY(languages|practice|games|tools)\//.test(request.url())) {
        requests.push(request.url());
      }
    });

    await page.goto(base, { waitUntil: 'networkidle' });
    await page.waitForSelector('#today-strip .daily-strip-tab', { timeout: 20000 });
    await page.waitForTimeout(500);
    assert.deepEqual(requests, [], 'the daily strip does not fetch sibling data');
    assert.equal(await page.locator('#today-strip a[href*="cosylanguages.github.io/COSY"]').count(), 0);
  } finally {
    if (browser) await browser.close();
    await close();
  }
});
