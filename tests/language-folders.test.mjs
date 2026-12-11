import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { expectedLanguageForPath, collectLanguageErrors } = require('../scripts/check-language-folders.cjs');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('resolves the language for every supported data area', () => {
  assert.equal(expectedLanguageForPath('vocabulary/fr/a1/food.json'), 'fr');
  assert.equal(expectedLanguageForPath('vocabulary/_canonical/en/a1/food.json'), 'en');
  assert.equal(expectedLanguageForPath('functional-phrases/ru/a1/greetings.json'), 'ru');
  assert.equal(expectedLanguageForPath('curriculum/de/a1/plan.json'), 'de');
  assert.equal(expectedLanguageForPath('daily/it/calendar/noun/2026-12.json'), 'it');
  assert.equal(expectedLanguageForPath('practice/items/es/vocab.recognize/a1.json'), 'es');
  assert.equal(expectedLanguageForPath('intake/cosyevents_sessions/vocabulary-export-fr.json'), 'fr');
  assert.equal(expectedLanguageForPath('shared/data/definition-index/pt.json'), 'pt');
  assert.equal(expectedLanguageForPath('schemas/examples/valid-noun.json'), null);
  assert.equal(expectedLanguageForPath('daily/manifest.json'), null);
});

test('accepts matching entry language fields', () => {
  assert.deepEqual(
    collectLanguageErrors('vocabulary/fr/a1/food.json', [{ id: 'fr:pain:noun', language: 'fr' }]).errors,
    []
  );
  assert.deepEqual(
    collectLanguageErrors('functional-phrases/ru/a1/greetings.json', [{ id: 'ru:x:phrase', language: 'ru' }]).errors,
    []
  );
});

test('rejects an entry in the wrong language folder', () => {
  const { errors } = collectLanguageErrors('vocabulary/de/a1/food.json', [
    { id: 'fr:pain:noun', language: 'fr' }
  ]);
  assert.equal(errors.length, 1);
  assert.equal(errors[0].expected, 'de');
  assert.equal(errors[0].actual, 'fr');
});

test('rejects a generated feed whose lang disagrees with its folder', () => {
  const { errors } = collectLanguageErrors('practice/items/es/vocab.recognize/a1.json', {
    lang: 'es',
    items: [{ id: 'fr:x:noun', lang: 'fr' }]
  });
  assert.equal(errors.length, 1);
  assert.equal(errors[0].where, 'lang (fr:x:noun)');
});

test('checks nested daily calendar card ids', () => {
  const good = collectLanguageErrors('daily/fr/calendar/noun/2026-12.json', {
    lang: 'fr',
    days: { '2026-12-01': { A1: { id: 'fr:x:noun' } } }
  });
  assert.deepEqual(good.errors, []);
  const bad = collectLanguageErrors('daily/fr/calendar/noun/2026-12.json', {
    lang: 'fr',
    days: { '2026-12-01': { A1: { id: 'de:x:noun' } } }
  });
  assert.equal(bad.errors.length, 1);
  assert.equal(bad.errors[0].where, 'id prefix (de:x:noun)');
});

test('rejects a definition-index record whose id prefix disagrees with the file', () => {
  const { errors } = collectLanguageErrors('shared/data/definition-index/fr.json', [{ id: 'de:x:noun' }]);
  assert.equal(errors.length, 1);
  assert.equal(errors[0].where, 'id prefix (de:x:noun)');
});

test('rejects an intake export entry with the wrong language', () => {
  const { errors } = collectLanguageErrors('intake/cosyevents_sessions/vocabulary-export-fr.json', [
    { id: 'de:x:noun', language: 'de' }
  ]);
  assert.equal(errors.length, 1);
  assert.equal(errors[0].expected, 'fr');
});

test('the repository data passes the language-folder gate', () => {
  const output = execFileSync(process.execPath, ['scripts/check-language-folders.cjs'], {
    cwd: ROOT,
    encoding: 'utf8'
  });
  assert.match(output, /Language-folder check passed/);
});
