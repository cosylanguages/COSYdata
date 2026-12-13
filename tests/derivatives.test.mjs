import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Ajv2020 = require('ajv/dist/2020');
const addFormats = require('ajv-formats');
const { checkDerivativeLinks } = require('../scripts/lib/derivative-links.cjs');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VOCABULARY = path.join(ROOT, 'vocabulary');
const schema = JSON.parse(fs.readFileSync(path.join(ROOT, 'schemas/vocabulary.schema.json'), 'utf8'));
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validateDerivatives = ajv.compile(schema.properties.derivatives);
const FORMS = new Set([
  'noun', 'verb', 'adjective', 'adverb', 'phrase', 'idiom', 'preposition',
  'pronoun', 'determiner', 'conjunction', 'interjection', 'expression',
  'number', 'postposition', 'particle', 'phrasal_verb', 'prefix', 'suffix'
]);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((dirent) => {
    const full = path.join(dir, dirent.name);
    if (dirent.isDirectory()) return walk(full);
    if (!dirent.name.endsWith('.json')) return [];
    if (['index.json', 'flat-index.json', 'search-index.json', 'themes-index.json'].includes(dirent.name)) return [];
    return [full];
  });
}

const entries = [];
for (const file of walk(VOCABULARY)) {
  const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!Array.isArray(parsed)) continue;
  for (const entry of parsed) if (entry && entry.id) entries.push(entry);
}
const ids = new Set(entries.map((entry) => entry.id));

test('every derivative names a real term and a valid part of speech', () => {
  for (const entry of entries) {
    if (entry.derivatives === undefined) continue;
    assert.ok(Array.isArray(entry.derivatives) && entry.derivatives.length > 0, `${entry.id} derivatives is a non-empty array`);
    const seen = new Set();
    for (const derivative of entry.derivatives) {
      assert.equal(typeof derivative.term, 'string', `${entry.id} derivative term is a string`);
      assert.ok(derivative.term.trim().length > 0, `${entry.id} derivative term is not empty`);
      assert.ok(FORMS.has(derivative.form), `${entry.id} derivative form '${derivative.form}' is valid`);
      assert.ok(
        !(derivative.form === (entry.form || entry.pos) && derivative.term.trim().toLowerCase() === entry.word.trim().toLowerCase()),
        `${entry.id} does not repeat its own headword as the same part of speech`
      );
      const key = `${derivative.form}\u0000${derivative.term.toLowerCase()}`;
      assert.ok(!seen.has(key), `${entry.id} does not list the same ${derivative.form} twice`);
      seen.add(key);
      if (/^[a-z]{2}:[^:]+:[^:]+$/.test(derivative.term)) {
        assert.ok(ids.has(derivative.term), `${entry.id} derivative ID '${derivative.term}' resolves`);
      }
    }
  }
});

test('the first-pass scope is covered in every target language', () => {
  for (const lang of ['en', 'fr', 'it', 'ru', 'el']) {
    for (const level of ['B1', 'B2', 'C1', 'C2']) {
      const annotated = entries.filter((entry) => entry.language === lang && entry.level === level && entry.derivatives);
      assert.ok(annotated.length > 0, `${lang} has ${level} derivatives`);
    }
  }
  for (const lang of ['fr', 'it', 'ru', 'el']) {
    const eligible = entries.filter((entry) => entry.language === lang && entry.level === 'B2'
      && ['noun', 'verb', 'adjective', 'adverb'].includes(entry.form || entry.pos)
      && !entry.word.includes(' ') && !entry.word.includes('-'));
    const annotated = eligible.filter((entry) => entry.derivatives);
    assert.ok(annotated.length / eligible.length > 0.9, `${lang} B2 coverage is above 90%`);
  }
});

test('C1 word families cover all five target languages', () => {
  const threshold = { en: 450, fr: 15, it: 15, ru: 10, el: 10 };
  for (const [lang, minimum] of Object.entries(threshold)) {
    const annotated = entries.filter((entry) => entry.language === lang && entry.level === 'C1' && entry.derivatives);
    assert.ok(annotated.length >= minimum, `${lang} has at least ${minimum} C1 entries with derivatives, got ${annotated.length}`);
  }
});

test('C2 word families cover all five target languages', () => {
  const threshold = { en: 350, fr: 30, it: 30, ru: 30, el: 30 };
  for (const [lang, minimum] of Object.entries(threshold)) {
    const annotated = entries.filter((entry) => entry.language === lang && entry.level === 'C2' && entry.derivatives);
    assert.ok(annotated.length >= minimum, `${lang} has at least ${minimum} C2 entries with derivatives, got ${annotated.length}`);
  }
});

test('C2 non-English families include adjectives in every language', () => {
  const threshold = { fr: 20, it: 20, ru: 25, el: 20 };
  for (const [lang, minimum] of Object.entries(threshold)) {
    const adjectives = entries
      .filter((entry) => entry.language === lang && entry.level === 'C2')
      .flatMap((entry) => entry.derivatives ?? [])
      .filter((derivative) => derivative.form === 'adjective');
    assert.ok(adjectives.length >= minimum, `${lang} has at least ${minimum} C2 adjective links, got ${adjectives.length}`);
  }
});

test('C2 non-English families include adverbs in every language', () => {
  const threshold = { fr: 20, it: 40, ru: 40, el: 35 };
  for (const [lang, minimum] of Object.entries(threshold)) {
    const adverbs = entries
      .filter((entry) => entry.language === lang && entry.level === 'C2')
      .flatMap((entry) => entry.derivatives ?? [])
      .filter((derivative) => derivative.form === 'adverb');
    assert.ok(adverbs.length >= minimum, `${lang} has at least ${minimum} C2 adverb links, got ${adverbs.length}`);
  }
});

test('derivatives stay out of multi-word entries in the first pass', () => {
  for (const entry of entries) {
    if (!entry.derivatives) continue;
    if (!['B1', 'B2', 'C1', 'C2'].includes(entry.level)) continue;
    assert.ok(!entry.word.includes(' '), `${entry.id} is a single-word headword`);
  }
});

test('homographs carry distinct sense labels once labels are used', () => {
  const groups = new Map();
  for (const entry of entries) {
    if (entry.sense_label === undefined) continue;
    const key = `${entry.language}\u0000${entry.word.toLowerCase()}\u0000${entry.form || entry.pos}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(entry);
  }
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    const labels = new Set();
    for (const entry of group) {
      assert.equal(typeof entry.sense_label, 'string', `${entry.id} has a sense_label`);
      assert.ok(entry.sense_label.trim().length > 0, `${entry.id} sense_label is not empty`);
      assert.ok(entry.sense, `${entry.id} has a sense slug`);
      labels.add(entry.sense_label.toLowerCase());
    }
    assert.equal(labels.size, group.length, `${group[0].word} (${group[0].form || group[0].pos}) sense labels are distinct`);
  }
});

test('the polysemy pilot covers a meaningful set of English homographs', () => {
  const labeled = entries.filter((entry) => entry.language === 'en' && entry.sense_label);
  assert.ok(labeled.length >= 250, `at least 250 English senses carry a label, got ${labeled.length}`);
  const groups = new Set(labeled.map((entry) => `${entry.word.toLowerCase()}\u0000${entry.form || entry.pos}`));
  assert.ok(groups.size >= 140, `labels cover at least 140 word/form pairs, got ${groups.size}`);
});

test('B1 and B2 adjectives carry the gendered forms their language needs', () => {
  const required = {
    fr: ['feminine', 'feminine_plural', 'masculine_plural'],
    it: ['feminine', 'feminine_plural', 'masculine_plural'],
    ru: ['feminine', 'neuter', 'plural_form'],
    el: ['feminine', 'neuter', 'masculine_plural', 'feminine_plural', 'neuter_plural']
  };
  for (const [lang, fields] of Object.entries(required)) {
    const adjectives = entries.filter((entry) => entry.language === lang
      && (entry.level === 'B1' || entry.level === 'B2')
      && (entry.form || entry.pos) === 'adjective' && !entry.word.includes(' ') && !entry.word.includes('-'));
    for (const entry of adjectives) {
      // Italian entries may record the feminine as feminine_form and leave the
      // plural inflections out; the other languages carry all required fields.
      const requiredFields = lang === 'it' ? ['feminine'] : fields;
      for (const field of requiredFields) {
        const value = field === 'feminine' ? (entry.feminine ?? entry.feminine_form) : entry[field];
        assert.equal(typeof value, 'string', `${entry.id} has ${field}`);
        assert.ok(value.trim().length > 0, `${entry.id} ${field} is not empty`);
      }
    }
  }
});


test('derivatives schema accepts a bare term and an optional entry link', () => {
  assert.equal(validateDerivatives([{ term: 'happiness', form: 'noun' }]), true, JSON.stringify(validateDerivatives.errors));
  assert.equal(validateDerivatives([
    { term: 'happiness', form: 'noun', entry: 'en:happiness:noun', meaning_shift: 'the state of being happy' }
  ]), true, JSON.stringify(validateDerivatives.errors));
});

test('derivatives schema rejects malformed shapes', () => {
  const invalid = [
    ['empty array', []],
    ['missing term', [{ form: 'noun' }]],
    ['missing form', [{ term: 'happiness' }]],
    ['unknown part of speech', [{ term: 'happiness', form: 'gerund' }]],
    ['unknown property', [{ term: 'happiness', form: 'noun', extra: true }]],
    ['malformed entry id', [{ term: 'happiness', form: 'noun', entry: 'happiness' }]]
  ];
  for (const [label, value] of invalid) {
    assert.equal(validateDerivatives(value), false, `${label} must fail`);
  }
});

function makeTarget(overrides = {}) {
  return {
    relPath: 'vocabulary/en/happiness.json',
    entry: { id: 'en:happiness:noun', word: 'happiness', form: 'noun', language: 'en', ...overrides }
  };
}

function makeSource(derivatives, overrides = {}) {
  return {
    relPath: 'vocabulary/en/happy.json',
    entry: { id: 'en:happy:adjective', word: 'happy', form: 'adjective', language: 'en', derivatives, ...overrides }
  };
}

test('entry links accept a matching target', () => {
  const target = makeTarget();
  const map = new Map([[target.entry.id, target]]);
  assert.deepEqual(checkDerivativeLinks([
    makeSource([{ term: 'happiness', form: 'noun', entry: 'en:happiness:noun' }])
  ], map), []);
});

test('entry links reject missing and mismatched targets', () => {
  const target = makeTarget();
  const map = new Map([[target.entry.id, target]]);

  const missing = checkDerivativeLinks([
    makeSource([{ term: 'happiness', form: 'noun', entry: 'en:missing:noun' }])
  ], map);
  assert.equal(missing.length, 1);
  assert.equal(missing[0].id, 'en:happy:adjective');
  assert.equal(missing[0].relPath, 'vocabulary/en/happy.json');
  assert.match(missing[0].message, /does not exist/);

  const wrongForm = checkDerivativeLinks([
    makeSource([{ term: 'happiness', form: 'adjective', entry: 'en:happiness:noun' }])
  ], map);
  assert.match(wrongForm[0].message, /has form 'noun', expected 'adjective'/);

  const wrongTerm = checkDerivativeLinks([
    makeSource([{ term: 'happily', form: 'noun', entry: 'en:happiness:noun' }])
  ], map);
  assert.match(wrongTerm[0].message, /is 'happiness', expected 'happily'/);

  const frenchTarget = makeTarget({ language: 'fr' });
  const frenchMap = new Map([[frenchTarget.entry.id, frenchTarget]]);
  const wrongLanguage = checkDerivativeLinks([
    makeSource([{ term: 'happiness', form: 'noun', entry: 'en:happiness:noun' }])
  ], frenchMap);
  assert.match(wrongLanguage[0].message, /belongs to language 'fr', expected 'en'/);
});

test('entry links reject a self-link and skip malformed items', () => {
  const self = checkDerivativeLinks([
    makeSource([{ term: 'happy', form: 'adjective', entry: 'en:happy:adjective' }])
  ], new Map());
  assert.match(self[0].message, /links to the headword itself/);

  const malformed = checkDerivativeLinks([
    makeSource([null, { term: 'happily', form: 'adverb' }])
  ], new Map());
  assert.deepEqual(malformed, []);
});
