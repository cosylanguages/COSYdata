import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { viewExamples } from '../shared/cefr-views.js';

const require = createRequire(import.meta.url);
const { collectFindings, recordsByCode, VERIFIED_SLUG_IPA } = require('../scripts/quality-audit.cjs');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const vocabularyDir = path.join(root, 'vocabulary');
const indexFiles = new Set(['index.json', 'flat-index.json', 'search-index.json', 'themes-index.json']);
const nativeScript = {
  ru: /[\u0400-\u04ff]/,
  tt: /[\u0400-\u04ff]/,
  ba: /[\u0400-\u04ff]/,
  cv: /[\u0400-\u04ff]/,
  hy: /[\u0530-\u058f]/,
};

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((dirent) => {
    const full = path.join(dir, dirent.name);
    if (dirent.isDirectory()) return dirent.name === '_canonical' ? [] : walk(full);
    return dirent.name.endsWith('.json') && !indexFiles.has(dirent.name) ? [full] : [];
  });
}

const entries = [];
for (const file of walk(vocabularyDir)) {
  const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!Array.isArray(parsed)) continue;
  for (const entry of parsed) {
    if (entry && typeof entry === 'object' && entry.id) entries.push({ entry, file: path.relative(root, file) });
  }
}

function currentFindings() {
  return recordsByCode(collectFindings(entries));
}

test('the dataset has no structural or quality defects outside missing fields', () => {
  const findings = currentFindings();
  for (const code of [
    'definition-equals-word',
    'template-example',
    'pseudo-transcription',
    'native-script-transcription',
    'transcription-placeholder',
    'duplicate-word-form-sense',
    'invalid-id',
    'id-form-mismatch',
    'double-escaped-transcription',
    'invalid-form',
    'invalid-emoji',
  ]) {
    assert.deepEqual(findings[code] || [], [], `${code} must be empty`);
  }
});

test('literal_terms point to existing same-language entries', () => {
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  const bad = [];
  for (const { entry } of entries) {
    if (!Array.isArray(entry.literal_terms)) continue;
    for (const targetId of entry.literal_terms) {
      const target = byId.get(targetId);
      if (!target || targetId === entry.id || target.language !== entry.language) {
        bad.push(`${entry.id} -> ${targetId}`);
      }
    }
  }
  assert.deepEqual(bad, []);
});

test('no entry has a placeholder, slug-only or native-script transcription', () => {
  const bad = [];
  for (const { entry } of entries) {
    const raw = entry.transcription;
    const values = typeof raw === 'string'
      ? [raw]
      : raw && typeof raw === 'object'
        ? Object.values(raw).filter((value) => typeof value === 'string')
        : [];
    for (const rawValue of values) {
      const value = rawValue.trim();
      if (!value) continue;
      const slug = entry.id.split(':')[1];
      // For a monosyllabic clitic the real IPA can be identical to the Latin
      // transliteration in the id (Greek να /na/), so the heuristic cannot tell
      // a copied slug from a correct transcription. Such entries must be
      // explicitly flagged for review instead of silently passing.
      const slugCopyNeedsReview = value === `/${slug}/` && entry.status !== 'needs_review' && !VERIFIED_SLUG_IPA.has(entry.id);
      if (value === '-' || slugCopyNeedsReview) bad.push(entry.id);
      else if (nativeScript[entry.language]?.test(value)) bad.push(entry.id);
    }
  }
  assert.deepEqual(bad, []);
});

test('removed real named people stay removed', () => {
  const aliases = JSON.parse(fs.readFileSync(path.join(root, 'shared', 'id-aliases.json'), 'utf8'));
  const removed = [
    'en:albert-einstein:phrase',
    'en:beyonce:phrase',
    'en:leonardo-da-vinci:phrase',
    'fr:claude-monet:noun',
    'fr:victor-hugo:phrase',
    'fr:moliere:noun',
    'fr:jeanne-d-arc:noun',
    'es:marie-curie:noun',
    'es:beyonce:noun',
    'it:galileo-galilei:noun',
    'it:umberto-eco:phrase',
    'pt:nelson-mandela:noun',
    'pt:leonardo-da-vinci:noun',
    'el:platonas:noun',
    'el:sokratis:noun',
  ];
  const live = new Set(entries.map(({ entry }) => entry.id));
  for (const id of removed) {
    assert.equal(live.has(id), false, `${id} must not be a live entry`);
    assert.equal(aliases[id], null, `${id} must have a null alias`);
  }
});

test('every alias target exists or records a removal', () => {
  const aliases = JSON.parse(fs.readFileSync(path.join(root, 'shared', 'id-aliases.json'), 'utf8'));
  const live = new Set(entries.map(({ entry }) => entry.id));
  for (const dir of ['functional-phrases', 'curriculum']) {
    const base = path.join(root, dir);
    if (!fs.existsSync(base)) continue;
    for (const file of walk(base)) {
      const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (!Array.isArray(parsed)) continue;
      for (const entry of parsed) {
        if (entry && typeof entry === 'object' && entry.id) live.add(entry.id);
      }
    }
  }
  const missing = Object.entries(aliases)
    .filter(([, target]) => target !== null && !live.has(target))
    .map(([id, target]) => `${id} -> ${target}`);
  assert.deepEqual(missing, []);
});

test('German nationality entries keep adjective and noun forms separate', () => {
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  const adjectives = [
    'de:franzoesisch:adjective',
    'de:italienisch:adjective',
    'de:spanisch:adjective',
    'de:russisch:adjective',
    'de:griechisch:adjective',
    'de:amerikanisch:adjective',
    'de:englisch:adjective',
    'de:kanadisch:adjective',
    'de:tuerkisch:adjective',
    'de:portugiesisch:adjective',
    'de:chinesisch:adjective',
    'de:japanisch:adjective',
    'de:indisch:adjective',
    'de:brasilianisch:adjective',
    'de:australisch:adjective',
  ];
  for (const id of adjectives) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.form, 'adjective');
    assert.equal(entry.word, entry.word.toLowerCase());
    assert.equal(entry.gender, undefined);
    assert.equal(entry.article, undefined);
  }
  const nouns = [
    ['de:franzose:noun', 'masculine', 'der', 'Franzosen'],
    ['de:franzoesin:noun', 'feminine', 'die', 'Französinnen'],
    ['de:italiener:noun', 'masculine', 'der', 'Italiener'],
    ['de:italienerin:noun', 'feminine', 'die', 'Italienerinnen'],
    ['de:spanier:noun', 'masculine', 'der', 'Spanier'],
    ['de:spanierin:noun', 'feminine', 'die', 'Spanierinnen'],
    ['de:russe:noun', 'masculine', 'der', 'Russen'],
    ['de:russin:noun', 'feminine', 'die', 'Russinnen'],
    ['de:grieche:noun', 'masculine', 'der', 'Griechen'],
    ['de:griechin:noun', 'feminine', 'die', 'Griechinnen'],
    ['de:amerikaner:noun', 'masculine', 'der', 'Amerikaner'],
    ['de:amerikanerin:noun', 'feminine', 'die', 'Amerikanerinnen'],
    ['de:englaender:noun', 'masculine', 'der', 'Engländer'],
    ['de:englaenderin:noun', 'feminine', 'die', 'Engländerinnen'],
    ['de:kanadier:noun', 'masculine', 'der', 'Kanadier'],
    ['de:kanadierin:noun', 'feminine', 'die', 'Kanadierinnen'],
    ['de:tuerke:noun', 'masculine', 'der', 'Türken'],
    ['de:tuerkin:noun', 'feminine', 'die', 'Türkinnen'],
    ['de:portugiese:noun', 'masculine', 'der', 'Portugiesen'],
    ['de:portugiesin:noun', 'feminine', 'die', 'Portugiesinnen'],
    ['de:chinese:noun', 'masculine', 'der', 'Chinesen'],
    ['de:chinesin:noun', 'feminine', 'die', 'Chinesinnen'],
    ['de:japaner:noun', 'masculine', 'der', 'Japaner'],
    ['de:japanerin:noun', 'feminine', 'die', 'Japanerinnen'],
    ['de:inder:noun', 'masculine', 'der', 'Inder'],
    ['de:inderin:noun', 'feminine', 'die', 'Inderinnen'],
    ['de:brasilianer:noun', 'masculine', 'der', 'Brasilianer'],
    ['de:brasilianerin:noun', 'feminine', 'die', 'Brasilianerinnen'],
    ['de:australier:noun', 'masculine', 'der', 'Australier'],
    ['de:australierin:noun', 'feminine', 'die', 'Australierinnen'],
  ];
  for (const [id, gender, article, plural] of nouns) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.form, 'noun');
    assert.equal(entry.gender, gender);
    assert.equal(entry.article, article);
    assert.equal(entry.plural_form, plural);
  }
});

test('German country exclude list covers the country entries', () => {
  const exclude = JSON.parse(fs.readFileSync(path.join(root, 'daily', 'de', 'calendar', 'exclude.json'), 'utf8')).noun;
  const expected = [
    'de:aegypten:noun',
    'de:armenien:noun',
    'de:australien:noun',
    'de:brasilien:noun',
    'de:china:noun',
    'de:deutschland:noun',
    'de:england:noun',
    'de:frankreich:noun',
    'de:georgien:noun',
    'de:griechenland:noun',
    'de:indien:noun',
    'de:italien:noun',
    'de:japan:noun',
    'de:kanada:noun',
    'de:mexiko:noun',
    'de:oesterreich:noun',
    'de:portugal:noun',
    'de:russland:noun',
    'de:schweiz:noun',
    'de:spanien:noun',
    'de:tuerkei:noun',
    'de:usa:noun',
    'de:polen:noun',
    'de:ukraine:noun',
    'de:irland:noun',
    'de:schweden:noun',
    'de:norwegen:noun',
    'de:daenemark:noun',
    'de:finnland:noun',
    'de:belgien:noun',
    'de:niederlande:noun',
  ];
  for (const id of expected) assert.ok(exclude[id], `${id} must be excluded from the German noun slot`);
});

test('Italian nationality nouns carry article, gender and plural', () => {
  const words = new Set([
    'tedesco', 'tedesca', 'spagnolo', 'spagnola', 'russo', 'russa',
    'greco', 'greca', 'americano', 'americana', 'messicano', 'messicana',
    'turco', 'turca', 'austriaco', 'austriaca', 'egiziano', 'egiziana',
    'brasiliano', 'brasiliana', 'britannico', 'britannica',
  ]);
  const nouns = entries.filter(({ entry }) =>
    entry.language === 'it' &&
    entry.theme === 'geography' &&
    entry.sub_theme === 'nationalities_languages' &&
    entry.form === 'noun' &&
    words.has(entry.word)
  );
  assert.equal(nouns.length, 22);
  for (const { entry } of nouns) {
    assert.ok(entry.article, `${entry.id} must have an article`);
    assert.ok(entry.gender, `${entry.id} must have a gender`);
    assert.ok(entry.plural_form, `${entry.id} must have a plural_form`);
    assert.equal(entry.pos, 'noun');
  }
});

test('French country entries carry the correct article and gender', () => {
  const expected = {
    'fr:france:noun': ['la', 'feminine'],
    'fr:italie:noun': ["l'", 'feminine'],
    'fr:russie:noun': ['la', 'feminine'],
    'fr:grece:noun': ['la', 'feminine'],
    'fr:allemagne:noun': ["l'", 'feminine'],
    'fr:espagne:noun': ["l'", 'feminine'],
    'fr:chine:noun': ['la', 'feminine'],
    'fr:coree-du-sud:noun': ['la', 'feminine'],
    'fr:suede:noun': ['la', 'feminine'],
    'fr:norvege:noun': ['la', 'feminine'],
    'fr:danemark:noun': ['le', 'masculine'],
    'fr:finlande:noun': ['la', 'feminine'],
    'fr:pologne:noun': ['la', 'feminine'],
    'fr:ukraine:noun': ["l'", 'feminine'],
    'fr:autriche:noun': ["l'", 'feminine'],
    'fr:suisse:noun': ['la', 'feminine'],
    'fr:belgique:noun': ['la', 'feminine'],
    'fr:japon:noun': ['le', 'masculine'],
    'fr:australie:noun': ["l'", 'feminine'],
    'fr:egypte:noun': ["l'", 'feminine'],
    'fr:inde:noun': ["l'", 'feminine'],
    'fr:portugal:noun': ['le', 'masculine'],
    'fr:etats-unis:noun': ['les', 'masculine'],
    'fr:thailande:noun': ['la', 'feminine'],
    'fr:pays-bas:noun': ['les', 'masculine'],
    'fr:irlande:noun': ["l'", 'feminine'],
    'fr:bresil:noun': ['le', 'masculine'],
    'fr:canada:noun': ['le', 'masculine'],
    'fr:mexique:noun': ['le', 'masculine'],
    'fr:turquie:noun': ['la', 'feminine'],
  };
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  for (const [id, [article, gender]] of Object.entries(expected)) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.article, article, `${id} article`);
    assert.equal(entry.gender, gender, `${id} gender`);
    const example = viewExamples(entry, entry.level)[0] || '';
    assert.ok(
      example.toLowerCase().startsWith(article.toLowerCase()),
      `${id} example must start with ${article}`,
    );
  }
});

test('Italian country entries carry the correct article and gender', () => {
  const expected = {
    'it:stati-uniti:noun': ['gli', 'masculine'],
    'it:giappone:noun': ['il', 'masculine'],
    'it:brasile:noun': ['il', 'masculine'],
    'it:egitto:noun': ["l'", 'masculine'],
    'it:messico:noun': ['il', 'masculine'],
    'it:argentina:noun': ["l'", 'feminine'],
    'it:peru:noun': ['il', 'masculine'],
    'it:portogallo:noun': ['il', 'masculine'],
    'it:svizzera:noun': ['la', 'feminine'],
    'it:belgio:noun': ['il', 'masculine'],
    'it:paesi-bassi:noun': ['i', 'masculine'],
    'it:svezia:noun': ['la', 'feminine'],
    'it:norvegia:noun': ['la', 'feminine'],
    'it:russia:noun': ['la', 'feminine'],
    'it:cina:noun': ['la', 'feminine'],
    'it:australia:noun': ["l'", 'feminine'],
    'it:india:noun': ["l'", 'feminine'],
    'it:francia:noun': ['la', 'feminine'],
    'it:grecia:noun': ['la', 'feminine'],
    'it:inghilterra:noun': ["l'", 'feminine'],
    'it:germania:noun': ['la', 'feminine'],
    'it:spagna:noun': ['la', 'feminine'],
    'it:canada:noun': ['il', 'masculine'],
    'it:turchia:noun': ['la', 'feminine'],
    'it:polonia:noun': ['la', 'feminine'],
    'it:ucraina:noun': ["l'", 'feminine'],
    'it:irlanda:noun': ["l'", 'feminine'],
    'it:danimarca:noun': ['la', 'feminine'],
    'it:finlandia:noun': ['la', 'feminine'],
    'it:austria:noun': ["l'", 'feminine'],
  };
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  for (const [id, [article, gender]] of Object.entries(expected)) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.article, article, `${id} article`);
    assert.equal(entry.gender, gender, `${id} gender`);
  }
});

test('Russian country entries carry the correct gender and theme', () => {
  const expected = {
    'ru:frantsiya:noun': 'feminine',
    'ru:italiya:noun': 'feminine',
    'ru:gretsiya:noun': 'feminine',
    'ru:angliya:noun': 'feminine',
    'ru:germaniya:noun': 'feminine',
    'ru:ispaniya:noun': 'feminine',
    'ru:kitai:noun': 'masculine',
    'ru:avstriya:noun': 'feminine',
    'ru:shveytsariya:noun': 'feminine',
    'ru:rossiya:noun': 'feminine',
    'ru:kanada:noun': 'feminine',
    'ru:meksika:noun': 'feminine',
    'ru:egipet:noun': 'masculine',
    'ru:turtsiya:noun': 'feminine',
    'ru:portugaliya:noun': 'feminine',
    'ru:armeniya:noun': 'feminine',
    'ru:gruziya:noun': 'feminine',
    'ru:avstraliya:noun': 'feminine',
    'ru:yaponiya:noun': 'feminine',
    'ru:braziliya:noun': 'feminine',
    'ru:indiya:noun': 'feminine',
    'ru:ssha:noun': 'plural',
    'ru:polsha:noun': 'feminine',
    'ru:ukraina:noun': 'feminine',
    'ru:irlandiya:noun': 'feminine',
    'ru:shvetsiya:noun': 'feminine',
    'ru:norvegiya:noun': 'feminine',
    'ru:daniya:noun': 'feminine',
    'ru:finlyandiya:noun': 'feminine',
    'ru:belgiya:noun': 'feminine',
    'ru:niderlandy:noun': 'plural',
  };
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  for (const [id, gender] of Object.entries(expected)) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.gender, gender, `${id} gender`);
    assert.equal(entry.theme, 'geography', `${id} theme`);
    assert.equal(entry.sub_theme, 'nationalities_languages', `${id} sub-theme`);
  }
});

test('Greek country entries carry the correct article, gender and theme', () => {
  const expected = {
    'el:gallia:noun': ['η', 'feminine'],
    'el:italia:noun': ['η', 'feminine'],
    'el:rosia:noun': ['η', 'feminine'],
    'el:ellada:noun': ['η', 'feminine'],
    'el:agglia:noun': ['η', 'feminine'],
    'el:germania:noun': ['η', 'feminine'],
    'el:ispania:noun': ['η', 'feminine'],
    'el:kina:noun': ['η', 'feminine'],
    'el:kypros:noun': ['η', 'feminine'],
    'el:kanadas:noun': ['ο', 'masculine'],
    'el:mexiko:noun': ['το', 'neuter'],
    'el:aigyptos:noun': ['η', 'feminine'],
    'el:toyrkia:noun': ['η', 'feminine'],
    'el:portogalia:noun': ['η', 'feminine'],
    'el:armenia:noun': ['η', 'feminine'],
    'el:georgia:noun': ['η', 'feminine'],
    'el:aystralia:noun': ['η', 'feminine'],
    'el:iaponia:noun': ['η', 'feminine'],
    'el:vrazilia:noun': ['η', 'feminine'],
    'el:india:noun': ['η', 'feminine'],
    'el:polonia:noun': ['η', 'feminine'],
    'el:oukrania:noun': ['η', 'feminine'],
    'el:irlandia:noun': ['η', 'feminine'],
    'el:souidia:noun': ['η', 'feminine'],
    'el:norvigia:noun': ['η', 'feminine'],
    'el:dania:noun': ['η', 'feminine'],
    'el:finlandia:noun': ['η', 'feminine'],
    'el:velgio:noun': ['το', 'neuter'],
    'el:ollandia:noun': ['η', 'feminine'],
  };
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  for (const [id, [article, gender]] of Object.entries(expected)) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.article, article, `${id} article`);
    assert.equal(entry.gender, gender, `${id} gender`);
    assert.equal(entry.theme, 'geography', `${id} theme`);
    assert.equal(entry.sub_theme, 'nationalities_languages', `${id} sub-theme`);
  }
});

test('Spanish country entries carry the correct article, gender and theme', () => {
  const expected = {
    'es:alemania:noun': ['la', 'feminine'],
    'es:canada:noun': ['el', 'masculine'],
    'es:mexico:noun': ['el', 'masculine'],
    'es:egipto:noun': ['el', 'masculine'],
    'es:turquia:noun': ['la', 'feminine'],
    'es:portugal:noun': ['el', 'masculine'],
    'es:armenia:noun': ['la', 'feminine'],
    'es:georgia:noun': ['la', 'feminine'],
    'es:australia:noun': ['la', 'feminine'],
    'es:austria:noun': ['la', 'feminine'],
    'es:belgica:noun': ['la', 'feminine'],
    'es:brasil:noun': ['el', 'masculine'],
    'es:china:noun': ['la', 'feminine'],
    'es:corea-del-sur:noun': ['la', 'feminine'],
    'es:dinamarca:noun': ['la', 'feminine'],
    'es:ee-uu:noun': ['los', 'masculine'],
    'es:espana:noun': ['la', 'feminine'],
    'es:finlandia:noun': ['la', 'feminine'],
    'es:francia:noun': ['la', 'feminine'],
    'es:grecia:noun': ['la', 'feminine'],
    'es:india:noun': ['la', 'feminine'],
    'es:irlanda:noun': ['la', 'feminine'],
    'es:italia:noun': ['la', 'feminine'],
    'es:japon:noun': ['el', 'masculine'],
    'es:noruega:noun': ['la', 'feminine'],
    'es:paises-bajos:noun': ['los', 'masculine'],
    'es:polonia:noun': ['la', 'feminine'],
    'es:rusia:noun': ['la', 'feminine'],
    'es:suecia:noun': ['la', 'feminine'],
    'es:suiza:noun': ['la', 'feminine'],
    'es:tailandia:noun': ['la', 'feminine'],
    'es:ucrania:noun': ['la', 'feminine'],
  };
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  for (const [id, [article, gender]] of Object.entries(expected)) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.article, article, `${id} article`);
    assert.equal(entry.gender, gender, `${id} gender`);
    assert.equal(entry.theme, 'geography', `${id} theme`);
    assert.equal(entry.sub_theme, 'nationalities_languages', `${id} sub-theme`);
  }
});

test('Portuguese country entries carry the correct article, gender and theme', () => {
  const expected = {
    'pt:alemanha:noun': ['a', 'feminine'],
    'pt:canada:noun': ['o', 'masculine'],
    'pt:mexico:noun': ['o', 'masculine'],
    'pt:egito:noun': ['o', 'masculine'],
    'pt:turquia:noun': ['a', 'feminine'],
    'pt:portugal:noun': ['o', 'masculine'],
    'pt:armenia:noun': ['a', 'feminine'],
    'pt:georgia:noun': ['a', 'feminine'],
    'pt:australia:noun': ['a', 'feminine'],
    'pt:austria:noun': ['a', 'feminine'],
    'pt:belgica:noun': ['a', 'feminine'],
    'pt:brasil:noun': ['o', 'masculine'],
    'pt:china:noun': ['a', 'feminine'],
    'pt:coreia-do-sul:noun': ['a', 'feminine'],
    'pt:dinamarca:noun': ['a', 'feminine'],
    'pt:espanha:noun': ['a', 'feminine'],
    'pt:eua:noun': ['os', 'masculine'],
    'pt:finlandia:noun': ['a', 'feminine'],
    'pt:franca:noun': ['a', 'feminine'],
    'pt:grecia:noun': ['a', 'feminine'],
    'pt:india:noun': ['a', 'feminine'],
    'pt:inglaterra:noun': ['a', 'feminine'],
    'pt:irlanda:noun': ['a', 'feminine'],
    'pt:italia:noun': ['a', 'feminine'],
    'pt:japao:noun': ['o', 'masculine'],
    'pt:noruega:noun': ['a', 'feminine'],
    'pt:paises-baixos:noun': ['os', 'masculine'],
    'pt:polonia:noun': ['a', 'feminine'],
    'pt:russia:noun': ['a', 'feminine'],
    'pt:suecia:noun': ['a', 'feminine'],
    'pt:suica:noun': ['a', 'feminine'],
    'pt:tailandia:noun': ['a', 'feminine'],
    'pt:ucrania:noun': ['a', 'feminine'],
  };
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  for (const [id, [article, gender]] of Object.entries(expected)) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.article, article, `${id} article`);
    assert.equal(entry.gender, gender, `${id} gender`);
    assert.equal(entry.theme, 'geography', `${id} theme`);
    assert.equal(entry.sub_theme, 'nationalities_languages', `${id} sub-theme`);
  }
});

test('English country entries are capitalised and live in the nationalities sub-theme', () => {
  const ids = [
    'en:england:noun', 'en:scotland:noun', 'en:wales:noun', 'en:ireland:noun',
    'en:france:noun', 'en:germany:noun', 'en:spain:noun', 'en:italy:noun',
    'en:portugal:noun', 'en:russia:noun', 'en:china:noun', 'en:japan:noun',
    'en:india:noun', 'en:canada:noun', 'en:mexico:noun', 'en:brazil:noun',
    'en:egypt:noun', 'en:australia:noun', 'en:britain:noun',
    'en:united-kingdom:noun', 'en:united-states:noun', 'en:poland:noun',
    'en:ukraine:noun', 'en:sweden:noun', 'en:norway:noun', 'en:denmark:noun',
    'en:finland:noun', 'en:belgium:noun', 'en:netherlands:noun',
  ];
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  for (const id of ids) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.theme, 'geography', `${id} theme`);
    assert.equal(entry.sub_theme, 'nationalities_languages', `${id} sub-theme`);
    assert.match(entry.word, /^[A-Z]/, `${id} word must start uppercase`);
  }
  assert.equal(byId.get('en:united-kingdom:noun').word, 'United Kingdom');
  assert.equal(byId.get('en:united-states:noun').word, 'United States');
});

test('Georgian country entries carry real examples and the nationalities theme', () => {
  const ids = [
    'ka:saprangeti:noun', 'ka:italia:noun', 'ka:ruseti:noun', 'ka:saberdzneti:noun',
    'ka:inglisi:noun', 'ka:espaneti:noun', 'ka:ashsh:noun', 'ka:poloneti:noun',
    'ka:ukraina:noun', 'ka:irlandia:noun', 'ka:shvedeti:noun', 'ka:norvegia:noun',
    'ka:dania:noun', 'ka:pineti:noun', 'ka:belgia:noun', 'ka:niderlandebi:noun',
  ];
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  for (const id of ids) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.theme, 'geography', `${id} theme`);
    assert.equal(entry.sub_theme, 'nationalities_languages', `${id} sub-theme`);
    assert.notEqual(entry.emoji, '✨', `${id} must use a country flag`);
    assert.ok(
      !viewExamples(entry, entry.level).some((example) => example.includes('გამოიყენება ყოველდღიურ საუბარში')),
      `${id} must not use the old template example`,
    );
  }
});

test('Armenian country entries carry the nationalities theme and a flag', () => {
  const ids = [
    'hy:lehastan:noun', 'hy:ukraina:noun', 'hy:irlandia:noun', 'hy:shvedia:noun',
    'hy:norvegia:noun', 'hy:dania:noun', 'hy:finlandia:noun', 'hy:belgia:noun',
    'hy:niderlandner:noun',
  ];
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  for (const id of ids) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.theme, 'geography', `${id} theme`);
    assert.equal(entry.sub_theme, 'nationalities_languages', `${id} sub-theme`);
    assert.notEqual(entry.emoji, '✨', `${id} must use a country flag`);
    assert.ok(viewExamples(entry, entry.level)[0].includes(entry.word), `${id} example must name the country`);
  }
});

test('Breton country entries carry the nationalities theme and non-demonyms are moved out', () => {
  const ids = [
    'br:polonia-1:noun', 'br:ukraina-1:noun', 'br:iwerzhon-1:noun', 'br:sveden-1:noun',
    'br:norvegia-1:noun', 'br:danmark-1:noun', 'br:finland-1:noun', 'br:belgia-1:noun',
    'br:izelvroiou-1:noun',
  ];
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  for (const id of ids) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.theme, 'geography', `${id} theme`);
    assert.equal(entry.sub_theme, 'nationalities_languages', `${id} sub-theme`);
    assert.notEqual(entry.emoji, '✨', `${id} must use a country flag`);
  }
  assert.equal(byId.get('br:diogel-1:adjective').theme, 'descriptors');
  assert.equal(byId.get('br:danjerus-1:adjective').theme, 'descriptors');
  assert.equal(byId.get('br:bevan-1:verb').theme, 'housing');
});

test('Tatar country entries use the nationalities theme and non-country nouns are moved out', () => {
  const countries = [
    'tt:germaniya:noun', 'tt:kanada:noun', 'tt:meksika:noun', 'tt:egipet:noun',
    'tt:torkiya:noun', 'tt:portugaliya:noun', 'tt:armeniya:noun', 'tt:gruziya:noun',
    'tt:frantsiya:noun', 'tt:italiya:noun', 'tt:rossiya:noun', 'tt:gretsiya:noun',
    'tt:angliya:noun', 'tt:ispaniya:noun', 'tt:aksh:noun',
  ];
  const moved = {
    'tt:oi:noun': ['housing', 'building_types'],
    'tt:shahar:noun': ['geography', 'general'],
    'tt:maktap:noun': ['education', 'general'],
    'tt:kibet:noun': ['shopping', 'general'],
    'tt:mashina:noun': ['transport', 'general'],
    'tt:poezd:noun': ['transport', 'general'],
    'tt:sayakhat:noun': ['travel', 'general'],
    'tt:bakcha:noun': ['leisure', 'general'],
    'tt:avtobus:noun': ['transport', 'general'],
  };
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  for (const id of countries) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.theme, 'geography', `${id} theme`);
    assert.equal(entry.sub_theme, 'nationalities_languages', `${id} sub-theme`);
    assert.notEqual(entry.emoji, '✨', `${id} must use a country flag`);
  }
  for (const [id, [theme, subTheme]] of Object.entries(moved)) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.theme, theme, `${id} theme`);
    assert.equal(entry.sub_theme, subTheme, `${id} sub-theme`);
    assert.ok(entry.transliteration, `${id} transliteration must be filled`);
  }
});

test('Tatar learner-facing text is monolingual', () => {
  const latin = /[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/;
  const russianMarkers = new Set(`
    близкий тот эта этот эти что чтобы который которая которое которые его её их
    она они оно был была было были будет будут быть является состоит имеет
    находится называется обозначает означает действие состояние качество человек
    место время очень только тоже также там тут здесь сейчас потом всегда никогда
    можно нужно надо есть нет для или но как так это не на по за из от до при
    про через между над под перед около после если уже ещё наш ваша ваше ваши мой
    моя моё мои твой твоя твоё твои свой своя своё свои где когда почему потому
  `.trim().split(/\s+/));
  const bad = [];
  for (const { entry } of entries) {
    if (entry.language !== 'tt') continue;
    for (const field of ['definitions', 'examples', 'sense_label', 'usage_note', 'regional_notes']) {
      const value = entry[field];
      if (value === undefined) continue;
      const values = Array.isArray(value) ? value : typeof value === 'object' ? Object.values(value) : [value];
      for (const text of values) {
        if (typeof text !== 'string') continue;
        if (latin.test(text)) bad.push(`${entry.id} ${field}: Latin text: ${text}`);
        const tokens = text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
        const hits = tokens.filter((token) => russianMarkers.has(token));
        if (hits.length) bad.push(`${entry.id} ${field}: Russian ${hits.join(', ')}: ${text}`);
      }
    }
    for (const field of ['antonym_ids', 'unresolved_antonyms']) {
      if (Array.isArray(entry[field]) && entry[field].includes('no_antonym')) {
        bad.push(`${entry.id}: ${field} must not contain the no_antonym sentinel`);
      }
    }
  }
  assert.deepEqual(bad, []);
});

test('synonyms and antonyms are split into entry ids and unresolved terms', () => {
  const ids = new Set(entries.map(({ entry }) => entry.id));
  const bad = [];
  for (const { entry } of entries) {
    for (const field of ['synonyms', 'antonyms']) {
      if (Object.prototype.hasOwnProperty.call(entry, field)) bad.push(`${entry.id}: old field ${field} still exists`);
    }
    for (const field of ['synonym_ids', 'antonym_ids']) {
      for (const id of Array.isArray(entry[field]) ? entry[field] : []) {
        if (!ids.has(id)) bad.push(`${entry.id}: ${field} references missing id ${id}`);
      }
    }
    for (const field of ['unresolved_synonyms', 'unresolved_antonyms']) {
      for (const value of Array.isArray(entry[field]) ? entry[field] : []) {
        if (typeof value !== 'string' || !value.trim()) bad.push(`${entry.id}: ${field} has an empty term`);
      }
    }
    const hasAntonyms = (entry.antonym_ids || []).length || (entry.unresolved_antonyms || []).length;
    if (hasAntonyms && entry.no_antonym === true) bad.push(`${entry.id}: no_antonym survives alongside an antonym list`);
  }
  assert.deepEqual(bad, []);
});

test('Tatar entries carry an ASCII Latin transliteration', () => {
  const bad = [];
  for (const { entry } of entries) {
    if (entry.language !== 'tt') continue;
    if (!entry.transliteration) {
      bad.push(`${entry.id}: missing transliteration`);
    } else if (!/^[A-Za-z -]+$/.test(entry.transliteration)) {
      bad.push(`${entry.id}: transliteration is not ASCII Latin: ${entry.transliteration}`);
    }
  }
  assert.deepEqual(bad, []);
});

test('Chuvash nature nouns use the right themes and nationality adjectives have transcriptions', () => {
  const moved = {
    'cv:pakhcha:noun': ['housing', 'daily_life'],
    'cv:iyvac:noun': ['nature', 'plants_trees'],
    'cv:chechek:noun': ['nature', 'plants_trees'],
    'cv:kurak:noun': ['nature', 'plants_trees'],
    'cv:varman:noun': ['geography', 'landscape_features'],
    'cv:pelet:noun': ['weather', 'general'],
    'cv:uiakh:noun': ['nature', 'general'],
    'cv:caltar:noun': ['nature', 'general'],
    'cv:cantalak:noun': ['weather', 'general'],
    'cv:syvlash:noun': ['nature', 'general'],
    'cv:par:noun': ['weather', 'general'],
    'cv:yukhanshyv:noun': ['geography', 'landscape_features'],
    'cv:kule:noun': ['geography', 'landscape_features'],
    'cv:yaprakh:noun': ['nature', 'plants_trees'],
    'cv:varmanlakh:noun': ['nature', 'plants_trees'],
    'cv:kampa:noun': ['nature', 'plants_trees'],
  };
  const adjectives = [
    'cv:chavash:adjective', 'cv:vyras:adjective', 'cv:tutar:adjective',
    'cv:mari:adjective', 'cv:mordva:adjective', 'cv:bashkir:adjective',
  ];
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  for (const [id, [theme, subTheme]] of Object.entries(moved)) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.theme, theme, `${id} theme`);
    assert.equal(entry.sub_theme, subTheme, `${id} sub-theme`);
  }
  for (const id of adjectives) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.ok(entry.transcription || entry.transliteration, `${id} transcription or transliteration must be filled`);
  }
});

test('Bashkir countries and nationality adjectives use the nationalities theme', () => {
  const countries = [
    'ba:polsha:noun', 'ba:ukraina:noun', 'ba:irlandiya:noun', 'ba:shvetsiya:noun',
    'ba:norvegiya:noun', 'ba:daniya:noun', 'ba:finlandiya:noun', 'ba:belgiya:noun',
    'ba:niderlandlar:noun',
  ];
  const adjectives = [
    'ba:polyak:adjective', 'ba:ukrain:adjective', 'ba:irland:adjective',
    'ba:shved:adjective', 'ba:norveg:adjective', 'ba:fin:adjective', 'ba:golland:adjective',
  ];
  const byId = new Map(entries.map(({ entry }) => [entry.id, entry]));
  for (const id of [...countries, ...adjectives]) {
    const entry = byId.get(id);
    assert.ok(entry, `${id} must exist`);
    assert.equal(entry.theme, 'geography', `${id} theme`);
    assert.equal(entry.sub_theme, 'nationalities_languages', `${id} sub-theme`);
    assert.ok(entry.transcription || entry.transliteration, `${id} pronunciation must be filled`);
  }
  for (const id of countries) {
    assert.notEqual(byId.get(id).emoji, '✨', `${id} must use a country flag`);
  }
  assert.equal(byId.get('ba:koyash:noun').theme, 'nature');
  assert.equal(byId.get('ba:yamgyr:noun').theme, 'weather');
});

test('Bashkir transliteration uses one Latin convention', () => {
  const bad = [];
  for (const { entry } of entries) {
    if (entry.language !== 'ba' || !entry.transliteration) continue;
    const value = entry.transliteration;
    const word = entry.word.toLowerCase();
    if (/[ðś]/.test(value) || /š(?!č)/.test(value)) bad.push(`${entry.id}: legacy variant in ${value}`);
    if (value.includes('ch')) bad.push(`${entry.id}: ch in ${value}`);
    if (value.includes('zh')) bad.push(`${entry.id}: zh in ${value}`);
    if (value.includes('kh')) bad.push(`${entry.id}: kh in ${value}`);
    if (value.includes('sh')) bad.push(`${entry.id}: sh in ${value}`);
    if (/[aeiouäöüı]u/.test(value)) bad.push(`${entry.id}: u after a vowel in ${value}`);
  }
  assert.deepEqual(bad, []);
});
