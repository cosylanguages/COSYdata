import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { viewDefinitions } from '../shared/cefr-views.js';

const require = createRequire(import.meta.url);
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { readEntries } = require('../scripts/lib/vocabulary-scan.cjs');

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'practice', 'manifest.json'), 'utf8'));

const INITIAL_VOWEL_OR_H = /^[aeiouyéèêàâîïôûùœæh]/i;

function nounNumber(entry) {
  const word = String(entry.word || '').trim();
  const countability = String(entry.countability || '').trim();
  const plural = String(entry.plural_form || '').trim();
  if (!word) return '';
  if (countability === 'pluralia_tantum') return 'plural';
  if (countability === 'invariable') return 'invariable';
  if (countability === 'uncountable') return 'singular';
  if (countability === 'countable') {
    if (!plural) return '';
    return plural.toLowerCase() === word.toLowerCase() ? 'invariable' : 'both';
  }
  return '';
}

test('the practice contract validates', () => {
  execFileSync(process.execPath, ['scripts/validate-practice.cjs'], { cwd: root, stdio: 'pipe' });
});

test('the generated feeds are fresh', () => {
  execFileSync(process.execPath, ['scripts/build-practice-items.cjs', '--check'], { cwd: root, stdio: 'pipe' });
});

test('every item is the entry it claims to be', () => {
  for (const facet of manifest.facets) {
    for (const [lang, info] of Object.entries(facet.languages)) {
      const entries = new Map(readEntries(path.join(root, 'vocabulary', lang)).entries.map(({ entry }) => [entry.id, entry]));
      const index = JSON.parse(fs.readFileSync(path.join(root, info.index), 'utf8'));
      assert.equal(index.total, info.total, `${lang}/${facet.id}: index total`);

      let count = 0;
      for (const [level, levelInfo] of Object.entries(index.levels)) {
        const feed = JSON.parse(fs.readFileSync(path.join(root, path.dirname(info.index), levelInfo.file), 'utf8'));
        assert.equal(feed.count, levelInfo.count, `${lang}/${facet.id}/${level}: count`);
        assert.equal(feed.items.length, levelInfo.count, `${lang}/${facet.id}/${level}: item length`);
        count += feed.items.length;

        for (const item of feed.items) {
          const entry = entries.get(item.source.entry);
          assert.ok(entry, `${item.id}: source entry exists`);
          if (item.options) {
            assert.ok(item.options.some((option) => option.value === item.answer), `${item.id}: answer is an option`);
          }
          assert.ok(item.explain.includes(entry.word), `${item.id}: explanation names the word`);

          if (item.facet === 'word.gender') {
            assert.equal(item.id, `${entry.id}#gender`, `${item.id}: id is the entry id plus the facet`);
            assert.equal(item.answer, entry.gender, `${item.id}: answer is the entry gender`);
            assert.equal(item.stimulus.text, entry.word, `${item.id}: stimulus is the headword`);
          } else if (item.facet === 'word.agreement') {
            assert.ok(
              item.id === `${entry.id}#agreement:fs` || item.id === `${entry.id}#agreement:ms`,
              `${item.id}: id is the entry id plus the agreement suffix`
            );
            const suffix = item.id.endsWith(':fs') ? 'fs' : 'ms';
            assert.equal(item.answer, suffix === 'fs' ? entry.feminine : entry.word, `${item.id}: answer is the agreeing form`);
            assert.ok(item.stimulus.text.endsWith(' ___'), `${item.id}: stimulus leaves a gap for the adjective`);
            assert.ok(item.explain.includes('singular'), `${item.id}: explanation names the number`);
          } else if (item.facet === 'word.vocab.recognize') {
            const definition = String(viewDefinitions(entry, entry.level)[0] || '').trim();
            assert.equal(item.id, `${entry.id}#vocab:recognize`, `${item.id}: id is the entry id plus the facet`);
            assert.equal(item.answer, definition, `${item.id}: answer is the entry definition`);
            assert.equal(item.stimulus.text, entry.word, `${item.id}: stimulus is the headword`);
            assert.equal(item.options.length, 3, `${item.id}: three options`);
            assert.equal(new Set(item.options.map((option) => option.value)).size, 3, `${item.id}: options are distinct`);
            assert.ok(!item.stimulus.definition, `${item.id}: stimulus does not give away the definition`);
          } else if (item.facet === 'word.vocab.recall') {
            const definition = String(viewDefinitions(entry, entry.level)[0] || '').trim();
            assert.equal(item.id, `${entry.id}#vocab:recall`, `${item.id}: id is the entry id plus the facet`);
            assert.equal(item.format, 'type', `${item.id}: recall is typed`);
            assert.equal(item.answer, entry.word, `${item.id}: answer is the headword`);
            assert.equal(item.stimulus.text, definition, `${item.id}: stimulus is the definition`);
            assert.ok(!item.stimulus.definition, `${item.id}: recall does not duplicate the definition`);
            assert.ok(!item.stimulus.emoji, `${item.id}: recall prompt is definition-only`);
            assert.ok(!item.options, `${item.id}: recall has no options`);
          } else if (item.facet === 'word.number') {
            assert.equal(item.id, `${entry.id}#number`, `${item.id}: id is the entry id plus the facet`);
            assert.equal(item.answer, nounNumber(entry), `${item.id}: answer is the entry number`);
            assert.equal(item.stimulus.text, entry.word, `${item.id}: stimulus is the headword`);
            assert.equal(item.options.length, 4, `${item.id}: four number options`);
            assert.equal(new Set(item.options.map((option) => option.value)).size, 4, `${item.id}: options are distinct`);
          } else if (item.facet === 'word.plural') {
            assert.equal(item.id, `${entry.id}#plural`, `${item.id}: id is the entry id plus the facet`);
            assert.equal(item.answer, entry.plural_form, `${item.id}: answer is the entry plural`);
            assert.equal(item.stimulus.text, entry.word, `${item.id}: stimulus is the headword`);
            assert.equal(item.options.length, 4, `${item.id}: four plural options`);
            assert.equal(new Set(item.options.map((option) => option.value)).size, 4, `${item.id}: options are distinct`);
          } else if (item.facet.startsWith('word.article.')) {
            const kind = item.facet.split('.').pop();
            assert.equal(item.id, `${entry.id}#article:${kind}`, `${item.id}: id is the entry id plus the article kind`);
            assert.ok(item.stimulus.text.startsWith('___ '), `${item.id}: stimulus leaves a gap for the article`);
            assert.equal(item.options.length, 2, `${item.id}: two article options`);
            const expected = kind === 'definite'
              ? (entry.gender === 'masculine' ? 'le' : 'la')
              : kind === 'indefinite'
                ? (entry.gender === 'masculine' ? 'un' : 'une')
                : (entry.gender === 'masculine' ? 'du' : 'de la');
            assert.equal(item.answer, expected, `${item.id}: answer matches the gender`);
          } else {
            assert.fail(`${item.id}: unexpected facet ${item.facet}`);
          }
        }
      }
      assert.equal(count, index.total, `${lang}/${facet.id}: levels sum to the total`);
    }
  }
});

test('entries without a grammatical gender produce no gender item', () => {
  const feed = JSON.parse(fs.readFileSync(path.join(root, 'practice', 'items', 'fr', 'gender', 'c2.json'), 'utf8'));
  const ids = new Set(feed.items.map((item) => item.id));
  assert.ok(!ids.has('fr:nulla-poena-sine-lege:noun#gender'));
  assert.ok(!ids.has('fr:non-bis-in-idem:noun#gender'));
});

test('agreement items pair an adjective with a noun of the same level', () => {
  const all = readEntries(path.join(root, 'vocabulary', 'fr')).entries;
  const entries = new Map(all.map(({ entry }) => [entry.id, entry]));
  const nouns = new Map(
    all.filter(({ entry }) => entry.form === 'noun').map(({ entry }) => [`${entry.level}|${entry.word}`, entry])
  );
  const feed = JSON.parse(fs.readFileSync(path.join(root, 'practice', 'items', 'fr', 'agreement', 'a1.json'), 'utf8'));
  assert.ok(feed.items.length > 0, 'A1 agreement feed is not empty');

  for (const item of feed.items) {
    const entry = entries.get(item.source.entry);
    assert.equal(entry.form ?? entry.pos, 'adjective', `${item.id}: source is an adjective`);
    assert.ok(entry.feminine && entry.masculine_plural && entry.feminine_plural, `${item.id}: source has all four forms`);
    assert.ok(item.stimulus.text.includes(' ___'), `${item.id}: stimulus has a gap`);

    const body = item.stimulus.text.slice(0, -4);
    const noun = body.startsWith("l'") || body.startsWith('l’') ? body.slice(2) : body.slice(body.indexOf(' ') + 1);
    const context = nouns.get(`${item.level}|${noun}`);
    assert.ok(context, `${item.id}: context noun ${noun} exists at ${item.level}`);
    const suffix = item.id.endsWith(':fs') ? 'fs' : 'ms';
    assert.equal(context.gender, suffix === 'fs' ? 'feminine' : 'masculine', `${item.id}: context noun has the expected gender`);
    if (/^[aeiouyéèêàâîïôûùœæ]/i.test(noun)) {
      assert.ok(body.startsWith("l'"), `${item.id}: vowel-initial noun takes l'`);
    } else {
      assert.ok(body.startsWith(context.gender === 'feminine' ? 'la ' : 'le '), `${item.id}: consonant-initial noun takes le/la`);
    }
    assert.ok(item.explain.includes('singular'), `${item.id}: explanation names the number`);
  }

  const ids = new Set(feed.items.map((item) => item.id));
  assert.ok(!ids.has('fr:multiforme:adjective#agreement:fs'), 'an adjective without a feminine form produces no item');
});

test('vocabulary items use same-level definitions and three distinct options', () => {
  const all = readEntries(path.join(root, 'vocabulary', 'fr')).entries;
  const entries = new Map(all.map(({ entry }) => [entry.id, entry]));
  const definitionsByLevel = new Map();
  for (const { entry } of all) {
    const definition = String(viewDefinitions(entry, entry.level)[0] || '').trim();
    if (definition.length < 12) continue;
    if (!definitionsByLevel.has(entry.level)) definitionsByLevel.set(entry.level, new Set());
    definitionsByLevel.get(entry.level).add(definition);
  }

  const feed = JSON.parse(fs.readFileSync(path.join(root, 'practice', 'items', 'fr', 'vocab.recognize', 'a1.json'), 'utf8'));
  assert.ok(feed.items.length > 0, 'A1 vocabulary feed is not empty');

  for (const item of feed.items) {
    assert.ok(['A1', 'A2'].includes(item.level), `${item.id}: pilot level`);
    assert.equal(item.options.length, 3, `${item.id}: three options`);
    assert.equal(new Set(item.options.map((option) => option.value)).size, 3, `${item.id}: distinct options`);
    assert.ok(item.options.some((option) => option.value === item.answer), `${item.id}: answer is an option`);
    for (const option of item.options) {
      assert.ok(definitionsByLevel.get(item.level).has(option.value), `${item.id}: option comes from ${item.level}`);
    }
    const entry = entries.get(item.source.entry);
    assert.ok(String(viewDefinitions(entry, entry.level)[0] || '').trim().length >= 12, `${item.id}: source definition is long enough`);
  }

  const shortEntry = all.find(({ entry }) => {
    const definition = String(viewDefinitions(entry, entry.level)[0] || '').trim();
    return ['A1', 'A2'].includes(entry.level) && definition.length > 0 && definition.length < 12;
  });
  if (shortEntry) {
    const ids = new Set(feed.items.map((item) => item.id));
    assert.ok(!ids.has(`${shortEntry.entry.id}#vocab:recognize`), 'short definitions produce no item');
  }
});

test('number, plural and article items only cover nouns that can answer', () => {
  const all = readEntries(path.join(root, 'vocabulary', 'fr')).entries;
  const feeds = new Map();
  for (const facet of ['number', 'plural', 'article.definite', 'article.indefinite', 'article.partitive']) {
    const items = new Map();
    for (const level of ['a1', 'a2', 'b1', 'b2', 'c1', 'c2']) {
      const file = path.join(root, 'practice', 'items', 'fr', facet, `${level}.json`);
      if (!fs.existsSync(file)) continue;
      const feed = JSON.parse(fs.readFileSync(file, 'utf8'));
      for (const item of feed.items) items.set(item.id, item);
    }
    feeds.set(facet, items);
  }

  for (const { entry } of all) {
    if (entry.form !== 'noun' || !entry.word) continue;
    if (/^\p{Lu}/u.test(entry.word)) continue;

    const number = nounNumber(entry);
    if (number) {
      const item = feeds.get('number').get(`${entry.id}#number`);
      assert.ok(item, `${entry.id}: number item exists`);
      assert.equal(item.answer, number, `${entry.id}: number answer`);
    }

    if (number === 'both') {
      assert.ok(feeds.get('plural').has(`${entry.id}#plural`), `${entry.id}: plural item exists`);
    } else {
      assert.ok(!feeds.get('plural').has(`${entry.id}#plural`), `${entry.id}: no plural item for ${number || 'unknown number'}`);
    }

    const gender = String(entry.gender || '');
    if (gender !== 'masculine' && gender !== 'feminine') {
      for (const facet of ['article.definite', 'article.indefinite', 'article.partitive']) {
        const kind = facet.split('.').pop();
        assert.ok(!feeds.get(facet).has(`${entry.id}#article:${kind}`), `${entry.id}: no ${facet} item for ${gender}`);
      }
      continue;
    }

    const pluralia = entry.countability === 'pluralia_tantum';
    const vowelOrH = INITIAL_VOWEL_OR_H.test(entry.word);
    const definiteId = `${entry.id}#article:definite`;
    if (pluralia || vowelOrH) {
      assert.ok(!feeds.get('article.definite').has(definiteId), `${entry.id}: no definite item`);
    } else {
      assert.ok(feeds.get('article.definite').has(definiteId), `${entry.id}: definite item exists`);
    }

    const indefiniteId = `${entry.id}#article:indefinite`;
    if (entry.countability === 'countable' || entry.countability === 'invariable') {
      assert.ok(feeds.get('article.indefinite').has(indefiniteId), `${entry.id}: indefinite item exists`);
    } else {
      assert.ok(!feeds.get('article.indefinite').has(indefiniteId), `${entry.id}: no indefinite item`);
    }

    const expectedPartitive = gender === 'masculine' ? 'du' : 'de la';
    const explicit = String(entry.partitive || '').trim();
    const partitiveId = `${entry.id}#article:partitive`;
    const canPartitive = !pluralia && !vowelOrH
      && (entry.countability === 'uncountable' || explicit === expectedPartitive)
      && (!explicit || explicit === expectedPartitive);
    if (canPartitive) {
      assert.ok(feeds.get('article.partitive').has(partitiveId), `${entry.id}: partitive item exists`);
    } else {
      assert.ok(!feeds.get('article.partitive').has(partitiveId), `${entry.id}: no partitive item`);
    }
  }
});

test('the vendored practice kit exposes the scheduler and store', () => {
  const context = { self: {} };
  context.window = context.self;
  vm.createContext(context);
  for (const file of ['scheduler.js', 'store.js']) {
    vm.runInContext(fs.readFileSync(path.join(root, 'shared', 'vendor', 'practice-kit', file), 'utf8'), context);
  }
  assert.equal(typeof context.self.COSYStudy.scheduler.review, 'function');
  assert.equal(typeof context.self.COSYStudy.scheduler.selectDue, 'function');
  assert.equal(typeof context.self.COSYStudy.store.createStudyStore, 'function');
  assert.equal(context.self.COSYStudy.store.KEY, 'cosy_study_v1');
});

test('the Word Lab page loads the kit before its own script', () => {
  const html = fs.readFileSync(path.join(root, 'products', 'word-lab', 'index.html'), 'utf8');
  const scheduler = html.indexOf('practice-kit/scheduler.js');
  const store = html.indexOf('practice-kit/store.js');
  const page = html.indexOf('word-lab.js');
  assert.ok(scheduler > -1 && store > scheduler && page > store, 'scheduler, then store, then word-lab.js');
});
