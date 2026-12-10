import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'shared/top10-verbs.json'), 'utf8'));

const LABELS = {
  en: ['I', 'you', 'he / she / it', 'we', 'you (plural)', 'they'],
  fr: ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'],
  it: ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'],
  de: ['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie'],
  ru: ['я', 'ты', 'он / она / оно', 'мы', 'вы', 'они'],
  el: ['εγώ', 'εσύ', 'αυτός / αυτή / αυτό', 'εμείς', 'εσείς', 'αυτοί / αυτές / αυτά'],
  es: ['yo', 'tú', 'él / ella / usted', 'nosotros / nosotras', 'vosotros / vosotras', 'ellos / ellas / ustedes'],
  pt: ['eu', 'tu', 'ele / ela / você', 'nós', 'vós', 'eles / elas / vocês'],
  hy: ['ես', 'դու', 'նա', 'մենք', 'դուք', 'նրանք'],
  ka: ['მე', 'შენ', 'ის', 'ჩვენ', 'თქვენ', 'ისინი'],
  ba: ['мин', 'син', 'ул', 'беҙ', 'һеҙ', 'улар'],
  br: ['me', 'te', 'eñ / hi', 'ni', "c'hwi", 'int'],
  cv: ['эпӗ', 'эсӗ', 'вӑл', 'эпир', 'эсир', 'вӗсем'],
  tt: ['мин', 'син', 'ул', 'без', 'сез', 'алар'],
};

// πρέπει is impersonal and has no first/second-person forms.
const THIRD_PERSON_ONLY = new Set(['must_haveto/el']);

const SCRIPT = {
  latin: /[A-Za-zÀ-ÖØ-öø-ÿĀ-žŒœ]/,
  cyrillic: /[\u0400-\u04ff]/,
  greek: /[\u0370-\u03ff]/,
  armenian: /[\u0530-\u058f]/,
  georgian: /[\u10a0-\u10ff]/,
};

const ALLOWED_SCRIPT = {
  en: 'latin', fr: 'latin', it: 'latin', de: 'latin', es: 'latin', pt: 'latin', br: 'latin',
  ru: 'cyrillic', ba: 'cyrillic', tt: 'cyrillic', cv: 'cyrillic',
  el: 'greek', hy: 'armenian', ka: 'georgian',
};

function assertMonolingual(lang, text, where) {
  const allowed = SCRIPT[ALLOWED_SCRIPT[lang]];
  const foreign = Object.entries(SCRIPT)
    .filter(([name]) => name !== ALLOWED_SCRIPT[lang])
    .filter(([, pattern]) => pattern.test(text));
  assert.equal(foreign.length, 0, `${where} must use only ${ALLOWED_SCRIPT[lang]} script, got ${JSON.stringify(text)} (${foreign.map(([name]) => name).join(', ')})`);
  assert.ok(!/[A-Za-z]/.test(text) || ALLOWED_SCRIPT[lang] === 'latin', `${where} must not mix Latin text into ${lang}: ${JSON.stringify(text)}`);
  assert.ok(allowed);
}

test('core verb tables cover every concept and language with the expected person labels', () => {
  assert.equal(DATA.length, 40, '40 core verb concepts');
  assert.equal(new Set(DATA.map((entry) => entry.id)).size, DATA.length, 'concept ids are unique');
  for (const entry of DATA) {
    assert.deepEqual(Object.keys(entry.languages).sort(), Object.keys(LABELS).sort(), `${entry.id} has all 14 languages`);
    for (const [lang, info] of Object.entries(entry.languages)) {
      const table = info.conjugation;
      assert.ok(table && typeof table === 'object', `${entry.id}/${lang} has a conjugation table`);
      const expectedLabels = THIRD_PERSON_ONLY.has(`${entry.id}/${lang}`) ? [LABELS[lang][2]] : LABELS[lang];
      assert.deepEqual(Object.keys(table), expectedLabels, `${entry.id}/${lang} has the expected person labels`);
      for (const [person, form] of Object.entries(table)) {
        assert.equal(typeof form, 'string', `${entry.id}/${lang}/${person} is a string`);
        assert.ok(form.trim().length > 0, `${entry.id}/${lang}/${person} is not empty`);
        assert.ok(!form.trim().startsWith('-'), `${entry.id}/${lang}/${person} is a full form, not an affix template`);
        assert.ok(!form.includes('нуль'), `${entry.id}/${lang}/${person} is a full form, not a suffix note`);
        assertMonolingual(lang, form, `${entry.id}/${lang}/${person}`);
      }
      for (const key of Object.keys(table)) assertMonolingual(lang, key, `${entry.id}/${lang} label`);
      assertMonolingual(lang, info.infinitive, `${entry.id}/${lang} infinitive`);
      if (info.notes) assertMonolingual(lang, info.notes, `${entry.id}/${lang} notes`);
    }
  }
});

test('the tables use complete forms for the two-lemma get entries', () => {
  const byId = new Map(DATA.map((entry) => [entry.id, entry]));
  for (const [id, langs] of Object.entries({ get: ['fr', 'it', 'de', 'el', 'es', 'pt'], get_part3: ['fr', 'es', 'pt', 'ru'] })) {
    for (const lang of langs) {
      const table = byId.get(id).languages[lang].conjugation;
      for (const [person, form] of Object.entries(table)) {
        assert.ok(form.includes('/'), `${id}/${lang}/${person} includes both lemmas: ${form}`);
      }
    }
  }
});

test('known table corrections stay fixed', () => {
  const byId = new Map(DATA.map((entry) => [entry.id, entry]));
  assert.equal(byId.get('play').languages.pt.conjugation['eles / elas / vocês'], 'jogam / tocam');
  assert.match(byId.get('know').languages.hy.infinitive, /^իմանալ/);
  assert.equal(byId.get('disagree').languages.cv.infinitive, 'килӗшмес');
  assert.match(byId.get('get_part3').languages.it.conjugation.voi, /ottenete/);
  assert.equal(byId.get('be').languages.ba.conjugation['мин'], 'буламын');
  assert.equal(byId.get('be').languages.tt.conjugation['мин'], 'булам');
  assert.equal(byId.get('be').languages.cv.conjugation['эпӗ'], 'пулатӑп');
  assert.equal(byId.get('do_make').languages.cv.conjugation['эпӗ'], 'тӑватӑп');
  assert.equal(byId.get('forget').languages.cv.conjugation['эпӗ'], 'манатӑп');
  assert.equal(byId.get('drink').languages.ba.conjugation['мин'], 'эсәм');
  assert.equal(byId.get('feel').languages.ba.conjugation['беҙ'], 'тойобоҙ');
  assert.equal(byId.get('eat').languages.tt.conjugation['мин'], 'ашам');
  assert.equal(byId.get('wait').languages.ba.conjugation['мин'], 'көтәм');
  assert.equal(byId.get('agree').languages.ba.infinitive, 'килешеү');
  assert.equal(byId.get('can').languages.hy.conjugation['ես'], 'կարողանում եմ');
  assert.equal(byId.get('like').languages.br.notes, 'Karet.');
  assert.equal(byId.get('listen_hear').languages.br.infinitive, 'selaou / klevout');
  assert.equal(byId.get('listen_hear').languages.br.conjugation.me, 'a selaou / a glev');
});

test('the core verb page does not render English glosses in language cards', () => {
  const html = fs.readFileSync(path.join(ROOT, 'top10-verbs.html'), 'utf8');
  assert.ok(!/class="verb-title"[^\n]*english_title/.test(html), 'the card heading is the selected language infinitive, not the English title');
  assert.ok(!html.includes("infinitive: 'N/A'"), 'no English fallback infinitive');
  assert.ok(!html.includes("'No notes'"), 'no English fallback notes');
  assert.ok(!html.includes("'Standard present simple conjugation.'"), 'no English fallback note');
  assert.ok(!html.includes('<th>Pronoun</th>'), 'no English pronoun header');
  assert.ok(!html.includes('<th>Present Form</th>'), 'no English present-form header');
  assert.ok(!html.includes('Part ${escapeHtml(v.part)}'), 'no English part label in the card');
});
