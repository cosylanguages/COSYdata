import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Ajv2020 = require('ajv/dist/2020');
const addFormats = require('ajv-formats');
const { tokenCount, isMultiword, expectedPos, collect } = require('../scripts/audit-unit-model.cjs');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const schema = JSON.parse(fs.readFileSync(path.join(ROOT, 'schemas/vocabulary.schema.json'), 'utf8'));
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
ajv.addSchema(JSON.parse(fs.readFileSync(path.join(ROOT, 'schemas/themes.json'), 'utf8')), 'themes.json');
const validateEntry = ajv.compile(schema);

const completeEntry = {
  id: 'en:spill-the-beans:idiom',
  word: 'spill the beans',
  language: 'en',
  form: 'idiom',
  level: 'B1',
  introduced_at: 'B1',
  cefr_views: {
    B1: {
      definitions: ['Reveal a secret.'],
      examples: ['She spilled the beans about the party.'],
    },
  },
  emoji: '🫘',
  transcription: '/spɪl ðə biːnz/',
  no_antonym: true,
  pos: 'verb',
  unit_type: 'idiom',
  transitivity: 'transitive',
  valency: ['sth'],
  register: 'neutral',
  sense: 'reveal',
  sense_label: 'reveal a secret',
  sense_group: 'en:spill-the-beans:idiom',
  sense_index: 1,
};

const base = {
  id: 'en:test:noun',
  word: 'test',
  language: 'en',
  form: 'noun',
  level: 'A1',
  introduced_at: 'A1',
  cefr_views: { A1: { definitions: ['A trial or examination.'] } },
};

function findingsFor(entries) {
  return collect(entries.map((entry) => ({ entry, file: 'test.json' })));
}

test('tokenCount counts whitespace-delimited tokens', () => {
  assert.equal(tokenCount('hello'), 1);
  assert.equal(tokenCount('give up'), 2);
  assert.equal(tokenCount('  give   up  '), 2);
});

test('isMultiword detects multiword units', () => {
  assert.equal(isMultiword({ word: 'hello' }), false);
  assert.equal(isMultiword({ word: 'give up' }), true);
});

test('expectedPos maps number to numeral', () => {
  assert.equal(expectedPos('number'), 'numeral');
  assert.equal(expectedPos('noun'), 'noun');
});

test('does not flag a formless formula for pos/form mismatch', () => {
  const results = findingsFor([{
    ...base,
    id: 'en:let-s:expression',
    word: "let's",
    form: undefined,
    level: 'A2',
    introduced_at: 'A2',
    pos: 'verb',
    unit_type: 'formula',
    cefr_views: { A2: { definitions: ['Used to make a suggestion involving yourself and others.'], examples: ["Let's go to the park together."], valency: ['+ bare infinitive'] } },
  }]);
  assert.deepEqual(results.posFormMismatch, []);
  assert.deepEqual(results.singleWordPhrase, []);
  assert.deepEqual(results.singleWordIdiom, []);
});

test('flags an unclassified single-token phrase and allows a classified formula', () => {
  const results = findingsFor([
    { ...base, id: 'en:hello:phrase', word: 'hello', form: 'phrase' },
    { ...base, id: 'de:danke:phrase', word: 'danke', form: 'phrase', pos: 'interjection', unit_type: 'formula' },
    { ...base, id: 'it:all-angolo:phrase', word: "all'angolo", form: 'phrase', pos: 'adverb', unit_type: 'collocation' },
    { ...base, id: 'en:so-so:idiom', word: 'So-so', form: 'idiom' },
  ]);
  assert.deepEqual(results.singleWordPhrase.map((r) => r.id), ['en:hello:phrase']);
  assert.deepEqual(results.singleWordIdiom.map((r) => r.id), ['en:so-so:idiom']);
});

test('flags a verb without transitivity at any level', () => {
  const results = findingsFor([
    { ...base, id: 'en:build:verb', word: 'build', form: 'verb' },
    { ...base, id: 'en:abnegate:verb', word: 'abnegate', form: 'verb', level: 'C2' },
  ]);
  assert.deepEqual(results.transitivityMissing.map((r) => r.id), ['en:build:verb', 'en:abnegate:verb']);
});

test('flags a Russian core-level noun without animacy', () => {
  const results = findingsFor([{ ...base, id: 'ru:ryba:noun', word: 'рыба', language: 'ru' }]);
  assert.deepEqual(results.animacyMissing.map((r) => r.id), ['ru:ryba:noun']);
});

test('flags sense without sense_label', () => {
  const results = findingsFor([{ ...base, id: 'en:bank:noun', sense: 'finance' }]);
  assert.deepEqual(results.senseLabelMissing.map((r) => r.id), ['en:bank:noun']);
});

test('flags a polysemy group without sense_group and sense_index', () => {
  const results = findingsFor([
    { ...base, id: 'en:bank:noun', sense: 'finance', sense_label: 'financial institution' },
    { ...base, id: 'en:bank-river:noun', sense: 'river', sense_label: 'land beside a river' },
  ]);
  assert.equal(results.senseGroupMissing.length, 1);
  assert.deepEqual(results.senseGroupMissing[0].ids, ['en:bank:noun', 'en:bank-river:noun']);
});

test('flags a cross-form sense group without sense_index', () => {
  const results = findingsFor([
    { ...base, id: 'en:dead-end:idiom', word: 'dead end', form: 'idiom', pos: 'noun', unit_type: 'idiom', sense: 'situation', sense_label: 'hopeless situation', sense_group: 'en:dead-end:noun' },
    { ...base, id: 'en:dead-end:noun', word: 'dead end', sense: 'road', sense_label: 'road with no exit', sense_group: 'en:dead-end:noun' },
  ]);
  assert.equal(results.senseGroupMissing.length, 1);
  assert.deepEqual(results.senseGroupMissing[0].ids, ['en:dead-end:idiom', 'en:dead-end:noun']);
});

test('flags number without number_type and idiom without register', () => {
  const results = findingsFor([
    { ...base, id: 'en:one:number', word: 'one', form: 'number' },
    { ...base, id: 'en:spill-the-beans:idiom', word: 'spill the beans', form: 'idiom' },
    { ...base, id: 'en:no-smoke-without-fire:proverb', word: 'No smoke without fire', form: undefined, pos: 'clause', unit_type: 'proverb' },
  ]);
  assert.deepEqual(results.numberTypeMissing.map((r) => r.id), ['en:one:number']);
  assert.deepEqual(results.registerMissing.map((r) => r.id), ['en:spill-the-beans:idiom', 'en:no-smoke-without-fire:proverb']);
});

test('flags invalid gender and article-like plural forms', () => {
  const results = findingsFor([
    { ...base, id: 'it:librone:noun', language: 'it', gender: 'i', plural_form: 'librone' },
    { ...base, id: 'it:portone:noun', language: 'it', gender: 'masculine', plural_form: 'il' },
    { ...base, id: 'ru:botinki:noun', language: 'ru', gender: 'plural', plural_form: 'ботинки' },
  ]);
  assert.deepEqual(results.genderInvalid.map((r) => r.id), ['it:librone:noun']);
  assert.deepEqual(results.pluralFormArticle.map((r) => r.id), ['it:portone:noun']);
});

test('accepts a complete multiword entry', () => {
  const results = findingsFor([completeEntry]);
  assert.deepEqual(results.posMissing, []);
  assert.deepEqual(results.unitTypeMissing, []);
  assert.deepEqual(results.transitivityMissing, []);
  assert.deepEqual(results.registerMissing, []);
});

test('the schema accepts the new unit-model fields', () => {
  assert.equal(validateEntry(completeEntry), true, JSON.stringify(validateEntry.errors));
  assert.equal(validateEntry({ ...completeEntry, form: 'proverb', pos: 'clause', unit_type: 'proverb' }), true, JSON.stringify(validateEntry.errors));
  assert.equal(validateEntry({ ...completeEntry, register: 'slang' }), true, JSON.stringify(validateEntry.errors));
});

test('the schema accepts a formless formula with view valency', () => {
  const formula = {
    id: 'en:let-s:expression',
    word: "let's",
    language: 'en',
    level: 'A2',
    introduced_at: 'A2',
    cefr_views: {
      A2: {
        definitions: ['Used to make a suggestion involving yourself and others.'],
        examples: ["Let's go to the park together."],
        valency: ['+ bare infinitive'],
      },
    },
    transcription: '/lets/',
    emoji: '🤝',
    no_antonym: true,
    theme: 'communication',
    sub_theme: 'greetings',
    pos: 'verb',
    unit_type: 'formula',
  };
  assert.equal(validateEntry(formula), true, JSON.stringify(validateEntry.errors));
});

test('the schema rejects invalid unit-model values', () => {
  assert.equal(validateEntry({ ...completeEntry, transitivity: 'unknown' }), false);
  assert.equal(validateEntry({ ...completeEntry, pos: 'unknown' }), false);
  assert.equal(validateEntry({ ...completeEntry, unit_type: 'unknown' }), false);
  assert.equal(validateEntry({ ...completeEntry, sense_index: 0 }), false);
  const noun = {
    ...base,
    countability: 'countable',
    plural_form: 'tests',
    emoji: '🧪',
    no_antonym: true,
    transcription: '/test/',
  };
  assert.equal(validateEntry({ ...noun, gender: 'i' }), false);
  assert.equal(validateEntry({ ...noun, gender: 'plural' }), true);
});
