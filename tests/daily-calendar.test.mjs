/**
 * Daily calendar tests
 * --------------------
 * daily/<lang>/calendar/<slot>/YYYY-MM.json is generated and published, so these tests guard the
 * properties clients rely on: complete months, eligible picks, fresh cards, no duplicate card on a
 * day, and the repeat window. They also pin the eligibility rules that keep names, inflected forms
 * and compound-only examples out of the word slots.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lib = require(path.join(ROOT, 'scripts', 'lib', 'daily-calendar.cjs'));
const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'daily', 'calendar-config.json'), 'utf8'));
const TODAY = new Date().toISOString().slice(0, 10);

const calendarFiles = [];
for (const lang of fs.readdirSync(path.join(ROOT, 'daily'))) {
  const dir = path.join(ROOT, 'daily', lang, 'calendar');
  if (!fs.existsSync(dir)) continue;
  for (const slot of fs.readdirSync(dir)) {
    const slotDir = path.join(dir, slot);
    if (!fs.statSync(slotDir).isDirectory()) continue;
    for (const file of fs.readdirSync(slotDir).filter((f) => /^\d{4}-\d{2}\.json$/.test(f))) {
      calendarFiles.push({ lang, slot, month: file.slice(0, 7), file: path.join(slotDir, file) });
    }
  }
}

const poolCache = {};
function poolsFor(slot, lang) {
  const key = `${slot}/${lang}`;
  if (!poolCache[key]) poolCache[key] = lib.buildPools(slot, lang, (config[slot] && config[slot].minPool) || 1);
  return poolCache[key];
}
const daysOfMonth = (month) => {
  const [y, m] = month.split('-').map(Number);
  const n = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return Array.from({ length: n }, (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`);
};

test('word pools reject proper names, inflected forms and compound-only examples', () => {
  const ids = new Set(Object.values(poolsFor('word', 'en').pools).flat().map((e) => e.id));
  assert.equal(ids.has('en:india:noun'), false, 'proper name');
  assert.equal(ids.has('en:drank:noun'), false, 'past tense labelled as a noun');
  assert.equal(ids.has('en:eaten:noun'), false, 'past participle labelled as a noun');
  assert.equal(ids.has('en:bound:adjective'), false, 'example only contains "northbound"');
  assert.equal(ids.has('en:hour:noun'), true, 'ordinary noun stays');
});

test('city names are rejected by the dictionary policy, country names are not', () => {
  const entry = (id, word, language, definition, form = 'noun') => ({
    id, word, language, form,
    level: 'A1',
    introduced_at: 'A1',
    cefr_views: { A1: { definitions: [definition] } },
  });
  assert.equal(lib.isCityName(entry('en:paris:noun', 'Paris', 'en', 'The capital city of France.')), true, 'English city');
  assert.equal(lib.isCityName(entry('de:berlin:noun', 'Berlin', 'de', 'Die Bundeshauptstadt und größte Stadt von Deutschland.')), true, 'German city');
  assert.equal(lib.isCityName(entry('pt:praga:noun', 'Praga', 'pt', 'capital da República Checa')), true, 'city whose definition names a country');
  assert.equal(lib.isCityName(entry('ba:kazan:noun', 'Казан', 'ba', 'Волга ярында урынлашҡан тарихи ҙур ҡала.')), true, 'Bashkir city');
  assert.equal(lib.isCityName(entry('ka:parizi:noun', 'პარიზი', 'ka', 'საფრანგეთის დედაქალაქი.')), true, 'Georgian city');
  assert.equal(lib.isCityName(entry('ka:toronto:noun', 'ტორონტო', 'ka', 'კანადის უდიდესი ქალაქი ონტარიოს ტბის პირას.')), true, 'Georgian city without a capital clause');
  assert.equal(lib.isCityName(entry('ka:ashsh:noun', 'აშშ', 'ka', 'ჩრდილოეთ ამერიკის ქვეყანა, დედაქალაქი — ვაშინგტონი.')), false, 'Georgian country');
  assert.equal(lib.isCityName(entry('ka:kalaki:noun', 'ქალაქი', 'ka', 'დიდი დასახლებული პუნქტი.')), false, 'Georgian common noun city');
  assert.equal(lib.isCityName(entry('ka:mdzgoli:noun', 'მძღოლი', 'ka', 'ტრანსპორტის მართვის სპეციალისტი.')), false, 'Georgian word containing პორტი');
  assert.equal(lib.isCityName(entry('ka:csx0d4:noun', 'კვარტალი', 'ka', 'ქალაქის ნაწილი.')), false, 'Georgian word containing ქალაქი');
  assert.equal(lib.isCityName(entry('en:japan:noun', 'Japan', 'en', 'an island country in East Asia')), false, 'country');
  assert.equal(lib.isCityName(entry('de:deutschland:noun', 'Deutschland', 'de', 'Ein Bundesstaat in Mitteleuropa mit der Hauptstadt Berlin.')), false, 'German country');
  assert.equal(lib.isCityName(entry('pt:austria:noun', 'Áustria', 'pt', 'País da Europa Central cuja capital é Viena')), false, 'country that names its capital');
  assert.equal(lib.isCityName(entry('ba:aksh:noun', 'АКШ', 'ba', 'Төньяҡ Америкала урынлашҡан дәүләт, баш ҡалаһы — Вашингтон.')), false, 'country with capital clause');
  assert.equal(lib.isCityName(entry('en:i-live-in:phrase', 'I live in', 'en', 'stating the city or house where you reside', 'phrase')), false, 'English phrase');
  assert.equal(lib.isCityName(entry('de:park:noun', 'Park', 'de', 'Grüne Grünanlage in der Stadt.')), false, 'German common noun');
  assert.equal(lib.isCityName(entry('de:stadt:noun', 'Stadt', 'de', 'Große Siedlung mit vielen Gebäude.')), false, 'German common noun Stadt');
  assert.equal(lib.isCityName(entry('de:metropole:noun', 'Metropole', 'de', 'Eine Metropole ist eine große Stadt.')), false, 'German common noun Metropole');
});

test('every calendar file has a matching header and every day of its month', () => {
  for (const { lang, slot, month, file } of calendarFiles) {
    const cal = JSON.parse(fs.readFileSync(file, 'utf8'));
    assert.deepEqual(
      { lang: cal.lang, slot: cal.slot, month: cal.month },
      { lang, slot, month },
      `${lang}/${slot}/${month}: header`
    );
    assert.deepEqual(Object.keys(cal.days).sort(), daysOfMonth(month).sort(), `${lang}/${slot}/${month}: complete month`);
  }
});

test('cards are fresh, eligible, complete and never repeated on the same day', () => {
  for (const { lang, slot, month, file } of calendarFiles) {
    const cal = JSON.parse(fs.readFileSync(file, 'utf8'));
    const { pools, byId } = poolsFor(slot, lang);
    const spec = lib.SLOTS[slot];
    const overrides = lib.readJson(path.join(ROOT, 'daily', lang, 'calendar', 'overrides.json'), {})[slot] || {};
    for (const [date, day] of Object.entries(cal.days)) {
      const seen = new Set();
      for (const [level, card] of Object.entries(day)) {
        const where = `${lang}/${slot}/${month} ${date} ${level}`;
        for (const field of ['id', 'word', 'definition', 'example']) assert.ok(card[field], `${where}: ${field}`);
        assert.equal(seen.has(card.id), false, `${where}: duplicate card on one day`);
        seen.add(card.id);
        const entry = byId[card.id];
        assert.ok(entry, `${where}: entry exists`);
        assert.deepEqual(card, lib.cardFor(spec, entry, level, lang), `${where}: card matches the dictionary`);
        const overridden = (overrides[date] || {})[level] === card.id;
        if (!overridden) {
          assert.ok((pools[level] || []).some((e) => e.id === card.id), `${where}: pick is in the eligible pool`);
        }
      }
    }
  }
});

test('a pick does not return inside min(90, pool/2) days at a level', () => {
  const seen = {};
  for (const { lang, slot, month, file } of calendarFiles) {
    const cal = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const [date, day] of Object.entries(cal.days)) {
      if (date < TODAY) continue;
      for (const [level, card] of Object.entries(day)) {
        (seen[`${slot}/${lang}/${level}`] = seen[`${slot}/${lang}/${level}`] || []).push({ date, id: card.id });
      }
    }
  }
  for (const [key, picks] of Object.entries(seen)) {
    const [slot, lang, level] = key.split('/');
    const pool = poolsFor(slot, lang).pools[level];
    if (!pool) continue;
    const window = Math.min(90, Math.floor(pool.length / 2));
    const last = {};
    picks.sort((a, b) => (a.date < b.date ? -1 : 1));
    for (const { date, id } of picks) {
      if (last[id]) {
        const gap = (Date.parse(date) - Date.parse(last[id])) / 86400000;
        assert.ok(gap >= window, `${key} ${id} repeats after ${gap} days (window ${window})`);
      }
      last[id] = date;
    }
  }
});

test('beginner word cards carry an emoji and every pronunciation is IPA or a Latin transliteration', () => {
  for (const { lang, slot, month, file } of calendarFiles) {
    if (!['word', 'noun', 'adjective', 'phrasal-verb', 'verb'].includes(slot)) continue;
    const cal = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const [date, day] of Object.entries(cal.days)) {
      for (const [level, card] of Object.entries(day)) {
        if (level === 'A1' || level === 'A2') {
          assert.ok(card.emoji, `${lang}/${slot}/${month} ${date} ${level} (${card.word}): emoji`);
        }
        if (card.transcription) {
          if (/^\/.+\/$/.test(card.transcription)) continue;
          assert.ok(['el', 'ka'].includes(lang), `${lang}/${slot} ${card.word}: only Greek and Georgian may use a transliteration here`);
          assert.doesNotMatch(card.transcription, /[\u0370-\u03FF\u1F00-\u1FFF]/, `${lang}/${slot} ${card.word}: transliteration must be Latin script`);
        }
      }
    }
  }
});

test('verb and verb-prep cards state their level and review status', () => {
  for (const { lang, slot, month, file } of calendarFiles) {
    if (slot !== 'verb' && slot !== 'verb-prep') continue;
    const cal = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const [date, day] of Object.entries(cal.days)) {
      for (const [level, card] of Object.entries(day)) {
        const where = `${lang}/${slot}/${month} ${date} ${level}`;
        assert.equal(card.slot_level, level, `${where}: slot_level`);
        assert.equal(typeof card.review, 'boolean', `${where}: review`);
        if (slot === 'verb-prep') {
          assert.ok(card.preposition, `${where}: preposition`);
          assert.ok(card.pattern, `${where}: pattern`);
        }
      }
    }
  }
});

test('verb cards are never lower-level review cards', () => {
  for (const { lang, slot, month, file } of calendarFiles) {
    if (slot !== 'verb' && slot !== 'verb-prep') continue;
    const cal = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const [date, day] of Object.entries(cal.days)) {
      for (const [level, card] of Object.entries(day)) {
        const where = `${lang}/${slot}/${month} ${date} ${level}`;
        assert.equal(card.level, level, `${where} (${card.word}): card must be its own level`);
        assert.equal(card.review, false, `${where} (${card.word}): card must not be a review card`);
      }
    }
  }
});

test('verb pools contain only own-level entries', () => {
  for (const [slot, { languages }] of Object.entries(config)) {
    if (slot !== 'verb' && slot !== 'verb-prep') continue;
    for (const lang of languages) {
      const { pools } = poolsFor(slot, lang);
      for (const level of Object.keys(pools)) {
        for (const entry of pools[level] || []) {
          assert.equal(String(entry.level).toUpperCase(), level, `${slot}/${lang}/${level}: ${entry.id}`);
        }
      }
    }
  }
});

test('every configured slot and language is published for the current month', () => {
  const month = TODAY.slice(0, 7);
  for (const [slot, { languages }] of Object.entries(config)) {
    for (const lang of languages) {
      const file = path.join(ROOT, 'daily', lang, 'calendar', slot, `${month}.json`);
      assert.ok(fs.existsSync(file), `${slot}/${lang}/${month} exists`);
      const cal = JSON.parse(fs.readFileSync(file, 'utf8'));
      assert.ok(Object.keys(cal.days[`${month}-01`] || {}).length > 0, `${slot}/${lang}: cards on the first of the month`);
    }
  }
});

test('the daily manifest links every calendar to its owner and render host', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'daily', 'manifest.json'), 'utf8'));
  assert.equal(manifest.owner, 'COSYdictionary', 'manifest owner');
  assert.equal(manifest.repository, 'https://github.com/cosylanguages/COSYdictionary', 'manifest repository');
  assert.equal(manifest.site, 'https://cosylanguages.github.io/COSYdictionary/', 'manifest site');
  const byId = Object.fromEntries(manifest.elements.map((e) => [e.id, e]));
  assert.deepEqual(Object.keys(byId).sort(), Object.keys(config).sort(), 'one element per configured slot');
  const expectedHost = {
    word: 'COSYdictionary', noun: 'COSYdictionary', adjective: 'COSYdictionary', idiom: 'COSYdictionary',
    verb: 'COSYtools', 'verb-prep': 'COSYtools', 'phrasal-verb': 'COSYtools'
  };
  const month = TODAY.slice(0, 7);
  for (const [slot, { languages }] of Object.entries(config)) {
    const e = byId[slot];
    assert.equal(e.mode, 'calendar', `${slot}: mode`);
    assert.equal(e.owner, 'COSYdictionary', `${slot}: owner`);
    assert.equal(e.url, `https://cosylanguages.github.io/COSYdictionary/daily/{lang}/calendar/${slot}/{month}.json`, `${slot}: url template`);
    assert.equal(e.render.host, expectedHost[slot], `${slot}: render host`);
    const union = new Set();
    for (const lang of languages) {
      const dir = path.join(ROOT, 'daily', lang, 'calendar', slot);
      const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /^\d{4}-\d{2}\.json$/.test(f)) : [];
      assert.equal(e.languages.includes(lang), files.length > 0, `${slot}/${lang}: manifest language list`);
      if (!files.length) continue;
      const file = path.join(dir, `${month}.json`);
      assert.ok(fs.existsSync(file), `${slot}/${lang}/${month}: manifest url target exists`);
      const cal = JSON.parse(fs.readFileSync(file, 'utf8'));
      for (const level of Object.keys(cal.days[`${month}-01`] || {})) {
        assert.ok(e.levels.includes(level), `${slot}/${lang}: level ${level} is listed in the manifest`);
        union.add(level);
      }
    }
    assert.ok(e.levels.length > 0, `${slot}: manifest lists levels`);
    assert.ok(union.size > 0, `${slot}: calendars publish levels`);
  }
});

test('the daily manifest is up to date with the calendars', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'daily', 'manifest.json'), 'utf8'));
  assert.deepEqual(manifest, lib.buildManifest(config), 'run npm run build:daily to refresh daily/manifest.json');
});

test('the legacy idiom index counts match the idiom files', () => {
  const index = JSON.parse(fs.readFileSync(path.join(ROOT, 'daily', 'index.json'), 'utf8'));
  assert.equal(index.owner, 'COSYdictionary', 'index owner');
  assert.equal(index.repository, 'https://github.com/cosylanguages/COSYdictionary', 'index repository');
  assert.equal(index.manifest, 'manifest.json', 'index manifest');
  assert.ok(fs.existsSync(path.join(ROOT, 'daily', index.manifest)), 'index manifest exists');
  for (const [lang, counts] of Object.entries(index.counts)) {
    const file = path.join(ROOT, 'daily', lang, 'idioms.json');
    const idioms = JSON.parse(fs.readFileSync(file, 'utf8'));
    assert.equal(counts.idioms, idioms.length, `${lang}: idiom count`);
    assert.equal(counts.total, idioms.length, `${lang}: total`);
  }
  assert.deepEqual(index.languages.sort(), Object.keys(index.counts).sort(), 'language list matches counts');
});
