import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  normalize,
  tokenize,
  containsSequence,
  isEnglishContamination,
  stripRomanNumerals,
  scriptOf,
  lookupLevel,
  tatarCandidates,
  chuvashCandidates,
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

test('lookupLevel resolves common Tatar noun inflections', () => {
  const map = new Map([
    ['нәрсә', { level: 1, id: 'tt:narsa:pronoun' }],
    ['кеше', { level: 1, id: 'tt:keshe:noun' }],
    ['сан', { level: 1, id: 'tt:san:noun' }],
    ['өлеш', { level: 2, id: 'tt:olesh:noun' }],
  ]);
  assert.equal(lookupLevel(map, 'нәрсәне', 'tt'), 1);
  assert.equal(lookupLevel(map, 'нәрсәнең', 'tt'), 1);
  assert.equal(lookupLevel(map, 'кешегә', 'tt'), 1);
  assert.equal(lookupLevel(map, 'кешенең', 'tt'), 1);
  assert.equal(lookupLevel(map, 'санына', 'tt'), 1);
  assert.equal(lookupLevel(map, 'өлеше', 'tt'), 2);
});

test('lookupLevel resolves common Tatar verb forms from their infinitives', () => {
  const map = new Map([
    ['тору', { level: 1, id: 'tt:toru:verb' }],
    ['булу', { level: 1, id: 'tt:bulu:verb' }],
    ['куллану', { level: 2, id: 'tt:kullanu:verb' }],
    ['ясау', { level: 1, id: 'tt:yasau:verb' }],
    ['урнашу', { level: 2, id: 'tt:urnashu:verb' }],
    ['кию', { level: 1, id: 'tt:kiyu:verb' }],
    ['бирү', { level: 1, id: 'tt:biru:verb' }],
    ['яшәү', { level: 1, id: 'tt:yashau:verb' }],
    ['үсү', { level: 1, id: 'tt:usu:verb' }],
    ['килү', { level: 1, id: 'tt:kilu:verb' }],
    ['күрсәтү', { level: 1, id: 'tt:kursatu:verb' }],
  ]);
  for (const token of [
    'торган', 'булган', 'кулланыла', 'ясала', 'урнашкан',
    'кия', 'бирә', 'яши', 'үсә', 'килә', 'күрсәтә',
  ]) {
    assert.notEqual(lookupLevel(map, token, 'tt'), null, token);
  }
});

test('lookupLevel resolves Tatar possessive, case and participle chains', () => {
  const map = new Map([
    ['күләм', { level: 2, id: 'tt:kulam:noun' }],
    ['өлеш', { level: 2, id: 'tt:olesh:noun' }],
    ['булу', { level: 1, id: 'tt:bulu:verb' }],
    ['бирү', { level: 1, id: 'tt:biru:verb' }],
    ['якын', { level: 1, id: 'tt:yakyn:adjective' }],
    ['бәйләнү', { level: 2, id: 'tt:baylanu:verb' }],
  ]);
  for (const token of ['күләме', 'өлешен', 'булмаган', 'бирүче', 'якындагы', 'бәйләнгән']) {
    assert.notEqual(lookupLevel(map, token, 'tt'), null, token);
  }
});

test('Tatar fallback does not turn unrelated nouns into known words', () => {
  const map = new Map([
    ['бал', { level: 1, id: 'tt:bal:noun' }],
    ['төн', { level: 1, id: 'tt:ton:noun' }],
    ['китап', { level: 1, id: 'tt:kitap:noun' }],
  ]);
  assert.equal(lookupLevel(map, 'бала', 'tt'), null);
  assert.equal(lookupLevel(map, 'төнлә', 'tt'), null);
  assert.equal(lookupLevel(map, 'китап', 'tt'), 1);
});

test('Tatar fallback does not apply to other languages', () => {
  const map = new Map([['тору', { level: 1, id: 'tt:toru:verb' }]]);
  assert.equal(lookupLevel(map, 'торган', 'en'), null);
  assert.equal(tatarCandidates('торган').has('тору'), true);
});

test('lookupLevel resolves common Chuvash noun inflections', () => {
  const map = new Map([
    ['ял', { level: 1, id: 'cv:yal:noun' }],
    ['урам', { level: 1, id: 'cv:uram:noun' }],
    ['шкул', { level: 1, id: 'cv:shkul:noun' }],
    ['тумтир', { level: 1, id: 'cv:tumtir:noun' }],
    ['каҫ', { level: 1, id: 'cv:kac:noun' }],
  ]);
  assert.equal(lookupLevel(map, 'ялта', 'cv'), 1);
  assert.equal(lookupLevel(map, 'урамра', 'cv'), 1);
  assert.equal(lookupLevel(map, 'шкулта', 'cv'), 1);
  assert.equal(lookupLevel(map, 'тумтирлӗ', 'cv'), 1);
  assert.equal(lookupLevel(map, 'каҫхи', 'cv'), 1);
});

test('lookupLevel resolves common Chuvash verb forms from their infinitives', () => {
  const map = new Map([
    ['ҫырма', { level: 1, id: 'cv:cyrma:verb' }],
    ['вӗренме', { level: 1, id: 'cv:verenme:verb' }],
    ['пулма', { level: 1, id: 'cv:pulma:verb' }],
    ['тупма', { level: 1, id: 'cv:tupma:verb' }],
    ['хӑварма', { level: 1, id: 'cv:khavarma:verb' }],
  ]);
  for (const token of ['ҫыратӑп', 'вӗренетӗп', 'пулатӑп', 'туптӑм', 'хӑвартӑм']) {
    assert.notEqual(lookupLevel(map, token, 'cv'), null, token);
  }
  assert.equal(chuvashCandidates('ҫыратӑп').has('ҫырма'), true);
});

test('lookupLevel resolves common Chuvash noun inflections', () => {
  const map = new Map([
    ['ял', { level: 1, id: 'cv:yal:noun' }],
    ['урам', { level: 1, id: 'cv:uram:noun' }],
    ['шкул', { level: 1, id: 'cv:shkul:noun' }],
    ['тумтир', { level: 1, id: 'cv:tumtir:noun' }],
    ['каҫ', { level: 1, id: 'cv:kac:noun' }],
  ]);
  assert.equal(lookupLevel(map, 'ялта', 'cv'), 1);
  assert.equal(lookupLevel(map, 'урамра', 'cv'), 1);
  assert.equal(lookupLevel(map, 'шкулта', 'cv'), 1);
  assert.equal(lookupLevel(map, 'тумтирлӗ', 'cv'), 1);
  assert.equal(lookupLevel(map, 'каҫхи', 'cv'), 1);
});

test('lookupLevel resolves common Chuvash verb forms from their infinitives', () => {
  const map = new Map([
    ['ҫырма', { level: 1, id: 'cv:cyrma:verb' }],
    ['вӗренме', { level: 1, id: 'cv:verenme:verb' }],
    ['пулма', { level: 1, id: 'cv:pulma:verb' }],
    ['тупма', { level: 1, id: 'cv:tupma:verb' }],
    ['хӑварма', { level: 1, id: 'cv:khavarma:verb' }],
  ]);
  for (const token of ['ҫыратӑп', 'вӗренетӗп', 'пулатӑп', 'туптӑм', 'хӑвартӑм']) {
    assert.notEqual(lookupLevel(map, token, 'cv'), null, token);
  }
  assert.equal(chuvashCandidates('ҫыратӑп').has('ҫырма'), true);
});

test('normalize keeps Cyrillic й distinct from и', () => {
  assert.equal(normalize('хайван'), 'хайван');
  assert.equal(normalize('йөри'), 'йөри');
  assert.equal(normalize('буйлап'), 'буйлап');
  assert.notEqual(normalize('хайван'), normalize('хаиван'));
});

test('normalize still folds Latin accents and preserves Chuvash Cyrillic breves', () => {
  assert.equal(normalize('café'), 'cafe');
  assert.equal(normalize('ӑ'), 'ӑ');
  assert.equal(normalize('ӗ'), 'ӗ');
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

test('lookupLevel resolves German verb, adjective and noun inflections', () => {
  const map = new Map([
    ['sein', { level: 1, id: 'de:sein:verb', form: 'verb' }],
    ['laufen', { level: 1, id: 'de:laufen:verb', form: 'verb' }],
    ['klein', { level: 1, id: 'de:klein:adjective', form: 'adjective' }],
    ['person', { level: 2, id: 'de:person:noun', form: 'noun' }],
    ['haus', { level: 1, id: 'de:haus:noun', form: 'noun' }],
  ]);
  for (const token of ['ist', 'lauft', 'kleine', 'personen', 'hauser']) {
    assert.notEqual(lookupLevel(map, token, 'de'), null, token);
  }
});

test('German fallback requires the matching word class', () => {
  const map = new Map([
    ['person', { level: 2, id: 'de:person:noun', form: 'verb' }],
  ]);
  assert.equal(lookupLevel(map, 'personen', 'de'), null);
});

test('German fallback does not apply to other languages', () => {
  const map = new Map([['sein', { level: 1, id: 'de:sein:verb', form: 'verb' }]]);
  assert.equal(lookupLevel(map, 'ist', 'en'), null);
});
