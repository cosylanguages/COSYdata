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
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startStaticServer } from './helpers/static-server.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('the dictionary page renders and its browse modes work', async () => {
  const { base, close } = await startStaticServer(ROOT);
  const browser = await chromium.launch({ headless: true });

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

    await tiles.first().click();
    await page.waitForSelector('.cosy-dict-subnav-chips [data-subnav]', { timeout: 10000 });
    const subChips = await page.locator('.cosy-dict-subnav-chips [data-subnav]').count();
    assert.ok(subChips > 1, 'opening a theme lists its sub-themes');

    await page.goto(base + 'vocabulary/en/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cosy-dict-level-card', { timeout: 20000 });
    await page.locator('.cosy-dict-level-card').first().click();
    await page.waitForSelector('.cosy-dict-subnav-chips [data-subnav-theme]', { timeout: 10000 });
    const themeChips = await page.locator('.cosy-dict-subnav-chips [data-subnav-theme]').count();
    assert.ok(themeChips > 1, 'opening a level lists its themes');

    assert.deepEqual(errors, [], 'browsing raises no page errors');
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
    const standOut = page.locator('.cosy-dict-card[data-entry-id="en:to-stand-out:verb"]').first();
    await standOut.waitFor({ timeout: 10000 });
    assert.equal(await standOut.locator('.cosy-dict-headword').innerText(), 'to stand out');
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
