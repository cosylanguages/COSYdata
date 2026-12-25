/**
 * Per-language PWA tests
 * ----------------------
 * The dictionary pages are installable apps. These tests keep the generated
 * manifests, cache lists and service workers honest, then load one app and
 * verify that the shell is still available after the network is switched off.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startStaticServer } from './helpers/static-server.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DICTIONARIES = JSON.parse(fs.readFileSync(path.join(ROOT, 'templates/dictionaries.json'), 'utf8'));

const langDir = (code) => path.join(ROOT, 'vocabulary', code);
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

test('every language has a complete installable manifest', () => {
  for (const entry of DICTIONARIES) {
    const manifest = readJson(path.join(langDir(entry.code), 'manifest.webmanifest'));
    assert.equal(manifest.name, `COSYdictionary Pocket: ${entry.title.replace(/\s*—\s*COSYdictionary$/, '').trim()}`, `${entry.code}: name`);
    assert.equal(manifest.short_name, `COSY ${entry.code.toUpperCase()}`, `${entry.code}: short_name`);
    assert.equal(manifest.lang, entry.code, `${entry.code}: lang`);
    assert.equal(manifest.start_url, './index.html', `${entry.code}: start_url`);
    assert.equal(manifest.scope, './', `${entry.code}: scope`);
    assert.equal(manifest.display, 'standalone', `${entry.code}: display`);
    assert.ok(manifest.icons.some((icon) => icon.sizes === '192x192'), `${entry.code}: 192 icon`);
    assert.ok(manifest.icons.some((icon) => icon.sizes === '512x512'), `${entry.code}: 512 icon`);
    for (const icon of manifest.icons) {
      assert.ok(fs.existsSync(path.resolve(langDir(entry.code), icon.src)), `${entry.code}: missing ${icon.src}`);
    }
  }
});

test('cache lists contain only existing local files and cover the dictionary data', () => {
  for (const entry of DICTIONARIES) {
    const dir = langDir(entry.code);
    const shell = readJson(path.join(dir, 'precache.pwa'));
    const pack = readJson(path.join(dir, 'offline-pack.pwa'));

    for (const url of [...shell, ...pack]) {
      assert.ok(!/^https?:\/\//.test(url), `${entry.code}: remote cache URL ${url}`);
      assert.ok(!path.isAbsolute(url), `${entry.code}: absolute cache URL ${url}`);
      const file = path.resolve(dir, url);
      assert.ok(fs.existsSync(file), `${entry.code}: missing cached file ${url}`);
    }

    assert.ok(shell.includes('./index.html'), `${entry.code}: shell page`);
    assert.ok(shell.includes('./index.json'), `${entry.code}: shell index`);
    assert.ok(shell.includes('./search-index.json'), `${entry.code}: shell search index`);
    assert.ok(shell.includes('./manifest.webmanifest'), `${entry.code}: shell manifest`);
    assert.ok(shell.includes('../../shared/dictionary-ui.js'), `${entry.code}: dictionary UI`);
    assert.ok(shell.includes('../../shared/pwa.js'), `${entry.code}: pwa module`);

    const dataFiles = [];
    const walk = (folder) => {
      for (const item of fs.readdirSync(folder, { withFileTypes: true })) {
        const full = path.join(folder, item.name);
        if (item.isDirectory()) walk(full);
        else if (item.name.endsWith('.json') && !['index.json', 'flat-index.json', 'search-index.json'].includes(item.name) && !item.name.endsWith('-tracks.json')) {
          dataFiles.push(path.relative(dir, full).split(path.sep).join('/'));
        }
      }
    };
    walk(dir);
    for (const file of dataFiles) {
      assert.ok(pack.includes(`./${file}`), `${entry.code}: offline pack missing ${file}`);
    }
  }
});

test('the service worker caches the shell and serves the page offline', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(base + 'vocabulary/cv/', { waitUntil: 'networkidle' });

    const scope = await page.evaluate(async () => (await navigator.serviceWorker.ready).scope);
    assert.equal(new URL(scope).pathname, '/vocabulary/cv/');

    const status = await page.evaluate(
      () =>
        new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error('service worker status timed out')), 15000);
          navigator.serviceWorker.addEventListener('message', (event) => {
            if (event.data && event.data.type === 'STATUS') {
              clearTimeout(timer);
              resolve(event.data);
            }
          });
          navigator.serviceWorker.ready.then((registration) => {
            registration.active.postMessage({ type: 'GET_STATUS' });
          });
        })
    );
    assert.equal(status.shell.cached, true, 'the app shell is cached');

    await page.reload({ waitUntil: 'networkidle' });
    assert.equal(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)), true, 'the page is controlled');

    await context.setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.cosy-dict-search-input', { timeout: 15000 });
    assert.equal(await page.locator('.cosy-dict-search-input').count(), 1, 'the offline shell renders');
  } finally {
    await browser.close();
    await close();
  }
});

test('the offline pack makes entry details available without the network', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(base + 'vocabulary/ka/', { waitUntil: 'networkidle' });
    await page.evaluate(async () => navigator.serviceWorker.ready);
    await page.waitForFunction(() => {
      const status = document.querySelector('.cosy-pwa-status');
      return status && !status.hidden;
    });

    await page.locator('.cosy-pwa-download').click();
    await page.waitForFunction(() => document.querySelector('.cosy-pwa-download')?.hidden, { timeout: 120000 });

    await context.setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.cosy-dict-search-input');
    await page.fill('.cosy-dict-search-input', 'სახლი');
    await page.keyboard.press('Enter');

    const card = page.locator('.cosy-dict-card[data-entry-id="ka:sakli:noun"]').first();
    await card.waitFor();
    await card.locator('.cosy-dict-expand-btn').click();
    await card.locator('.cosy-dict-definitions').waitFor({ timeout: 15000 });
    assert.match(await card.innerText(), /სახლი/);
  } finally {
    await browser.close();
    await close();
  }
});
