/**
 * Relations lexicon tests
 * -----------------------
 * shared/data/vocabulary-relations.json is the canonical antonym/synonym table,
 * compiled from our own entries and consumed by sibling projects that have words
 * but no entries. These tests keep it reproducible and honest: no placeholders,
 * no empty records, normalised keys, and totals that match the content.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const { readEntries } = require('../scripts/lib/vocabulary-scan.cjs');
const LEXICON = JSON.parse(fs.readFileSync(path.join(ROOT, 'shared/data/vocabulary-relations.json'), 'utf8'));
const PLACEHOLDERS = new Set(['no_antonym', 'no_synonym', 'no_antonyms', 'no_synonyms']);

test('the lexicon is up to date with the entries on disk', () => {
  const output = execFileSync(process.execPath, ['scripts/build-relations.cjs', '--check'], { cwd: ROOT, encoding: 'utf8' });
  assert.match(output, /is up to date/);
});

test('every language with relations is published', () => {
  assert.deepEqual(Object.keys(LEXICON.langs).sort(), ['ba', 'br', 'cv', 'de', 'el', 'en', 'es', 'fr', 'hy', 'it', 'ka', 'pt', 'ru', 'tt']);
  assert.equal(LEXICON.totals.languages, Object.keys(LEXICON.langs).length);
});

test('totals match the content', () => {
  let words = 0;
  let antonyms = 0;
  let synonyms = 0;
  for (const table of Object.values(LEXICON.langs)) {
    for (const record of Object.values(table)) {
      words += 1;
      antonyms += record.antonyms.length;
      synonyms += record.synonyms.length;
    }
  }
  assert.deepEqual(LEXICON.totals, { words, antonyms, synonyms, languages: LEXICON.totals.languages });
});

test('records are clean: normalised keys, no placeholders, no empty entries', () => {
  for (const [lang, table] of Object.entries(LEXICON.langs)) {
    for (const [word, record] of Object.entries(table)) {
      assert.equal(word, word.trim().toLowerCase().replace(/\s+/g, ' '), `${lang}: "${word}" is a normalised key`);
      assert.ok(word.length > 0, `${lang}: keys are non-empty`);
      assert.ok(record.antonyms.length + record.synonyms.length > 0, `${lang}: "${word}" has at least one relation`);
      for (const value of [...record.antonyms, ...record.synonyms]) {
        assert.equal(typeof value, 'string', `${lang}: "${word}" relations are strings`);
        assert.ok(value.trim().length > 0, `${lang}: "${word}" relations are non-empty`);
        assert.ok(!PLACEHOLDERS.has(value.trim().toLowerCase()), `${lang}: "${word}" carries a placeholder (${value})`);
      }
      const antonyms = record.antonyms.map((value) => value.toLowerCase());
      const synonyms = record.synonyms.map((value) => value.toLowerCase());
      assert.equal(new Set(antonyms).size, antonyms.length, `${lang}: "${word}" has no duplicate antonyms`);
      assert.equal(new Set(synonyms).size, synonyms.length, `${lang}: "${word}" has no duplicate synonyms`);
      // Whether one entry contradicts itself is checked per entry, by id, in the test below. The
      // lexicon is keyed by word and unites homographs, so two senses of one word (it:ciao the greeting,
      // it:ciao-congedo the farewell) legitimately put the same word on both sides of one headword.
    }
  }
});

// An entry contradicts itself when one target is both its synonym and its antonym. A target is an
// id when it resolved to an entry, otherwise the bare word. The same word on both sides is a
// contradiction unless both sides are resolved to different entries (two senses of one word).
function selfContradictions(entry, byId) {
  const side = (ids, unresolved) => {
    const targets = [];
    for (const id of Array.isArray(ids) ? ids : []) targets.push({ key: `id:${id}`, word: String(byId.get(id)?.word || '').toLowerCase(), resolved: true });
    for (const word of Array.isArray(unresolved) ? unresolved : []) targets.push({ key: `word:${String(word).toLowerCase()}`, word: String(word).toLowerCase(), resolved: false });
    return targets;
  };
  const synonyms = side(entry.synonym_ids, entry.unresolved_synonyms);
  const antonyms = side(entry.antonym_ids, entry.unresolved_antonyms);
  const found = [];
  for (const synonym of synonyms) {
    for (const antonym of antonyms) {
      const sameTarget = synonym.key === antonym.key;
      const sameWordUnknownSense = synonym.word && synonym.word === antonym.word && (!synonym.resolved || !antonym.resolved);
      if (sameTarget || sameWordUnknownSense) found.push(synonym.word || synonym.key);
    }
  }
  return [...new Set(found)];
}

test('selfContradictions flags a real contradiction and allows two senses of one word', () => {
  const byId = new Map([
    ['it:ciao:interjection', { id: 'it:ciao:interjection', word: 'ciao' }],
    ['it:ciao-congedo:interjection', { id: 'it:ciao-congedo:interjection', word: 'ciao' }],
    ['en:big:adjective', { id: 'en:big:adjective', word: 'big' }]
  ]);
  const sameId = { synonym_ids: ['en:big:adjective'], antonym_ids: ['en:big:adjective'] };
  assert.deepEqual(selfContradictions(sameId, byId), ['big'], 'the same entry on both sides is a contradiction');
  const sameUnresolved = { unresolved_synonyms: ['Salve'], unresolved_antonyms: ['salve'] };
  assert.deepEqual(selfContradictions(sameUnresolved, byId), ['salve'], 'the same unresolved word on both sides is a contradiction');
  const resolvedVsUnresolved = { synonym_ids: ['en:big:adjective'], unresolved_antonyms: ['big'] };
  assert.deepEqual(selfContradictions(resolvedVsUnresolved, byId), ['big'], 'an unresolved word that equals a resolved target cannot be told apart');
  const twoSenses = { synonym_ids: ['it:ciao-congedo:interjection'], antonym_ids: ['it:ciao:interjection'] };
  assert.deepEqual(selfContradictions(twoSenses, byId), [], 'two different entries with the same word are two senses');
});

test('no entry lists one target as both synonym and antonym', () => {
  const { entries } = readEntries(path.join(ROOT, 'vocabulary'));
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  const problems = [];
  for (const { entry } of entries) {
    const found = selfContradictions(entry, byId);
    if (found.length) problems.push(`${entry.id}: ${found.join(', ')}`);
  }
  assert.deepEqual(problems, [], `entries that contradict themselves:\n${problems.slice(0, 10).join('\n')}`);
});

test('a known entry keeps the relations it stores', () => {
  assert.deepEqual(LEXICON.langs.en.easy.antonyms, ['difficult', 'hard']);
});
