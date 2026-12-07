import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startStaticServer } from './helpers/static-server.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LANGS = ['en', 'fr', 'it', 'de', 'ru', 'el', 'es', 'pt', 'hy', 'ka', 'ba', 'br', 'cv', 'tt'];

test('the core verb page localizes its shell for every language', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });

    await page.goto(base + 'top10-verbs.html', { waitUntil: 'networkidle' });
    await page.waitForSelector('.verb-card', { timeout: 20000 });

    const uiKeys = await page.evaluate(() => Object.keys(UI).sort());
    assert.deepEqual(uiKeys, [...LANGS].sort(), 'the page has UI strings for all 14 languages');
    assert.equal(await page.locator('.verb-card').count(), 40, 'all 40 cards render');

    for (const lang of LANGS) {
      await page.selectOption('#lang-select', lang);
      await page.waitForTimeout(80);
      const state = await page.evaluate(() => ({
        lang: document.documentElement.lang,
        title: document.title,
        hero: document.getElementById('hero-title').textContent,
        part: document.getElementById('part-label').textContent,
        target: document.getElementById('target-label').textContent,
        search: document.getElementById('search-input').placeholder,
        footer: document.getElementById('footer-text').textContent,
        partAll: document.getElementById('part-btn-0').textContent,
        cardTitle: document.querySelector('.verb-title')?.textContent?.trim() || '',
      }));

      assert.equal(state.lang, lang, `${lang}: html lang follows the selector`);
      assert.ok(state.title.startsWith(state.hero), `${lang}: page title uses the localized heading`);
      for (const [field, value] of Object.entries(state)) {
        if (field === 'lang') continue;
        assert.ok(value.trim().length > 0, `${lang}: ${field} is not empty`);
      }

      if (lang !== 'en') {
        assert.notEqual(state.hero, 'Core Verb Conjugation Tables', `${lang}: heading is localized`);
        assert.notEqual(state.part, 'Article part:', `${lang}: part label is localized`);
        assert.notEqual(state.target, 'Target language:', `${lang}: target label is localized`);
        assert.notEqual(state.search, 'Search verbs…', `${lang}: search placeholder is localized`);
        assert.ok(!state.footer.includes('All rights reserved'), `${lang}: footer is localized`);
        assert.ok(!state.cardTitle.includes('to exist / copula'), `${lang}: cards have no English gloss`);
      }
    }

    assert.deepEqual(errors, [], 'switching languages raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});
