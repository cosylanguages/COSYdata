import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { collectFindings, recordsByCode } = require('../scripts/quality-audit.cjs');

const validEntry = {
  id: 'en:cat:noun',
  word: 'cat',
  language: 'en',
  form: 'noun',
  level: 'A1',
  introduced_at: 'A1',
  cefr_views: {
    A1: {
      definitions: ['A small domesticated animal.'],
      examples: ['The cat sleeps on the chair.'],
    },
  },
  transcription: '/kæt/',
  emoji: '🐈',
};

function findingsFor(entries) {
  return recordsByCode(collectFindings(entries.map((entry) => ({ entry, file: 'test.json' }))));
}

test('accepts a complete entry', () => {
  assert.deepEqual(findingsFor([validEntry]), {});
});

test('accepts a formless formula with a view valency', () => {
  const formula = {
    ...validEntry,
    id: 'en:let-s:expression',
    word: "let's",
    level: 'A2',
    introduced_at: 'A2',
    unit_type: 'formula',
    pos: 'verb',
    cefr_views: {
      A2: {
        definitions: ['Used to make a suggestion involving yourself and others.'],
        examples: ["Let's go to the park together."],
        valency: ['+ bare infinitive'],
      },
    },
  };
  delete formula.form;
  assert.deepEqual(findingsFor([formula]), {});
});

test('accepts idioms and proverbs without a transcription', () => {
  const idiom = { ...validEntry, id: 'en:spill-the-beans:idiom', word: 'spill the beans', form: 'idiom' };
  delete idiom.transcription;
  const proverb = { ...validEntry, id: 'en:practice-makes-perfect:proverb', word: 'practice makes perfect', form: 'proverb' };
  delete proverb.transcription;
  assert.deepEqual(findingsFor([idiom, proverb]), {});
});

test('still requires a transcription for phrases', () => {
  const phrase = { ...validEntry, id: 'en:by-car:phrase', word: 'by car', form: 'phrase' };
  delete phrase.transcription;
  assert.deepEqual(findingsFor([phrase]), { 'missing-transcription': ['en:by-car:phrase'] });
});

test('reports missing definitions and examples', () => {
  const entry = { ...validEntry, cefr_views: { A1: {} } };
  const findings = findingsFor([entry]);
  assert.deepEqual(findings['missing-definitions'], ['en:cat:noun']);
  assert.deepEqual(findings['missing-examples'], ['en:cat:noun']);
});

test('reports a duplicate word, form and sense', () => {
  const second = { ...validEntry, id: 'en:cat-2:noun' };
  const findings = findingsFor([validEntry, second]);
  assert.deepEqual(findings['duplicate-word-form-sense'], ['en:cat-2:noun|en:cat:noun']);
});

test('reports a pseudo-IPA transcription and a template example', () => {
  const entry = {
    ...validEntry,
    transcription: '/cat/',
    cefr_views: {
      A1: {
        ...validEntry.cefr_views.A1,
        examples: ["Il utilise l'expression \"cat\" dans sa conversation."],
      },
    },
  };
  const findings = findingsFor([entry]);
  assert.deepEqual(findings['pseudo-transcription'], ['en:cat:noun']);
  assert.deepEqual(findings['template-example'], ['en:cat:noun']);
});

test('reports an invalid ID and an ID/form mismatch', () => {
  const entry = { ...validEntry, id: 'en:cat:other' };
  const findings = findingsFor([entry]);
  assert.deepEqual(findings['invalid-id'], ['en:cat:other']);
  assert.deepEqual(findings['id-form-mismatch'], ['en:cat:other']);
});

test('reports a transcription that repeats a non-Latin headword', () => {
  const greek = { ...validEntry, id: 'el:dyo:number', word: 'δύο', language: 'el', form: 'number', transcription: '/δύο/' };
  const fixed = { ...greek, id: 'el:tria:number', word: 'τρία', transcription: '/ˈtria/' };
  const findings = findingsFor([greek, fixed]);
  assert.deepEqual(findings['spelling-transcription'], ['el:dyo:number']);
});

test('does not treat a Latin-script word as a spelling transcription', () => {
  const french = { ...validEntry, id: 'fr:zero:number', word: 'zéro', language: 'fr', form: 'number', transcription: '/zéro/' };
  assert.deepEqual(findingsFor([french]), {});
});

test('accepts verified German monosyllables whose IPA equals the slug', () => {
  const entry = {
    ...validEntry,
    id: 'de:alt:adjective',
    word: 'alt',
    language: 'de',
    form: 'adjective',
    transcription: '/alt/',
  };
  assert.deepEqual(findingsFor([entry]), {});
});
