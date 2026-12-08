import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  tokenize,
  containsSequence,
  isEnglishContamination,
  stripRomanNumerals,
  scriptOf,
  lookupLevel,
} = require('../scripts/audit-content-rules.cjs');

test('containsSequence catches the headword as a token sequence', () => {
  assert.equal(containsSequence('Бар булыу, ниндәйҙер хәлдә булыу.', tokenize('булыу')), true);
  assert.equal(containsSequence('to construct or produce something', tokenize('make')), false);
});

test('containsSequence catches a multiword headword', () => {
  assert.equal(containsSequence('Do not spill the beans.', tokenize('spill the beans')), true);
  assert.equal(containsSequence('The beans are on the table.', tokenize('spill the beans')), false);
});

test('containsSequence does not match a substring', () => {
  assert.equal(containsSequence('Portare means to carry.', tokenize('portare')), true);
  assert.equal(containsSequence('Trasportare means to transport.', tokenize('portare')), false);
});

test('isEnglishContamination detects an English sentence', () => {
  assert.equal(isEnglishContamination('This is the correct answer for the test'), true);
});

test('isEnglishContamination ignores French and German sentences', () => {
  assert.equal(isEnglishContamination('Ceci est une phrase française correcte'), false);
  assert.equal(isEnglishContamination('Das ist ein deutscher Satz mit vielen Wörtern'), false);
});

test('stripRomanNumerals removes Roman numerals from Cyrillic text', () => {
  const stripped = stripRomanNumerals('Петербург XIX века');
  assert.equal(stripped.includes('XIX'), false);
  assert.equal(stripped.includes('Петербург'), true);
});

test('scriptOf distinguishes Cyrillic from Latin diacritics', () => {
  assert.equal(scriptOf('Пурӑнма').has('cyrillic'), true);
  assert.equal(scriptOf('Пурӑнма').has('latin'), false);
  assert.equal(scriptOf('Пурăнма').has('latin'), true);
});

test('lookupLevel finds exact forms and simple English inflections', () => {
  const map = new Map([['build', { level: 1, id: 'en:build:verb' }]]);
  assert.equal(lookupLevel(map, 'build', 'en'), 1);
  assert.equal(lookupLevel(map, 'building', 'en'), 1);
  assert.equal(lookupLevel(map, 'built', 'en'), null);
});

test('lookupLevel handles common English spelling changes', () => {
  const map = new Map([
    ['cause', { level: 2, id: 'en:cause:verb' }],
    ['study', { level: 1, id: 'en:study:verb' }],
    ['stop', { level: 1, id: 'en:stop:verb' }],
    ['happy', { level: 1, id: 'en:happy:adjective' }],
    ['leaf', { level: 2, id: 'en:leaf:noun' }],
    ['gentle', { level: 2, id: 'en:gentle:adjective' }],
    ['verify', { level: 3, id: 'en:verify:verb' }],
  ]);
  for (const token of [
    'caused', 'causing', 'studies', 'studied', 'stopped', 'stopping',
    'happier', 'happiest', 'leaves', 'gently', 'verified', 'verifying',
  ]) {
    assert.notEqual(lookupLevel(map, token, 'en'), null, token);
  }
});

test('lookupLevel resolves French regular verb forms', () => {
  const map = new Map([
    ['utiliser', { level: 1, id: 'fr:utiliser:verb', form: 'verb' }],
    ['parler', { level: 1, id: 'fr:parler:verb', form: 'verb' }],
    ['jeter', { level: 2, id: 'fr:jeter:verb', form: 'verb' }],
  ]);
  for (const token of ['utilise', 'utilisee', 'utilisees', 'parle', 'parles', 'jette']) {
    assert.notEqual(lookupLevel(map, token, 'fr'), null, token);
  }
});

test('lookupLevel resolves French irregular verb forms only through verb entries', () => {
  const map = new Map([
    ['avoir', { level: 1, id: 'fr:avoir:verb', form: 'verb' }],
    ['etre', { level: 1, id: 'fr:etre:verb', form: 'verb' }],
    ['prendre', { level: 1, id: 'fr:prendre:verb', form: 'verb' }],
    ['avait', { level: 2, id: 'fr:avait:noun', form: 'noun' }],
  ]);
  assert.equal(lookupLevel(map, 'avait', 'fr'), 2);
  assert.equal(lookupLevel(map, 'etait', 'fr'), 1);
  assert.equal(lookupLevel(map, 'pris', 'fr'), 1);
});
