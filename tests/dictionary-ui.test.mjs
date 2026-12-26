/**
 * Dictionary UI rendering tests
 * -----------------------------
 * The dictionary page is the most visited page in the repository and had no
 * test that looked at it as a user does. Two filters were dead: the theme tiles
 * read a sub-theme map that the page never received, and the level view read a
 * theme map that was never received either. Both threw a ReferenceError on every
 * render, which the browser reported and nothing caught.
 *
 * These tests render the page, fail on any page error, and click through the
 * three browse modes.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startStaticServer } from './helpers/static-server.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HEADINGS = Object.fromEntries(
  JSON.parse(fs.readFileSync(path.join(ROOT, 'templates/dictionaries.json'), 'utf8'))
    .map((dictionary) => [dictionary.code, dictionary.heading.replace(/\s*—\s*COSYdictionary\s*$/, '')])
);

test('the dictionary page renders and its browse modes work', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined
  });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });

    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-wotd-word', { timeout: 20000 });
    assert.deepEqual(errors, [], 'rendering the dictionary raises no page errors');

    const tiles = page.locator('.cosy-dict-tile-card');
    const tileCount = await tiles.count();
    assert.ok(tileCount > 0, 'themes are listed');
    const tileText = await tiles.first().innerText();
    assert.match(tileText, /sub-themes/, 'a theme tile reports how many sub-themes it has');

    const levelCards = page.locator('.cosy-dict-level-card');
    assert.equal(await levelCards.count(), 6, 'the home view lists all six CEFR level cards');

    const idiomToggle = page.locator('.cosy-dict-idiom-toggle');
    assert.equal(await idiomToggle.count(), 1, 'the home view offers the Idiom of the Day');
    assert.equal(await idiomToggle.isVisible(), true, 'the Idiom of the Day control is visible');
    assert.equal(await page.locator('.cosy-dict-ecosystem-links').count(), 0, 'the footer carries no ecosystem promo');

    await tiles.first().click();
    await page.waitForSelector('.cosy-dict-subnav-chips [data-subnav]', { timeout: 10000 });
    const subChips = await page.locator('.cosy-dict-subnav-chips [data-subnav]').count();
    assert.ok(subChips > 1, 'opening a theme lists its sub-themes');

    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-level-rail [data-level-rail="B1"]', { timeout: 20000 });
    await page.locator('[data-level-rail="B1"]').click();
    await page.waitForSelector('.cosy-dict-subnav-chips [data-subnav-theme]', { timeout: 10000 });
    const themeChips = await page.locator('.cosy-dict-subnav-chips [data-subnav-theme]').count();
    assert.ok(themeChips > 1, 'opening a level lists its themes');
    assert.equal(await page.locator('[data-level-rail="B1"]').getAttribute('aria-pressed'), 'true', 'the active level is marked');

    assert.deepEqual(errors, [], 'browsing raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('the level rail switches levels and opens the brainstorm mosaic', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined
  });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });

    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-level-rail', { timeout: 20000 });
    assert.equal(await page.locator('.cosy-dict-level-pill').count(), 7, 'the rail lists six levels and Brainstorm');

    await page.locator('[data-level-rail="B1"]').click();
    await page.waitForSelector('.cosy-dict-results-title', { timeout: 10000 });
    assert.match(await page.locator('.cosy-dict-results-title').innerText(), /B1/);
    assert.equal(await page.locator('[data-level-rail="B1"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.cosy-dict-wotd').count(), 1, 'the daily card stays on the level view');

    await page.locator('[data-level-rail="BRAINSTORM"]').click();
    await page.waitForSelector('.cosy-dict-brainstorm-grid', { timeout: 10000 });
    assert.equal(await page.locator('.cosy-dict-brainstorm-tile').count(), 48, 'eight words from each level');
    assert.equal(await page.locator('.cosy-dict-brainstorm-level-group').count(), 6, 'the mosaic is divided into six CEFR levels');
    const levelHeadings = await page.locator('.cosy-dict-brainstorm-level-title').allInnerTexts();
    assert.deepEqual(levelHeadings, ['Level A1', 'Level A2', 'Level B1', 'Level B2', 'Level C1', 'Level C2']);
    assert.equal(await page.locator('[data-level-rail="BRAINSTORM"]').getAttribute('aria-pressed'), 'true');

    const beforeWords = await page.locator('.cosy-dict-brainstorm-word').allInnerTexts();
    await page.locator('#cosy-brainstorm-shuffle').click();
    const afterWords = await page.locator('.cosy-dict-brainstorm-word').allInnerTexts();
    assert.notDeepEqual(afterWords, beforeWords, 'Shuffle changes the selection');

    await page.locator('.cosy-dict-brainstorm-tile').first().click();
    await page.waitForSelector('.cosy-dict-card.is-expanded', { timeout: 10000 });
    assert.deepEqual(errors, [], 'the rail and brainstorm raise no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('every dictionary language groups Brainstorm by its available levels without English count labels', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined
  });
  const languages = ['ba', 'br', 'cv', 'de', 'el', 'en', 'es', 'fr', 'hy', 'it', 'ka', 'pt', 'ru', 'tt'];

  try {
    const context = await browser.newContext();
    for (const language of languages) {
      const page = await context.newPage();
      await page.goto(`${base}vocabulary/${language}/?brainstorm=1`, { waitUntil: 'networkidle' });
      await page.waitForSelector('.cosy-dict-brainstorm-level-group', { timeout: 20000 });

      const groups = await page.locator('.cosy-dict-brainstorm-level-group').count();
      assert.ok(groups > 0 && groups <= 6, `${language}: renders one group per non-empty CEFR level`);

      const labels = await page.locator('.cosy-dict-brainstorm-level-count').allInnerTexts();
      for (const label of labels) {
        const count = Number.parseInt(label, 10);
        assert.ok(count >= 1 && count <= 8, `${language}: group count stays between one and eight`);
        if (language === 'en') assert.equal(count, 8, 'English shows eight words at every CEFR level');
        if (language !== 'en') assert.doesNotMatch(label, /^\d+\s+word$/i, `${language}: count label is localized`);
      }

      const headings = await page.locator('.cosy-dict-brainstorm-level-title').allInnerTexts();
      if (language !== 'en') {
        assert.ok(headings.every((heading) => !heading.startsWith('Level ')), `${language}: level headings are localized`);
      }

      const subtitle = await page.locator('.cosy-dict-brainstorm-subtitle').innerText();
      assert.doesNotMatch(subtitle, /every level/i, `${language}: subtitle does not promise levels that have no words`);

      const heading = await page.locator('.cosy-dict-title').innerText();
      assert.ok(heading.startsWith(HEADINGS[language]), `${language}: keeps its localized heading after rendering`);

      const searchLabel = await page.locator('.cosy-dict-definition-search').innerText();
      if (language !== 'en') {
        assert.doesNotMatch(searchLabel, /Search definitions/i, `${language}: search label is localized`);
      }
      await page.close();
    }
  } finally {
    await browser.close();
    await close();
  }
});

test('the idiom of the day replaces the Word of the Day card and switches back', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined
  });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });

    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    const toggle = page.locator('.cosy-dict-idiom-toggle');
    await toggle.waitFor({ timeout: 20000 });
    await page.waitForSelector('.cosy-dict-wotd-def', { timeout: 20000 });

    const wordText = await page.locator('.cosy-dict-wotd-card').innerText();
    assert.match(await toggle.innerText(), /Idiom of the Day/i, 'the button offers the idiom first');
    assert.match(await page.locator('.cosy-dict-wotd-badge').innerText(), /Word of the Day/i);
    assert.equal(await page.locator('#cosy-idiom-card').count(), 0, 'the old side panel is gone');

    await toggle.click();
    await page.waitForSelector('.cosy-dict-wotd.is-idiom .cosy-dict-wotd-def', { timeout: 10000 });
    assert.match(await toggle.innerText(), /Word of the Day/i, 'the button offers the word back');
    assert.match(await page.locator('.cosy-dict-wotd-badge').innerText(), /Idiom of the Day/i);
    assert.equal(await page.locator('.cosy-dict-wotd-word').count(), 1, 'the card holds one headword');
    const idiomText = await page.locator('.cosy-dict-wotd-card').innerText();
    assert.notEqual(idiomText, wordText, 'the idiom replaces the word content');

    await toggle.click();
    await page.waitForSelector('.cosy-dict-wotd:not(.is-idiom) .cosy-dict-wotd-def', { timeout: 10000 });
    assert.match(await toggle.innerText(), /Idiom of the Day/i, 'the button offers the idiom again');
    assert.match(await page.locator('.cosy-dict-wotd-badge').innerText(), /Word of the Day/i);
    assert.equal(await page.locator('.cosy-dict-wotd-card').innerText(), wordText, 'the word content returns');
    assert.deepEqual(errors, [], 'switching daily cards raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('the daily card stays on every level and remembers the word/idiom choice', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined
  });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });

    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.locator('.cosy-dict-idiom-toggle').waitFor({ timeout: 20000 });
    await page.locator('.cosy-dict-idiom-toggle').click();
    await page.waitForSelector('.cosy-dict-wotd.is-idiom .cosy-dict-wotd-def', { timeout: 10000 });

    await page.locator('[data-level-rail="B1"]').click();
    await page.waitForSelector('.cosy-dict-results-title', { timeout: 10000 });
    assert.equal(await page.locator('.cosy-dict-wotd').count(), 1, 'B1 keeps the daily card');
    assert.equal(await page.locator('.cosy-dict-wotd.is-idiom').count(), 1, 'B1 keeps the selected idiom view');
    assert.match(await page.locator('.cosy-dict-wotd-badge').innerText(), /Idiom of the Day/i);

    await page.locator('[data-level-rail="A1"]').click();
    await page.waitForSelector('.cosy-dict-results-title', { timeout: 10000 });
    assert.equal(await page.locator('.cosy-dict-wotd.is-idiom').count(), 1, 'A1 keeps the selected idiom view');

    await page.locator('.cosy-dict-idiom-toggle').click();
    await page.waitForSelector('.cosy-dict-wotd:not(.is-idiom) .cosy-dict-wotd-def', { timeout: 10000 });
    assert.match(await page.locator('.cosy-dict-wotd-badge').innerText(), /Word of the Day/i);
    assert.deepEqual(errors, [], 'the persistent daily card raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('an entry shows its own antonyms, and placeholders never reach the chips', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-search-input', { timeout: 20000 });

    await page.fill('.cosy-dict-search-input', 'easy');
    await page.keyboard.press('Enter'); // closes the autocomplete overlay
    const card = page
      .locator('.cosy-dict-card')
      .filter({ has: page.locator('.cosy-dict-headword', { hasText: /^easy$/i }) })
      .first();
    await card.locator('.cosy-dict-expand-btn').click();
    await page.waitForSelector('.cosy-dict-chip-antonym', { timeout: 10000 });

    const antonyms = await page.locator('.cosy-dict-chip-antonym').allInnerTexts();
    assert.deepEqual(antonyms.sort(), ['difficult', 'hard'], 'the entry renders the antonyms it stores');

    const chips = await page.locator('.cosy-dict-chip').allInnerTexts();
    assert.ok(
      !chips.some((chip) => chip.trim().toLowerCase().startsWith('no_')),
      `no placeholder chip rendered, got: ${chips.join(' | ')}`
    );
  } finally {
    await browser.close();
    await close();
  }
});

test('a polysemous headword shows sense labels and its word family', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-search-input', { timeout: 20000 });

    await page.fill('.cosy-dict-search-input', 'bank');
    await page.keyboard.press('Enter');
    await page.waitForSelector('.cosy-dict-sense-label', { timeout: 10000 });
    const labels = await page.locator('.cosy-dict-sense-label').allInnerTexts();
    assert.ok(labels.includes('land beside a river'), `the river sense has a label, got: ${labels.join(' | ')}`);
    assert.ok(labels.includes('financial institution'), `the finance sense has a label, got: ${labels.join(' | ')}`);

    await page.fill('.cosy-dict-search-input', 'season');
    await page.keyboard.press('Enter');
    await page.waitForSelector('.cosy-dict-sense-label:has-text("add flavour to food")', { timeout: 10000 });
    const card = page
      .locator('.cosy-dict-card')
      .filter({ has: page.locator('.cosy-dict-sense-label', { hasText: 'add flavour to food' }) })
      .first();
    await card.locator('.cosy-dict-expand-btn').click();
    await page.waitForSelector('.cosy-dict-chip-derivative', { timeout: 10000 });
    const family = await page.locator('.cosy-dict-chip-derivative').allInnerTexts();
    assert.ok(family.some((chip) => chip.startsWith('seasoning')), `the verb shows its family, got: ${family.join(' | ')}`);
  } finally {
    await browser.close();
    await close();
  }
});


test('clicking a linked family member opens its entry', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-search-input', { timeout: 20000 });

    await page.fill('.cosy-dict-search-input', 'develop');
    await page.keyboard.press('Enter');
    const card = page
      .locator('.cosy-dict-card')
      .filter({ has: page.locator('.cosy-dict-headword', { hasText: /^to develop$/i }) })
      .first();
    await card.locator('.cosy-dict-expand-btn').click();

    const chip = card.locator('.cosy-dict-chip-link').filter({ hasText: 'development' }).first();
    await chip.waitFor({ timeout: 10000 });
    await chip.click();

    await page.waitForFunction(
      () => document.querySelector('.cosy-dict-search-input')?.value === 'development',
      null,
      { timeout: 10000 }
    );

    const target = page.locator('.cosy-dict-card[data-entry-id="en:development:noun"]').first();
    await target.waitFor({ timeout: 10000 });
    await target.locator('.cosy-dict-expanded-details').waitFor({ state: 'visible', timeout: 10000 });
    await target.locator('.cosy-dict-chip-derivative').first().waitFor({ timeout: 10000 });
    assert.ok(
      (await target.locator('.cosy-dict-chip-derivative').count()) > 0,
      'the linked target entry is expanded and shows its own family'
    );
  } finally {
    await browser.close();
    await close();
  }
});


test('English verbs display with to, and search accepts both forms', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-search-input', { timeout: 20000 });

    await page.fill('.cosy-dict-search-input', 'gainsay');
    await page.waitForSelector('.cosy-dict-autocomplete-word', { timeout: 10000 });
    const suggestions = await page.locator('.cosy-dict-autocomplete-word').allInnerTexts();
    assert.ok(suggestions.includes('to gainsay'), `autocomplete shows the infinitive, got: ${suggestions.join(' | ')}`);

    await page.keyboard.press('Enter');
    const gainsay = page.locator('.cosy-dict-card[data-entry-id="en:gainsay:verb"]').first();
    await gainsay.waitFor({ timeout: 10000 });
    assert.equal(await gainsay.locator('.cosy-dict-headword').innerText(), 'to gainsay');

    await page.fill('.cosy-dict-search-input', 'to gainsay');
    await page.keyboard.press('Enter');
    await page.waitForSelector('.cosy-dict-card[data-entry-id="en:gainsay:verb"]', { timeout: 10000 });

    await page.fill('.cosy-dict-search-input', 'to stand out');
    await page.keyboard.press('Enter');
    const standOut = page.locator('.cosy-dict-card[data-entry-id="en:stand-out:verb"]').first();
    await standOut.waitFor({ timeout: 10000 });
    assert.equal(await standOut.locator('.cosy-dict-headword').innerText(), 'to stand out');

    await page.fill('.cosy-dict-search-input', 'excel at');
    await page.keyboard.press('Enter');
    const excelAt = page.locator('.cosy-dict-card[data-entry-id="en:excel-at:phrasal_verb"]').first();
    await excelAt.waitFor({ timeout: 10000 });
    assert.equal(await excelAt.locator('.cosy-dict-headword').innerText(), 'to excel at');

    await page.fill('.cosy-dict-search-input', 'brush off');
    await page.keyboard.press('Enter');
    const brushOff = page.locator('.cosy-dict-card[data-entry-id="en:brush-off:phrasal_verb"]').first();
    await brushOff.waitFor({ timeout: 10000 });
    assert.equal(await brushOff.locator('.cosy-dict-headword').innerText(), 'to brush off');

    await page.fill('.cosy-dict-search-input', 'backpedal');
    await page.keyboard.press('Enter');
    const backpedal = page.locator('.cosy-dict-card[data-entry-id="en:backpedal:verb"]').first();
    await backpedal.waitFor({ timeout: 10000 });
    assert.equal(await backpedal.locator('.cosy-dict-headword').innerText(), 'to backpedal');

    await page.fill('.cosy-dict-search-input', 'can i');
    await page.keyboard.press('Enter');
    const canI = page.locator('.cosy-dict-card[data-entry-id="en:can-i:phrase"]').first();
    await canI.waitFor({ timeout: 10000 });
    assert.equal(await canI.locator('.cosy-dict-headword').innerText(), 'Can I');

    await page.fill('.cosy-dict-search-input', 'can');
    await page.keyboard.press('Enter');
    const can = page.locator('.cosy-dict-card[data-entry-id="en:can:verb"]').first();
    await can.waitFor({ timeout: 10000 });
    assert.equal(await can.locator('.cosy-dict-headword').innerText(), 'can');

    await page.fill('.cosy-dict-search-input', 'would like');
    await page.keyboard.press('Enter');
    const wouldLike = page.locator('.cosy-dict-card[data-entry-id="en:would-like:verb"]').first();
    await wouldLike.waitFor({ timeout: 10000 });
    assert.equal(await wouldLike.locator('.cosy-dict-headword').innerText(), 'would like');

    await page.fill('.cosy-dict-search-input', 'been');
    await page.keyboard.press('Enter');
    const been = page.locator('.cosy-dict-card[data-entry-id="en:been:verb"]').first();
    await been.waitFor({ timeout: 10000 });
    assert.equal(await been.locator('.cosy-dict-headword').innerText(), 'been');
  } finally {
    await browser.close();
    await close();
  }
});

test('the dictionary initializes once and fetches one search index', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const requests = [];
    page.on('request', (request) => {
      if (request.url().endsWith('/search-index.json')) requests.push(request.url());
    });

    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-wotd-word', { timeout: 20000 });
    assert.equal(requests.length, 1, 'the search index is fetched once');
    assert.equal(await page.locator('.cosy-dict-header').count(), 1, 'the page is rendered once');
  } finally {
    await browser.close();
    await close();
  }
});

test('level browsing and filtering include secondary CEFR levels', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-search-input', { timeout: 20000 });

    await page.fill('.cosy-dict-search-input', 'infer');
    await page.keyboard.press('Enter');
    const card = page.locator('.cosy-dict-card[data-entry-id="en:infer:verb"]').first();
    await card.waitFor({ timeout: 10000 });

    await page.selectOption('#cosy-filter-level-select', 'B2');
    await page.waitForTimeout(150);
    assert.equal(
      await page.locator('.cosy-dict-card[data-entry-id="en:infer:verb"]').count(),
      1,
      'an entry listed at B2 and C2 remains visible under the B2 filter'
    );
  } finally {
    await browser.close();
    await close();
  }
});

test('autocomplete exposes ARIA state and does not cover the back button', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-search-input', { timeout: 20000 });

    await page.fill('.cosy-dict-search-input', 'gainsay');
    await page.waitForSelector('.cosy-dict-autocomplete-word', { timeout: 10000 });
    await page.keyboard.press('ArrowDown');
    assert.equal(await page.locator('.cosy-dict-search-input').getAttribute('aria-expanded'), 'true');
    assert.equal(await page.locator('.cosy-dict-autocomplete-item.is-selected').getAttribute('aria-selected'), 'true');
    assert.ok(await page.locator('.cosy-dict-search-input').getAttribute('aria-activedescendant'));
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.cosy-dict-search-input').getAttribute('aria-expanded'), 'false');

    await page.fill('.cosy-dict-search-input', 'develop');
    await page.waitForTimeout(400);
    await page.locator('#cosy-back-to-home').click({ timeout: 3000 });
    await page.waitForSelector('.cosy-dict-wotd-word', { timeout: 10000 });

    await page.fill('.cosy-dict-search-input', 'develop');
    await page.keyboard.press('Enter');
    const card = page.locator('.cosy-dict-card[data-entry-id="en:develop:verb"]').first();
    await card.waitFor({ timeout: 10000 });
    const expand = card.locator('.cosy-dict-expand-btn');
    assert.equal(await expand.getAttribute('aria-expanded'), 'false');
    await expand.click();
    await page.waitForSelector('.cosy-dict-card[data-entry-id="en:develop:verb"] .cosy-dict-expanded-details', { timeout: 10000 });
    assert.equal(
      await page.locator('.cosy-dict-card[data-entry-id="en:develop:verb"] .cosy-dict-expand-btn').getAttribute('aria-expanded'),
      'true'
    );
    const star = page.locator('.cosy-dict-card[data-entry-id="en:develop:verb"] .cosy-dict-star-btn').first();
    assert.equal(await star.getAttribute('aria-pressed'), 'false');
    await star.click();
    assert.equal(
      await page.locator('.cosy-dict-card[data-entry-id="en:develop:verb"] .cosy-dict-star-btn').first().getAttribute('aria-pressed'),
      'true'
    );
  } finally {
    await browser.close();
    await close();
  }
});

test('search and entry deep links restore the view after reload', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    await page.goto(base + 'vocabulary/en/?q=develop', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-card[data-entry-id="en:develop:verb"]', { timeout: 20000 });
    assert.equal(await page.locator('.cosy-dict-search-input').inputValue(), 'develop');
    assert.match(page.url(), /[?&]q=develop/);

    await page.goto(base + 'vocabulary/en/?entry=en:develop:verb', { waitUntil: 'networkidle' });
    const card = page.locator('.cosy-dict-card[data-entry-id="en:develop:verb"]').first();
    await card.waitFor({ timeout: 20000 });
    await card.locator('.cosy-dict-expanded-details').waitFor({ state: 'visible', timeout: 10000 });
    assert.match(page.url(), /[?&]entry=en%3Adevelop%3Averb/);
  } finally {
    await browser.close();
    await close();
  }
});

test('theme, level and letter deep links restore their views', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();

    await page.goto(base + 'vocabulary/en/?theme=actions', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-card', { timeout: 20000 });
    assert.match(await page.locator('.cosy-dict-results-title').innerText(), /^Category: Actions/);
    assert.match(page.url(), /[?&]theme=actions/);

    await page.goto(base + 'vocabulary/en/?level=B1', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-card', { timeout: 20000 });
    assert.match(await page.locator('.cosy-dict-results-title').innerText(), /^CEFR Level: B1/);
    assert.match(page.url(), /[?&]level=B1/);

    await page.goto(base + 'vocabulary/en/?letter=A', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-card', { timeout: 20000 });
    assert.match(await page.locator('.cosy-dict-results-title').innerText(), /Words starting with "A"/);
    assert.match(page.url(), /[?&]letter=A/);
  } finally {
    await browser.close();
    await close();
  }
});

test('browser Back restores the previous dictionary view', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-tile-card', { timeout: 20000 });

    await page.locator('.cosy-dict-tile-card').first().click();
    await page.waitForSelector('.cosy-dict-subnav-chips [data-subnav]', { timeout: 10000 });
    const themeUrl = page.url();
    assert.match(themeUrl, /[?&]theme=/);

    await page.locator('.cosy-dict-subnav-chips [data-subnav]').nth(1).click();
    await page.waitForTimeout(150);
    assert.match(page.url(), /[?&]subtheme=/);

    await page.goBack();
    await page.waitForSelector('.cosy-dict-results-title', { timeout: 10000 });
    assert.doesNotMatch(page.url(), /[?&]subtheme=/);
    assert.match(await page.locator('.cosy-dict-results-title').innerText(), /^Category:/);

    await page.goBack();
    await page.waitForSelector('.cosy-dict-wotd-word', { timeout: 10000 });
    assert.doesNotMatch(page.url(), /[?&]theme=/);
  } finally {
    await browser.close();
    await close();
  }
});

test('mobile home collapses the long category list', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-show-all-btn', { timeout: 20000 });
    const collapsed = await page.locator('.cosy-dict-tile-card').count();
    assert.equal(collapsed, 12, 'the mobile home shows twelve categories at first');

    await page.locator('.cosy-dict-show-all-btn').click();
    await page.waitForTimeout(150);
    const expanded = await page.locator('.cosy-dict-tile-card').count();
    assert.ok(expanded > 12, 'the show-all control reveals the remaining categories');
    assert.match(await page.locator('.cosy-dict-show-all-btn').innerText(), /Show fewer/);
  } finally {
    await browser.close();
    await close();
  }
});

test('definition and related-word search is lazy and finds matches', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const definitionRequests = [];
    page.on('request', (request) => {
      if (request.url().includes('/shared/data/definition-index/')) definitionRequests.push(request.url());
    });
    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('#cosy-search-definitions', { timeout: 20000 });
    assert.equal(definitionRequests.length, 0, 'the definition index is not fetched on page load');

    await page.fill('.cosy-dict-search-input', 'land along the side of a river');
    await page.waitForTimeout(350);
    assert.equal(
      await page.locator('.cosy-dict-card[data-entry-id="en:bank-river:noun"]').count(),
      0,
      'a definition-only phrase does not match a headword search'
    );

    await page.check('#cosy-search-definitions');
    const card = page.locator('.cosy-dict-card[data-entry-id="en:bank-river:noun"]').first();
    await card.waitFor({ timeout: 20000 });
    assert.equal(definitionRequests.length, 1, 'the definition index is fetched once when enabled');
    assert.match(page.url(), /[?&]defs=1/);
    assert.match(await page.locator('.cosy-dict-results-title').innerText(), /definitions & related words included/);

    await page.fill('.cosy-dict-search-input', 'evolve');
    const relatedCard = page.locator('.cosy-dict-card[data-entry-id="en:develop:verb"]').first();
    await relatedCard.waitFor({ timeout: 10000 });

    await page.fill('.cosy-dict-search-input', 'regress');
    await page.locator('.cosy-dict-card[data-entry-id="en:develop:verb"]').first().waitFor({ timeout: 10000 });

    await page.uncheck('#cosy-search-definitions');
    await page.waitForTimeout(150);
    assert.equal(
      await page.locator('.cosy-dict-card[data-entry-id="en:develop:verb"]').count(),
      0,
      'turning related-word search off returns to headword-only matching'
    );
    assert.doesNotMatch(page.url(), /[?&]defs=1/);

    await page.goto(base + 'vocabulary/en/?q=land%20along%20the%20side%20of%20a%20river&defs=1', { waitUntil: 'networkidle' });
    await page.locator('.cosy-dict-card[data-entry-id="en:bank-river:noun"]').first().waitFor({ timeout: 20000 });
    assert.equal(await page.locator('#cosy-search-definitions').isChecked(), true);
  } finally {
    await browser.close();
    await close();
  }
});

test('a learner can choose a regional variety and see that variety first', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });

    await page.selectOption('.cosy-dict-variety-switcher select', 'US');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:en')), 'US');

    await page.fill('.cosy-dict-search-input', 'flat');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const usWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(usWords.map((w) => w.toLowerCase()).includes('apartment'), `US variety shows 'apartment', got: ${usWords.join(' | ')}`);

    await page.selectOption('.cosy-dict-variety-switcher select', 'UK');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:en')), 'UK');

    await page.fill('.cosy-dict-search-input', 'apartment');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const ukWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(ukWords.map((w) => w.toLowerCase()).includes('flat'), `UK variety shows 'flat', got: ${ukWords.join(' | ')}`);

    assert.deepEqual(errors, [], 'switching variety raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('Quebec French shows the Quebec form instead of the France form', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(base + 'vocabulary/fr/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });

    await page.selectOption('.cosy-dict-variety-switcher select', 'QC');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:fr')), 'QC');

    await page.fill('.cosy-dict-search-input', 'parking');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const quebecWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      quebecWords.map((w) => w.toLowerCase()).includes('stationnement'),
      `Quebec French shows 'stationnement', got: ${quebecWords.join(' | ')}`
    );

    await page.selectOption('.cosy-dict-variety-switcher select', 'FR');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:fr')), 'FR');

    await page.fill('.cosy-dict-search-input', 'stationnement');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const franceWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      franceWords.map((w) => w.toLowerCase()).includes('parking'),
      `French of France shows 'parking', got: ${franceWords.join(' | ')}`
    );

    assert.deepEqual(errors, [], 'switching French variety raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('Brazilian Portuguese shows the Brazilian form instead of the Portugal form', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(base + 'vocabulary/pt/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });

    await page.selectOption('.cosy-dict-variety-switcher select', 'BR');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:pt')), 'BR');

    await page.fill('.cosy-dict-search-input', 'autocarro');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const brazilWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      brazilWords.map((w) => w.toLowerCase()).includes('ônibus'),
      `Brazilian Portuguese shows 'ônibus', got: ${brazilWords.join(' | ')}`
    );

    await page.selectOption('.cosy-dict-variety-switcher select', 'PT');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:pt')), 'PT');

    await page.fill('.cosy-dict-search-input', 'ônibus');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const portugalWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      portugalWords.map((w) => w.toLowerCase()).includes('autocarro'),
      `Portuguese of Portugal shows 'autocarro', got: ${portugalWords.join(' | ')}`
    );

    assert.deepEqual(errors, [], 'switching Portuguese variety raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('Latin American Spanish shows the Latin American form instead of the Spain form', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(base + 'vocabulary/es/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });

    await page.selectOption('.cosy-dict-variety-switcher select', 'LATAM');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:es')), 'LATAM');

    await page.fill('.cosy-dict-search-input', 'coche');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const latamWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      latamWords.map((w) => w.toLowerCase()).includes('carro'),
      `Latin American Spanish shows 'carro', got: ${latamWords.join(' | ')}`
    );

    await page.selectOption('.cosy-dict-variety-switcher select', 'ES');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:es')), 'ES');

    await page.fill('.cosy-dict-search-input', 'carro');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const spainWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      spainWords.map((w) => w.toLowerCase()).includes('coche'),
      `Spanish of Spain shows 'coche', got: ${spainWords.join(' | ')}`
    );

    assert.deepEqual(errors, [], 'switching Spanish variety raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('Austrian German shows the Austrian form instead of the Germany form', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(base + 'vocabulary/de/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });

    await page.selectOption('.cosy-dict-variety-switcher select', 'AT');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:de')), 'AT');

    await page.fill('.cosy-dict-search-input', 'Kartoffel');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const austrianWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      austrianWords.map((w) => w.toLowerCase()).includes('erdapfel'),
      `Austrian German shows 'Erdapfel', got: ${austrianWords.join(' | ')}`
    );

    await page.selectOption('.cosy-dict-variety-switcher select', 'DE');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:de')), 'DE');

    await page.fill('.cosy-dict-search-input', 'Erdapfel');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const germanWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      germanWords.map((w) => w.toLowerCase()).includes('kartoffel'),
      `German of Germany shows 'Kartoffel', got: ${germanWords.join(' | ')}`
    );

    assert.deepEqual(errors, [], 'switching German variety raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('American English shows the American spelling instead of the British spelling', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });

    await page.selectOption('.cosy-dict-variety-switcher select', 'US');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:en')), 'US');

    await page.fill('.cosy-dict-search-input', 'behaviour');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const usWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      usWords.map((w) => w.toLowerCase()).includes('behavior'),
      `American English shows 'behavior', got: ${usWords.join(' | ')}`
    );

    await page.selectOption('.cosy-dict-variety-switcher select', 'UK');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:en')), 'UK');

    await page.fill('.cosy-dict-search-input', 'behavior');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const ukWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      ukWords.map((w) => w.toLowerCase()).includes('behaviour'),
      `British English shows 'behaviour', got: ${ukWords.join(' | ')}`
    );

    assert.deepEqual(errors, [], 'switching English variety raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('Swiss Italian shows the Swiss form instead of the Italy form', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(base + 'vocabulary/it/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });

    await page.selectOption('.cosy-dict-variety-switcher select', 'CH');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:it')), 'CH');

    await page.fill('.cosy-dict-search-input', 'parcheggio');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const chWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      chWords.map((w) => w.toLowerCase()).includes('posteggio'),
      `Swiss Italian shows 'posteggio', got: ${chWords.join(' | ')}`
    );

    await page.selectOption('.cosy-dict-variety-switcher select', 'IT');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:it')), 'IT');

    await page.fill('.cosy-dict-search-input', 'posteggio');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const itWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      itWords.map((w) => w.toLowerCase()).includes('parcheggio'),
      `Italian of Italy shows 'parcheggio', got: ${itWords.join(' | ')}`
    );

    assert.deepEqual(errors, [], 'switching Italian variety raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('Western Armenian shows the Western month name instead of the Eastern one', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(base + 'vocabulary/hy/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });

    await page.selectOption('.cosy-dict-variety-switcher select', 'WA');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:hy')), 'WA');

    await page.fill('.cosy-dict-search-input', 'հունվար');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const waWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      waWords.map((w) => w.toLowerCase()).includes('յունուար'),
      `Western Armenian shows 'յունուար', got: ${waWords.join(' | ')}`
    );

    await page.selectOption('.cosy-dict-variety-switcher select', 'EA');
    assert.equal(await page.evaluate(() => localStorage.getItem('cosydictionary:variety:hy')), 'EA');

    await page.fill('.cosy-dict-search-input', 'յունուար');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const eaWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      eaWords.map((w) => w.toLowerCase()).includes('հունվար'),
      `Eastern Armenian shows 'հունվար', got: ${eaWords.join(' | ')}`
    );

    assert.deepEqual(errors, [], 'switching Armenian variety raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('Brazilian Portuguese shows notebook instead of the Portugal form', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(base + 'vocabulary/pt/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });

    await page.selectOption('.cosy-dict-variety-switcher select', 'BR');
    await page.fill('.cosy-dict-search-input', 'portátil');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const brazilWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      brazilWords.map((w) => w.toLowerCase()).includes('notebook'),
      `Brazilian Portuguese shows 'notebook', got: ${brazilWords.join(' | ')}`
    );

    await page.selectOption('.cosy-dict-variety-switcher select', 'PT');
    await page.fill('.cosy-dict-search-input', 'notebook');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const portugalWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      portugalWords.map((w) => w.toLowerCase()).includes('portátil'),
      `Portuguese of Portugal shows 'portátil', got: ${portugalWords.join(' | ')}`
    );

    assert.deepEqual(errors, [], 'switching Portuguese variety raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('Latin American Spanish shows manejar instead of the Spain form', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(base + 'vocabulary/es/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });

    await page.selectOption('.cosy-dict-variety-switcher select', 'LATAM');
    await page.fill('.cosy-dict-search-input', 'conducir');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const latamWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      latamWords.map((w) => w.toLowerCase()).includes('manejar'),
      `Latin American Spanish shows 'manejar', got: ${latamWords.join(' | ')}`
    );

    await page.selectOption('.cosy-dict-variety-switcher select', 'ES');
    await page.fill('.cosy-dict-search-input', 'manejar');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const spainWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      spainWords.map((w) => w.toLowerCase()).includes('conducir'),
      `Spanish of Spain shows 'conducir', got: ${spainWords.join(' | ')}`
    );

    assert.deepEqual(errors, [], 'switching Spanish variety raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('Quebec French shows soulier instead of the France form', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(base + 'vocabulary/fr/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });

    await page.selectOption('.cosy-dict-variety-switcher select', 'QC');
    await page.fill('.cosy-dict-search-input', 'chaussure');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const quebecWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      quebecWords.map((w) => w.toLowerCase()).includes('soulier'),
      `Quebec French shows 'soulier', got: ${quebecWords.join(' | ')}`
    );

    await page.selectOption('.cosy-dict-variety-switcher select', 'FR');
    await page.fill('.cosy-dict-search-input', 'soulier');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const franceWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      franceWords.map((w) => w.toLowerCase()).includes('chaussure'),
      `French of France shows 'chaussure', got: ${franceWords.join(' | ')}`
    );

    assert.deepEqual(errors, [], 'switching French variety raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('American English shows gasoline instead of the British form', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });

    await page.selectOption('.cosy-dict-variety-switcher select', 'US');
    await page.fill('.cosy-dict-search-input', 'petrol');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const usWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      usWords.map((w) => w.toLowerCase()).includes('gasoline'),
      `American English shows 'gasoline', got: ${usWords.join(' | ')}`
    );

    await page.selectOption('.cosy-dict-variety-switcher select', 'UK');
    await page.fill('.cosy-dict-search-input', 'gasoline');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const ukWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      ukWords.map((w) => w.toLowerCase()).includes('petrol'),
      `British English shows 'petrol', got: ${ukWords.join(' | ')}`
    );

    assert.deepEqual(errors, [], 'switching English variety raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('Brazilian Portuguese shows celular instead of the Portugal form', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(base + 'vocabulary/pt/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });

    await page.selectOption('.cosy-dict-variety-switcher select', 'BR');
    await page.fill('.cosy-dict-search-input', 'telemóvel');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const brWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      brWords.map((w) => w.toLowerCase()).includes('celular'),
      `Brazilian Portuguese shows 'celular', got: ${brWords.join(' | ')}`
    );

    await page.selectOption('.cosy-dict-variety-switcher select', 'PT');
    await page.fill('.cosy-dict-search-input', 'celular');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const ptWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      ptWords.map((w) => w.toLowerCase()).includes('telemóvel'),
      `Portuguese of Portugal shows 'telemóvel', got: ${ptWords.join(' | ')}`
    );

    assert.deepEqual(errors, [], 'switching Portuguese variety raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('Austrian German shows Sackerl instead of the Germany form', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(base + 'vocabulary/de/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });

    await page.selectOption('.cosy-dict-variety-switcher select', 'AT');
    await page.fill('.cosy-dict-search-input', 'Tüte');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const atWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      atWords.map((w) => w.toLowerCase()).includes('sackerl'),
      `Austrian German shows 'Sackerl', got: ${atWords.join(' | ')}`
    );

    await page.selectOption('.cosy-dict-variety-switcher select', 'DE');
    await page.fill('.cosy-dict-search-input', 'Sackerl');
    await page.waitForTimeout(500);
    await page.locator('.cosy-dict-card').first().waitFor({ timeout: 10000 });
    const deWords = await page.locator('.cosy-dict-headword').allInnerTexts();
    assert.ok(
      deWords.map((w) => w.toLowerCase()).includes('tüte'),
      `German of Germany shows 'Tüte', got: ${deWords.join(' | ')}`
    );

    assert.deepEqual(errors, [], 'switching German variety raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('dictionary cards render OpenMoji SVG images', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });
    await page.fill('.cosy-dict-search-input', 'apple');
    await page.waitForTimeout(600);

    await page.waitForFunction(() => {
      const img = document.querySelector('.cosy-dict-card .cosy-emoji');
      return img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0;
    }, { timeout: 10000 });

    const image = page.locator('.cosy-dict-card .cosy-emoji').first();
    const src = await image.getAttribute('src');
    assert.match(src, /shared\/emoji\/openmoji\/color\/svg\/1F34E\.svg$/);
    assert.deepEqual(errors, [], 'rendering OpenMoji raises no page errors');
  } finally {
    await browser.close();
    await close();
  }
});

test('regional usage notes are visible without a sibling entry', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    await page.goto(base + 'vocabulary/fr/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-variety-switcher select', { timeout: 20000 });
    await page.fill('.cosy-dict-search-input', 'canapé');
    await page.waitForTimeout(600);

    const card = page.locator('.cosy-dict-card[data-entry-id="fr:canape:noun"]');
    await card.locator('.cosy-dict-expand-btn').click();
    await card.locator('.cosy-dict-expanded-details').waitFor({ state: 'visible', timeout: 10000 });
    const notes = card.locator('.cosy-dict-regional-notes');
    await notes.waitFor({ timeout: 10000 });
    const text = await notes.innerText();
    assert.match(text, /Quebec/);
    assert.match(text, /divan/);
  } finally {
    await browser.close();
    await close();
  }
});


test('selecting an autocomplete suggestion loads the full entry', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-search-input', { timeout: 20000 });

    await page.fill('.cosy-dict-search-input', 'easy');
    await page.locator('.cosy-dict-autocomplete-item').first().click();
    const definitions = page.locator('.cosy-dict-card.is-expanded .cosy-dict-definitions li');
    await definitions.first().waitFor({ timeout: 10000 });
    assert.ok(await definitions.count() > 0, 'the selected suggestion renders its definitions');
    assert.doesNotMatch(
      await page.locator('.cosy-dict-card.is-expanded .cosy-dict-expanded-details').innerText(),
      /Fetching full definition|loading/i
    );
  } finally {
    await browser.close();
    await close();
  }
});

test('dictionary pages keep sibling-site tools out of the footer and entry details', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await (await browser.newContext()).newPage();
    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-footer .cosy-dict-tool-link', { timeout: 20000 });

    const footerLinks = page.locator('.cosy-dict-footer .cosy-dict-tool-link');
    assert.equal(await footerLinks.count(), 1, 'the footer only offers Word Lab');
    assert.match(await footerLinks.first().innerText(), /Word Lab/);
    assert.equal(await footerLinks.first().getAttribute('href'), '../../products/word-lab/?lang=en');
    assert.equal(await page.locator('.cosy-dict-footer a[href*="cosylanguages.github.io/COSY"]').count(), 0);

    await page.fill('.cosy-dict-search-input', 'develop');
    await page.keyboard.press('Enter');
    const card = page.locator('.cosy-dict-card[data-entry-id="en:develop:verb"]');
    await card.locator('.cosy-dict-expand-btn').click();
    await page.waitForTimeout(300);
    assert.equal(await card.locator('.cosy-dict-tools').count(), 0, 'entry details carry no COSYtools section');
  } finally {
    await browser.close();
    await close();
  }
});
