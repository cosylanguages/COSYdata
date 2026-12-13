#!/usr/bin/env node
/*
 * Report-only audit for the content rules that are not yet part of `validate`:
 *
 *   1. A definition must not contain its own headword.
 *   2. Definitions and examples must be monolingual (same language as the entry).
 *   3. Definitions and examples should be understandable at the entry's CEFR level.
 *
 * The CEFR check is a heuristic, not a gate. It uses the dictionary itself as the
 * lexicon: content words in a definition/example are looked up in the same language
 * and compared with the entry's level. Unknown words are reported separately because
 * they usually mean the language coverage is incomplete, not that the sentence is bad.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { readEntries, LEVELS } = require('./lib/vocabulary-scan.cjs');

const rootDir = path.resolve(__dirname, '..');
const reportPath = path.join(rootDir, 'reports', 'content-rules.md');
const jsonPath = path.join(rootDir, 'reports', 'content-rules.json');
const conjugationPath = path.join(rootDir, 'shared', 'conjugation-registry.json');

const LEVEL_VALUE = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
const LEVEL_NAME = { 1: 'A1', 2: 'A2', 3: 'B1', 4: 'B2', 5: 'C1', 6: 'C2' };

const SCRIPT_PATTERNS = {
  latin: /[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/,
  cyrillic: /[\u0400-\u04FF]/,
  greek: /[\u0370-\u03FF\u1F00-\u1FFF]/,
  armenian: /[\u0530-\u058F]/,
  georgian: /[\u10A0-\u10FF\u2D00-\u2D2F]/,
};

// Chuvash Cyrillic uses ӑ ӗ ҫ ӳ. The data currently substitutes Latin ă ĕ ç ÿ,
// which produces mixed-script strings. Keep this separate from foreign-script
// contamination so the report does not hide the one systematic orthography defect.
const CHUVASH_LATIN_SUBSTITUTIONS = /[ăĕçÿĂĔÇŸ]/g;

const EXPECTED_SCRIPT = {
  ru: 'cyrillic',
  ba: 'cyrillic',
  tt: 'cyrillic',
  cv: 'cyrillic',
  el: 'greek',
  hy: 'armenian',
  ka: 'georgian',
  en: 'latin',
  fr: 'latin',
  it: 'latin',
  de: 'latin',
  es: 'latin',
  pt: 'latin',
  br: 'latin',
};

const CLOSED_CLASS_FORMS = new Set([
  'pronoun',
  'determiner',
  'preposition',
  'postposition',
  'conjunction',
  'particle',
  'interjection',
]);

// Unambiguous English function words. Used only for Latin-script languages that
// are not English. Short ambiguous forms ("a", "in", "on") are deliberately omitted.
const ENGLISH_MARKERS = new Set([
  'the', 'this', 'that', 'these', 'those', 'there', 'their', 'they', 'them',
  'is', 'are', 'was', 'were', 'been', 'being', 'have', 'has', 'had', 'does', 'did',
  'not', 'you', 'your', 'yours', 'our', 'ours', 'we', 'he', 'she', 'his', 'her',
  'can', 'will', 'would', 'should', 'could', 'with', 'from', 'for', 'and', 'but',
  'because', 'about', 'into', 'over', 'under', 'between', 'through', 'during',
  'before', 'after', 'without', 'within', 'which', 'while', 'where', 'when',
]);

const ENGLISH_SUFFIXES = ['s', 'es', 'ed', 'ing', 'er', 'est', 'ly'];

// Common English inflection spellings that a single suffix strip misses:
// cause/caused/causing, produce/produced, study/studies/studied, stop/stopped,
// happy/happier, leaf/leaves, gentle/gently.
function englishCandidates(token) {
  const candidates = new Set([token]);
  const add = (candidate) => {
    if (candidate && candidate.length >= 3) candidates.add(candidate);
  };

  for (const suffix of ENGLISH_SUFFIXES) {
    if (!token.endsWith(suffix) || token.length - suffix.length < 3) continue;
    const base = token.slice(0, -suffix.length);
    add(base);
    add(`${base}e`);
    if (suffix === 'ly') add(`${base}le`);
    if (base.length > 3 && base[base.length - 1] === base[base.length - 2]) {
      add(base.slice(0, -1));
    }
    if (base.endsWith('i')) add(`${base.slice(0, -1)}y`);
  }

  if (token.endsWith('ies') && token.length > 4) add(`${token.slice(0, -3)}y`);
  if (token.endsWith('ves') && token.length > 4) {
    add(`${token.slice(0, -3)}f`);
    add(`${token.slice(0, -3)}fe`);
  }

  return candidates;
}

// French verb forms that a suffix strip cannot reach. Only used when the
// candidate is a known verb entry, so a noun with the same spelling is unaffected.
const FRENCH_IRREGULAR_LEMMAS = new Map([
  ['avait', 'avoir'], ['avais', 'avoir'], ['avaient', 'avoir'],
  ['eu', 'avoir'], ['eue', 'avoir'], ['eus', 'avoir'], ['eues', 'avoir'],
  ['etait', 'etre'], ['etaient', 'etre'], ['ete', 'etre'],
  ['faut', 'falloir'], ['fallait', 'falloir'],
  ['pris', 'prendre'], ['prise', 'prendre'], ['prises', 'prendre'],
  ['mis', 'mettre'], ['mise', 'mettre'], ['mises', 'mettre'],
  ['sert', 'servir'], ['sers', 'servir'], ['servent', 'servir'],
  ['permet', 'permettre'], ['permets', 'permettre'], ['permettent', 'permettre'],
  ['peut', 'pouvoir'], ['peuvent', 'pouvoir'], ['peux', 'pouvoir'],
  ['pouvons', 'pouvoir'], ['pouvez', 'pouvoir'], ['pu', 'pouvoir'],
  ['veut', 'vouloir'], ['veulent', 'vouloir'], ['veux', 'vouloir'],
  ['voulons', 'vouloir'], ['voulez', 'vouloir'], ['voulu', 'vouloir'],
  ['doit', 'devoir'], ['doivent', 'devoir'], ['dois', 'devoir'],
  ['devons', 'devoir'], ['devez', 'devoir'], ['du', 'devoir'],
  ['met', 'mettre'], ['mets', 'mettre'], ['mettent', 'mettre'],
  ['mettons', 'mettre'], ['mettez', 'mettre'],
  ['vient', 'venir'], ['viens', 'venir'], ['viennent', 'venir'],
  ['venons', 'venir'], ['venez', 'venir'],
  ['dort', 'dormir'], ['dors', 'dormir'], ['dorment', 'dormir'],
  ['dormons', 'dormir'], ['dormez', 'dormir'],
  ['plait', 'plaire'], ['plais', 'plaire'], ['plaisent', 'plaire'],
  ['plaisons', 'plaire'], ['plaisez', 'plaire'],
  ['servant', 'servir'],
  ['faite', 'faire'], ['faites', 'faire'], ['faits', 'faire'],
  ['ressent', 'ressentir'], ['ressentent', 'ressentir'],
  ['ressentons', 'ressentir'], ['ressentez', 'ressentir'],
  ['reduit', 'reduire'], ['reduisent', 'reduire'],
  ['reduisons', 'reduire'], ['reduisez', 'reduire'],
  ['rend', 'rendre'], ['rendent', 'rendre'], ['rendons', 'rendre'], ['rendez', 'rendre'],
  ['vend', 'vendre'], ['vendent', 'vendre'], ['vendons', 'vendre'], ['vendez', 'vendre'],
  ['tient', 'tenir'], ['tiennent', 'tenir'], ['tenons', 'tenir'], ['tenez', 'tenir'],
  ['appartient', 'appartenir'], ['appartiennent', 'appartenir'],
  ['appartenons', 'appartenir'], ['appartenez', 'appartenir'],
  ['recouvre', 'recouvrir'], ['recouvrent', 'recouvrir'],
  ['recouvrons', 'recouvrir'], ['recouvrez', 'recouvrir'],
  ['cuit', 'cuire'], ['cuisent', 'cuire'], ['cuisons', 'cuire'], ['cuisez', 'cuire'],
  ['obtenu', 'obtenir'], ['obtenue', 'obtenir'], ['obtenus', 'obtenir'], ['obtenues', 'obtenir'],
  ['bat', 'battre'], ['battent', 'battre'], ['battons', 'battre'], ['battez', 'battre'],
  ['apparait', 'apparaitre'], ['apparaissent', 'apparaitre'],
  ['agissait', 'agir'], ['agissent', 'agir'], ['agissons', 'agir'], ['agissez', 'agir'],
  ['assis', 'asseoir'], ['assoit', 'asseoir'], ['assoient', 'asseoir'], ['asseyons', 'asseoir'],
  ['exprimant', 'exprimer'], ['contenant', 'contenir'], ['contient', 'contenir'],
  ['consomme', 'consommer'], ['consommee', 'consommer'], ['consomment', 'consommer'],
  ['conduit', 'conduire'], ['conduisent', 'conduire'],
  ['connu', 'connaitre'], ['connue', 'connaitre'], ['connait', 'connaitre'], ['connaissent', 'connaitre'],
  ['detruit', 'detruire'], ['detruite', 'detruire'], ['detruisent', 'detruire'],
  ['voyant', 'voir'], ['faisant', 'faire'], ['ayant', 'avoir'],
  ['existant', 'exister'], ['permettant', 'permettre'],
  ['fournissant', 'fournir'], ['finissent', 'finir'], ['definit', 'definir'],
  ['encadre', 'encadrer'], ['marquant', 'marquer'], ['cesse', 'cesser'],
  ['repandu', 'repandre'], ['exerce', 'exercer'], ['depasse', 'depasser'],
  ['anime', 'animer'], ['ignorant', 'ignorer'], ['lorsqu', 'lorsque'],
  ['servie', 'servir'], ['servi', 'servir'], ['cuite', 'cuire'], ['cuits', 'cuire'],
  ['quittant', 'quitter'], ['revoit', 'revoir'], ['viendra', 'venir'],
  ['designant', 'designer'], ['apprends', 'apprendre'], ['dominee', 'dominer'],
  ['emballe', 'emballer'], ['transporte', 'transporter'], ['offert', 'offrir'],
  ['conservee', 'conserver'], ['illuminent', 'illuminer'], ['compose', 'composer'],
  ['affine', 'affiner'], ['formalise', 'formaliser'], ['situe', 'situer'],
  ['garnies', 'garnir'], ['sechees', 'secher'], ['formee', 'former'],
  ['represente', 'representer'], ['borde', 'border'], ['interrogee', 'interroger'],
  ['habilite', 'habiliter'], ['prescrits', 'prescrire'], ['soigne', 'soigner'],
  ['vaccine', 'vacciner'], ['vendant', 'vendre'], ['dispose', 'disposer'],
  ['attire', 'attirer'], ['uns', 'un'],
]);

const FRENCH_ELISIONS = new Map([
  ['lorsqu', 'lorsque'], ['puisqu', 'puisque'], ['quoiqu', 'quoique'],
  ['jusqu', 'jusque'], ['qu', 'que'],
]);

const FRENCH_VERB_SUFFIXES = [
  'e', 'es', 'ent', 'ons', 'ez', 'ais', 'ait', 'aient',
  'ee', 'ees', 'i', 'is', 'it', 'u', 'us', 'ut',
];

function frenchVerbCandidates(token) {
  const candidates = new Set([token]);
  const add = (candidate) => {
    if (candidate && candidate.length >= 3) candidates.add(candidate);
  };

  const irregular = FRENCH_IRREGULAR_LEMMAS.get(token);
  if (irregular) add(irregular);

  for (const suffix of FRENCH_VERB_SUFFIXES) {
    if (!token.endsWith(suffix) || token.length - suffix.length < 3) continue;
    const base = token.slice(0, -suffix.length);
    add(`${base}er`);
    add(`${base}ir`);
    add(`${base}re`);
    if (base.length > 3 && base[base.length - 1] === base[base.length - 2]) {
      add(`${base.slice(0, -1)}er`);
    }
  }

  return candidates;
}

// One deliberate Latin-script string. Everything else must use the entry script.
const SCRIPT_EXCEPTION_NOTES = new Map([
  ['ru:stavit-tochki-nad-i:idiom', 'The Latin i is part of the idiom.'],
  ['ru:in-dubio-pro-reo:noun', 'Latin legal maxim quoted in a C2 law example.'],
  ['ru:nulla-poena-sine-lege:noun', 'Latin legal maxim quoted in a C2 law example.'],
  ['ru:ne-bis-in-idem:noun', 'Latin legal maxim quoted in a C2 law example.'],
]);

const SENTENCE_LIMIT = { A1: 14, A2: 18, B1: 22, B2: 28, C1: 34, C2: 40 };

function normalize(value) {
  return String(value)
    .normalize('NFD')
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, (mark, offset, text) => {
      // Cyrillic й, ӑ, ӗ and ӳ decompose into a base letter plus a combining
      // mark. Keep that mark so NFC restores the distinct Cyrillic letter;
      // stripping it would merge й with и and break every y-initial word.
      const base = text[offset - 1] || '';
      return /[\u0400-\u04FF]/.test(base) ? mark : '';
    })
    .normalize('NFC');
}

function tokenize(value) {
  return normalize(value)
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

function wordTokens(value) {
  return tokenize(value).filter((token) => token.length >= 3 && !/^\d+$/.test(token));
}

function sentenceWordCounts(value) {
  return String(value)
    .split(/[.!?;]+/)
    .map((sentence) => tokenize(sentence).length)
    .filter((count) => count > 0);
}

function containsSequence(haystack, needle) {
  if (!needle.length) return false;
  const tokens = tokenize(haystack);
  for (let i = 0; i + needle.length <= tokens.length; i += 1) {
    if (needle.every((part, offset) => tokens[i + offset] === part)) return true;
  }
  return false;
}

function addToIndex(map, key, level, id, form) {
  const normalized = normalize(key).trim();
  if (!normalized || normalized.includes(' ')) return;
  if (!map.has(normalized)) map.set(normalized, { level, id, form });
}

function addFormValues(map, value, level, id, form) {
  if (typeof value === 'string') {
    addToIndex(map, value, level, id, form);
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) addFormValues(map, item, level, id, form);
    return;
  }
  if (value && typeof value === 'object') {
    for (const item of Object.values(value)) addFormValues(map, item, level, id, form);
  }
}

function loadConjugationRegistry() {
  if (!fs.existsSync(conjugationPath)) return null;
  return JSON.parse(fs.readFileSync(conjugationPath, 'utf8'));
}

function addConjugationForms(byLanguage, verbIndex) {
  const registry = loadConjugationRegistry();
  if (!registry || !Array.isArray(registry.tables)) return;

  for (const table of registry.tables) {
    const language = table.lang;
    if (language !== 'fr') continue;
    const map = byLanguage.get(language);
    const verbs = verbIndex.get(language);
    if (!map || !verbs) continue;

    const infinitives = String(table.infinitive || '')
      .split('/')
      .map((value) => normalize(value).trim())
      .filter(Boolean);
    const rows = Object.values(table.table || {});
    if (!infinitives.length || !rows.length) continue;

    for (const [index, infinitive] of infinitives.entries()) {
      const target = verbs.get(infinitive);
      if (!target) continue;
      for (const row of rows) {
        const parts = String(row).split('/').map((value) => value.trim());
        const forms = parts.length === infinitives.length ? [parts[index]] : parts;
        for (const form of forms) {
          addToIndex(map, form, target.level, target.id, 'verb');
        }
      }
    }
  }
}

function buildLanguageIndex(entries) {
  const byLanguage = new Map();
  const verbIndex = new Map();
  for (const { entry } of entries) {
    const language = entry.language;
    const level = LEVEL_VALUE[entry.level];
    if (!language || !level) continue;
    if (!byLanguage.has(language)) byLanguage.set(language, new Map());
    const map = byLanguage.get(language);
    addToIndex(map, entry.word, level, entry.id, (entry.form || entry.pos));
    if ((entry.form || entry.pos) === 'verb') {
      if (!verbIndex.has(language)) verbIndex.set(language, new Map());
      const verbs = verbIndex.get(language);
      const lemma = normalize(entry.word).trim();
      if (lemma && !lemma.includes(' ')) verbs.set(lemma, { level, id: entry.id });
    }
    for (const field of [
      'plural_form', 'past_tense', 'past_participle', 'present_participle',
      'feminine', 'masculine_plural', 'feminine_plural', 'neuter', 'comparative',
      'superlative', 'spelling_variants',
    ]) {
      addFormValues(map, entry[field], level, entry.id, (entry.form || entry.pos));
    }
    addFormValues(map, entry.morphology?.case_forms ?? entry.case_forms, level, entry.id, (entry.form || entry.pos));
    addFormValues(map, entry.morphology?.person_forms ?? entry.person_forms, level, entry.id, (entry.form || entry.pos));
    addFormValues(map, entry.present_forms, level, entry.id, (entry.form || entry.pos));
  }
  addConjugationForms(byLanguage, verbIndex);
  return byLanguage;
}

function buildClosedClass(entries) {
  const byLanguage = new Map();
  for (const { entry } of entries) {
    if (!CLOSED_CLASS_FORMS.has(entry.form || entry.pos)) continue;
    if (!byLanguage.has(entry.language)) byLanguage.set(entry.language, new Set());
    for (const token of tokenize(entry.word)) byLanguage.get(entry.language).add(token);
  }
  return byLanguage;
}

// Tatar is agglutinative, so the audit's exact-token lookup treats ordinary
// inflected forms as unknown. These are conservative suffix lists: they only
// propose stems, and a candidate still has to exist in the dictionary index.
const TATAR_INFLECTION_SUFFIXES = [
  ['лары', 2], ['ләре', 2], ['нары', 2], ['нәре', 2],
  ['ыннан', 2], ['еннән', 2], ['ннан', 2], ['ннән', 2],
  ['ның', 2], ['нең', 2], ['нан', 2], ['нән', 2],
  ['дан', 2], ['дән', 2], ['тан', 2], ['тән', 2],
  ['ында', 2], ['ендә', 2], ['нда', 2], ['ндә', 2],
  ['ндагы', 2], ['ндәге', 2], ['дагы', 2], ['дәге', 2], ['тагы', 2], ['тәге', 2],
  ['лар', 2], ['ләр', 2], ['нар', 2], ['нәр', 2],
  ['ына', 2], ['енә', 2], ['ын', 2], ['ен', 2],
  ['ны', 2], ['не', 2], ['ды', 2], ['де', 2], ['ты', 2], ['те', 2],
  ['га', 2], ['гә', 2], ['ка', 2], ['кә', 2], ['да', 2], ['дә', 2], ['та', 2], ['тә', 2],
  ['ым', 2], ['ем', 2], ['ың', 2], ['ең', 2], ['сы', 2], ['се', 2],
  ['чы', 3], ['че', 3], ['рак', 3], ['рәк', 3],
  ['быз', 2], ['без', 2], ['гыз', 2], ['гез', 2],
  ['е', 4], ['ы', 4],
];

// Verb endings are only used to propose an infinitive (stem + у/ү/ю/ау/әү).
// They deliberately do not add the bare stem, so a noun such as бала cannot
// be mistaken for the unrelated stem бал.
const TATAR_VERB_SUFFIXES = [
  ['маган', 2], ['мәгән', 2], ['мады', 2], ['мәде', 2],
  ['ырга', 2], ['ергә', 2], ['рга', 2], ['ргә', 2],
  ['учы', 2], ['үче', 2], ['асы', 2], ['әсе', 2],
  ['ган', 2], ['гән', 2], ['кан', 2], ['кән', 2],
  ['ыла', 2], ['елә', 2], ['ла', 3], ['лә', 3],
  ['мый', 2], ['ми', 2], ['ып', 2], ['еп', 2], ['п', 2],
  ['сың', 2], ['сең', 2], ['быз', 2], ['без', 2], ['сыз', 2], ['сез', 2],
  ['ый', 2], ['а', 2], ['ә', 2], ['я', 2], ['и', 2], ['м', 1],
];

const TATAR_VERB_ENDINGS = ['у', 'ү', 'ю', 'ау', 'әү'];

// Georgian is agglutinative too, but its noun morphology is regular enough
// for a conservative suffix fallback. The fallback only proposes candidates;
// lookupLevel still requires the candidate to exist in the dictionary.
const GEORGIAN_CLITICS = ['აც', 'იც', 'ც', 'ღა', 'ვე'];

// Longest suffixes first. The endings added after the stem cover the
// nominative, a-stem and e-stem shapes that Georgian uses after a suffix.
const GEORGIAN_CASE_SUFFIXES = [
  ['ებით', 2], ['ების', 2], ['ებს', 2], ['ებმა', 2], ['ებად', 2], ['ები', 2],
  ['დან', 2], ['მდე', 2], ['თან', 2], ['ვით', 2], ['თვის', 2],
  ['ის', 2], ['ით', 2], ['მა', 2], ['ად', 2], ['ში', 2], ['ზე', 2],
  ['თი', 2], ['ნი', 2], ['თა', 2], ['ს', 2], ['ო', 2],
];

const GEORGIAN_STEM_ENDINGS = ['', 'ი', 'ა', 'ე'];

// Irregular stems that a simple suffix strip cannot reach.
const GEORGIAN_IRREGULAR_LEMMAS = new Map([
  ['რომლ', 'რომელი'],
  ['რომელშ', 'რომელი'],
  ['რომელზ', 'რომელი'],
  ['რომლებ', 'რომელი'],
  ['წლ', 'წელი'],
  ['წელ', 'წელი'],
  ['ძმ', 'ძმა'],
  ['დედ', 'დედა'],
  ['მამ', 'მამა'],
  ['მას', 'ის'],
  ['მან', 'ის'],
  ['მის', 'ის'],
  ['მისი', 'ის'],
  ['მათ', 'ისინი'],
  ['ჩვენი', 'ჩვენ'],
  ['თქვენი', 'თქვენ'],
  ['თავის', 'თავი'],
  ['თავისი', 'თავი'],
  ['თავს', 'თავი'],
  ['ყველას', 'ყველა'],
  ['ბევრ', 'ბევრი'],
  ['ერთ', 'ერთი'],
  ['ვინმეს', 'ვინმე'],
  ['წყლ', 'წყალი'],
  ['ქვეყნ', 'ქვეყანა'],
  ['საგნ', 'საგანი'],
  ['მასის', 'მასა'],
  ['სიგრძ', 'სიგრძე'],
  ['ტემპერატურ', 'ტემპერატურა'],
  ['სანტიმეტრ', 'სანტიმეტრი'],
  ['გრამ', 'გრამი'],
  ['წამ', 'წამი'],
  ['პროცენტ', 'პროცენტი'],
  ['უნარ', 'უნარი'],
  ['აზრ', 'აზრი'],
  ['გარემ', 'გარემო'],
  ['მიზან', 'მიზანი'],
  ['გამარჯვებ', 'გამარჯვება'],
  ['შედარებ', 'შედარება'],
  ['ახალ', 'ახალი'],
  ['დიდ', 'დიდი'],
  ['საკვ', 'საკვები'],
  ['საკუთარ', 'საკუთარი'],
  ['საქონლ', 'საქონელი'],
  ['ჩემი', 'მე'],
  ['სამ', 'სამი'],
  ['პირველ', 'პირველი'],
  ['ჩრდილოეთ', 'ჩრდილოეთი'],
  ['აღმოსავლეთ', 'აღმოსავლეთი'],
  ['დასავლეთ', 'დასავლეთი'],
  ['სამხრეთ', 'სამხრეთი'],
  ['ცენტრალურ', 'ცენტრალური'],
  ['ადგილ', 'ადგილი'], ['ადგილას', 'ადგილი'],
  ['რაღაცას', 'რაღაც'],
  ['მიზნ', 'მიზანი'], ['მიზნისთვის', 'მიზანი'],
  ['ყურადღებ', 'ყურადღება'],
  ['დედამიწის', 'დედამიწა'],
  ['ტანსაცმლის', 'ტანსაცმელი'],
  ['ამბებს', 'ამბავი'],
  ['უყვარს', 'სიყვარული'],
  ['ქმნის', 'შექმნა'],
  ['მუშაობისთვის', 'მუშაობა'],
  ['ათას', 'ათასი'],
  ['შექმნილი', 'შექმნა'],
  ['მდებარე', 'მდებარეობა'],
  ['რთულ', 'რთული'],
  ['ძველ', 'ძველი'],
  ['დასადგენად', 'დადგენა'],
  ['სართულზეა', 'სართული'],
  ['აჩვენებს', 'ჩვენება'],
  ['მტკივა', 'ტკივილი'],
  ['ენათმეცნიერების', 'ენათმეცნიერება'],
  ['ხელმძღვანელობს', 'ხელმძღვანელობა'],
  ['დაწერა', 'წერა'],
  ['გადაადგილება', 'მოძრაობა'],
  ['შევიდა', 'შესვლა'],
  ['მოძრავი', 'მოძრაობა'],
  ['აცვია', 'ჩაცმა'],
  ['ენის', 'ენა'],
  ['დაწერილი', 'წერა'],
  ['ხარისხის', 'ხარისხი'],
  ['ქმრის', 'ქმარი'],
  ['საიდანაც', 'საიდან'],
  ['ნიშნავს', 'მნიშვნელობა'],
  ['იყოს', 'ყოფნა'],
  ['აიღო', 'აღება'],
  ['სახელს', 'სახელი'],
  ['ახლად', 'ახალი'],
  ['გამოქვეყნდა', 'გამოქვეყნება'],
  ['იხსნება', 'გახსნა'],
  ['ვითარდება', 'განვითარება'],
  ['ტარდება', 'ჩატარება'],
  ['განიხილავს', 'განხილვა'],
  ['აერთიანებს', 'გაერთიანება'],
  ['უმაღლესი', 'მაღალი'],
  ['ვყიდულობ', 'ყიდვა'],
  ['შეიქმნა', 'შექმნა'],
  ['სამუშაოსთვის', 'სამუშაო'],
  ['კარგ', 'კარგი'],
  ['დადის', 'სიარული'],
  ['მართავს', 'მართვა'],
  ['დაფრინავს', 'ფრენა'],
  ['მჭირდება', 'საჭიროება'],
  ['ზის', 'ჯდომა'],
  ['არჩევანის', 'არჩევანი'],
  ['შეიცავს', 'შიგთავსი'],
  ['ანათებს', 'სინათლე'],
  ['ივსება', 'ავსება'],
  ['ფარავს', 'დაფარვა'],
  ['ასრულებს', 'შესრულება'],
  ['მიხედვითაც', 'მიხედვით'],
  ['იცვლება', 'ცვლილება'],
  ['საჭმლის', 'საჭმელი'],
  ['მთელ', 'მთელი'],
  ['ცურავს', 'ცურვა'],
  ['კუდით', 'კუდი'],
  ['ხმის', 'ხმა'],
  ['გამოყენებული', 'გამოყენება'],
  ['მაგიდაზეა', 'მაგიდა'],
  ['ამინდში', 'ამინდი'],
  ['ლითონის', 'ლითონი'],
  ['შესანახი', 'შენახვა'],
  ['აჩვენებენ', 'ჩვენება'],
  ['იქცევა', 'ქცევა'],
  ['ამოწმებს', 'შემოწმება'],
  ['დადგენილი', 'დადგენა'],
  ['მოედანზე', 'მოედანი'],
  ['სიცივისგან', 'სიცივე'],
  ['გვეხმარება', 'დახმარება'],
  ['ინახება', 'შენახვა'],
  ['იმის', 'ის'],
  ['ენერგიის', 'ენერგია'],
  ['ერთმანეთს', 'ერთმანეთი'],
  ['მოიცავს', 'მოცვა'],
  ['ჩვეულებრივ', 'ჩვეულებრივი'],
  ['დასაცავად', 'დაცვა'],
  ['შიდა', 'შიგნით'],
  ['ხელმისაწვდომია', 'ხელმისაწვდომი'],
  ['გემრიელია', 'გემრიელი'],
  ['აზიანებს', 'ზიანი'],
  ['გემოს', 'გემო'],
  ['ძალების', 'ძალა'],
  ['აზიაში', 'აზია'],
  ['გავრცელებული', 'გავრცელება'],
  ['ვრცელდება', 'გავრცელება'],
  ['უწყობს', 'დახმარება'],
  ['აღემატება', 'მეტი'],
  ['ადასტურებს', 'დადასტურება'],
  ['ჰგავს', 'მსგავსი'],
  ['გინდა', 'სურვილი'],
  ['ლაპარაკობს', 'ლაპარაკი'],
  ['ვჭამთ', 'ჭამა'],
  ['შაბათ', 'შაბათი'],
  ['ყიდიან', 'ყიდვა'],
  ['ჯანმრთელობისთვის', 'ჯანმრთელობა'],
  ['მივიღეთ', 'მიღება'],
  ['ამბის', 'ამბავი'],
  ['თავისუფალ', 'თავისუფალი'],
  ['მზადდება', 'მომზადება'],
  ['წარადგენს', 'წარდგენა'],
  ['გარკვეულ', 'გარკვეული'],
  ['ღირს', 'ღირება'],
  ['დადასტურდა', 'დადასტურება'],
  ['ბავშვობიდან', 'ბავშვობა'],
  ['გამოჩნდა', 'გამოჩენა'],
  ['ჩნდება', 'გამოჩენა'],
  ['მსჯელობენ', 'მსჯელობა'],
  ['ასაცილებლად', 'აცილება'],
  ['დაფუძნებული', 'დაფუძნება'],
  ['რაიმესთვის', 'რაღაც'],
  ['მომავლის', 'მომავალი'],
  ['იყიდა', 'ყიდვა'],
  ['ვიყიდე', 'ყიდვა'],
  ['ხის', 'ხე'],
  ['ცივ', 'ცივი'],
  ['სჭირდება', 'საჭიროება'],
  ['ვარჯიშისთვის', 'ვარჯიში'],
  ['ჩამოვიდა', 'ჩამოსვლა'],
  ['ეკუთვნის', 'კუთვნილება'],
  ['ჩემს', 'ჩემი'],
  ['განსაკუთრებულ', 'განსაკუთრებული'],
  ['ტოვებს', 'დატოვება'],
  ['ხანგრძლივობის', 'ხანგრძლივობა'],
  ['დასაწყისში', 'დასაწყისი'],
  ['ზედმეტად', 'ზედმეტი'],
  ['საფრთხის', 'საფრთხე'],
  ['ინარჩუნებს', 'შენარჩუნება'],
  ['ოჯახურ', 'ოჯახური'],
  ['დამზადებული', 'დამზადება'],
  ['მიწის', 'მიწა'],
  ['მივიდა', 'მისვლა'],
  ['ფაქტის', 'ფაქტი'],
  ['ჩასაცმელი', 'ჩაცმა'],
  ['დაგეგმილი', 'დაგეგმვა'],
  ['პირას', 'პირი'],
  ['აადვილებს', 'ადვილი'],
  ['გავრცელდა', 'გავრცელება'],
  ['მაღალ', 'მაღალი'],
  ['უკიდურესად', 'ძალიან'],
  ['გვერდითაა', 'გვერდით'],
  ['მოვა', 'მოსვლა'],
  ['სქესის', 'სქესი'],
  ['ჩავყარე', 'ჩაყრა'],
  ['დროულად', 'დროული'],
  ['დაფქული', 'დაფქვა'],
  ['სახელმწიფოს', 'სახელმწიფო'],
  ['ანგარიშზე', 'ანგარიში'],
  ['განსახილველი', 'განხილვა'],
  ['ატარებს', 'ტარება'],
  ['აკეთებს', 'კეთება'],
  ['აკეთებენ', 'კეთება'],
  ['აძლევს', 'მიცემა'],
  ['მოძრაობს', 'მოძრაობა'],
  ['იღებს', 'მიღება'],
  ['ეხმარება', 'დახმარება'],
  ['ამბობს', 'თქმა'],
  ['იქნება', 'ყოფნა'],
  ['გახდა', 'გახდომა'],
  ['იცის', 'ცოდნა'],
  ['მუშაობს', 'მუშაობა'],
  ['ხისთვის', 'ხე'],
  ['მხარესაა', 'მხარე'],
  ['ადამიანისთვის', 'ადამიანი'],
  ['შაქრის', 'შაქარი'],
  ['სანახავად', 'ნახვა'],
  ['გავატარე', 'ტარება'],
  ['რომლისგან', 'რომელი'],
  ['შესწავლა', 'სწავლა'],
  ['დაეხმარა', 'დახმარება'],
  ['შესრულებული', 'შესრულება'],
  ['შეხვდა', 'შეხვედრა'],
  ['მთლიანის', 'მთელი'],
  ['გვაძლევს', 'მიცემა'],
  ['მომუშავე', 'მუშაობა'],
  ['მოახდინა', 'კეთება'],
  ['მოხდეს', 'მოხდენა'],
  ['სამართლის', 'სამართალი'],
  ['მოსწონს', 'მოწონება'],
  ['შეუძლია', 'შეძლება'],
  ['შეგიძლიათ', 'შეძლება'],
  ['ნაკლებად', 'ნაკლები'],
  ['გამოვლინდა', 'გამოჩენა'],
  ['ეძღვნება', 'მიძღვნა'],
  ['ნაპირზე', 'ნაპირი'],
  ['გამოვიდა', 'გამოსვლა'],
  ['ქარხანაში', 'ქარხანა'],
  ['ზმნის', 'ზმნა'],
  ['აგებულების', 'აგებულება'],
  ['ტექნოლოგიების', 'ტექნოლოგია'],
  ['საწინააღმდეგო', 'წინააღმდეგობა'],
  ['ეწინააღმდეგება', 'წინააღმდეგობა'],
  ['სადმე', 'სად'],
  ['ქმედების', 'კეთება'],
  ['გასაკეთებლად', 'კეთება'],
  ['იმეილებს', 'ელფოსტა'],
  ['გთხოვთ', 'თხოვნა'],
  ['მივდივარ', 'სვლა'],
  ['საცხოვრებელი', 'სახლი'],
  ['ბგერების', 'ბგერა'],
  ['ისვენებს', 'დასვენება'],
  ['იმავე', 'იგივე'],
  ['გაისმა', 'გაგონება'],
  ['უზრუნველყოფა', 'უზრუნველყოფს'],
  ['ადგილზეა', 'ადგილი'],
  ['ჩავდე', 'დადება'],
  ['ექვს', 'ექვსი'],
  ['დებენ', 'დადება'],
  ['დარბის', 'სირბილი'],
  ['ხორცისთვის', 'ხორცი'],
  ['ზრდიან', 'ზრდა'],
  ['იმალება', 'დამალვა'],
  ['დაბეჭდილი', 'ბეჭდვა'],
  ['გამოსახულება', 'სურათი'],
  ['ემზადება', 'მომზადება'],
  ['იყოფა', 'გაყოფა'],
  ['რამე', 'რაღაც'],
  ['მზისგან', 'მზე'],
  ['დის', 'და'],
  ['ამზადებენ', 'მომზადება'],
  ['სთხოვენ', 'თხოვნა'],
  ['თხოვს', 'თხოვნა'],
  ['გვესმის', 'გაგონება'],
  ['დაფრინავს', 'ფრენა'],
  ['შედგება', 'შემდგარი'],
  ['აინტერესებს', 'მოწონება'],
  ['ვაგზავნით', 'გაგზავნა'],
  ['ყოფენ', 'გაყოფა'],
  ['ზის', 'ჯდომა'],
  ['გაკეთებული', 'კეთება'],
  ['იწყებს', 'დაწყება'],
  ['სწორ', 'სწორი'],
  ['გამოვიყენე', 'გამოყენება'],
  ['გემრიელ', 'გემრიელი'],
  ['მშობლის', 'მშობელი'],
  ['მდედრობითი', 'ქალი'],
  ['მამრობითი', 'კაცი'],
  ['მათი', 'ისინი'],
  ['შემდგომ', 'შემდეგ'],
  ['მეტ', 'მეტი'],
  ['ოთახშია', 'ოთახი'],
  ['ახლოსაა', 'ახლოს'],
  ['გასაზომად', 'გაზომვა'],
  ['გამოდის', 'გამოსვლა'],
  ['ქსოვილისგან', 'ქსოვილი'],
  ['ისმის', 'გაგონება'],
  ['დაყოფილი', 'გაყოფა'],
  ['ვყიდულობ', 'ყიდვა'],
  ['ვიღებთ', 'მიღება'],
  ['დებს', 'დადება'],
  ['მიდევს', 'დევს'],
  ['ამოვიდა', 'მოსვლა'],
  ['თავისუფლად', 'თავისუფალი'],
  ['ბრუნავს', 'მოძრაობა'],
  ['ამოდის', 'მოსვლა'],
  ['წვიმისგან', 'წვიმა'],
  ['წინაშე', 'წინ'],
  ['მართი', 'სწორი'],
  ['ყიდის', 'ყიდვა'],
  ['მართავენ', 'მართვა'],
  ['გაჩერდა', 'გაჩერება'],
  ['ცენტრისკენ', 'ცენტრი'],
  ['უკანა', 'უკან'],
  ['ზამთრისთვის', 'ზამთარი'],
  ['საათზეა', 'საათი'],
  ['გრილ', 'გრილი'],
  ['მოამზადა', 'მომზადება'],
  ['შესრულდა', 'შესრულება'],
  ['წარმატებამ', 'წარმატება'],
  ['კონკრეტულ', 'კონკრეტული'],
  ['ბავშვებისთვის', 'ბავშვი'],
  ['იდგა', 'დგომა'],
  ['მივიღე', 'მიღება'],
  ['პოლიციამ', 'პოლიცია'],
  ['წარმოადგენს', 'წარდგენა'],
  ['აყენებს', 'დადება'],
  ['კეთდება', 'კეთება'],
  ['სწავლებისთვის', 'სწავლა'],
  ['ეტყობოდა', 'გამოჩენა'],
  ['ათბობს', 'გათბობა'],
  ['ელოდება', 'ლოდინი'],
  ['საუბრის', 'საუბარი'],
  ['მატებს', 'დამატება'],
  ['სრულდება', 'შესრულება'],
  ['დამატებული', 'დამატება'],
  ['განახლდა', 'განახლება'],
  ['თამაშდება', 'თამაში'],
  ['დაიბეჭდა', 'ბეჭდვა'],
  ['ავრცელებს', 'გავრცელება'],
  ['ერთეულისაგან', 'ერთეული'],
  ['პოულობს', 'პოვნა'],
  ['საწყისი', 'დასაწყისი'],
  ['ვცხოვრობთ', 'ცხოვრება'],
  ['ძირითად', 'ძირითადი'],
  ['ითხოვს', 'თხოვნა'],
  ['დაემუქრა', 'საფრთხე'],
  ['ხუთ', 'ხუთი'],
  ['თან', 'ერთად'],
  ['დასრულდეს', 'შესრულება'],
  ['შორისაა', 'შორის'],
  ['მოგზაურობისას', 'მოგზაურობა'],
  ['გაიარა', 'გავლა'],
  ['მოსული', 'მოსვლა'],
  ['რაიმესი', 'რაღაც'],
  ['ემოციური', 'გრძნობა'],
  ['ვიღებ', 'მიღება'],
  ['იღებ', 'მიღება'],
  ['განთავსება', 'დადება'],
  ['წარმოება', 'კეთება'],
  ['გაღება', 'გახსნა'],
  ['ვცდილობ', 'ცდა'],
  ['ვიპოვე', 'პოვნა'],
  ['დავკარგე', 'დაკარგვა'],
  ['გამოთქმა', 'თქმა'],
  ['უყვება', 'მოყოლა'],
  ['დაკავშირება', 'დარეკვა'],
  ['პასუხობს', 'პასუხი'],
  ['იმეილს', 'წერა'],
  ['ავტომობილს', 'მანქანა'],
  ['გავდივარ', 'სვლა'],
  ['სძინავს', 'ძილი'],
  ['ნივთებისთვის', 'ნივთი'],
  ['ხარჯავს', 'ხარჯვა'],
  ['ვფიქრობ', 'ფიქრი'],
  ['სასიამოვნოდ', 'კარგი'],
  ['მიჩნევა', 'ფიქრი'],
  ['მომწონს', 'მოწონება'],
  ['მიჯაჭვულობის', 'სიყვარული'],
  ['სძულს', 'სიძულვილი'],
  ['მესმის', 'გაგონება'],
  ['აღქმა', 'შეგრძნება'],
  ['უყურებს', 'ყურება'],
  ['ვერტიკალურ', 'სწორი'],
  ['შეძენა', 'მიღება'],
  ['გვინდა', 'სურვილი'],
  ['ვრჩები', 'დარჩენა'],
  ['სახლისკენ', 'სახლი'],
  ['კალმით', 'კალამი'],
  ['ისმოდა', 'გაგონება'],
  ['ახტომა', 'ხტომა'],
  ['ინსტრუქციების', 'წესი'],
  ['ასწავლის', 'სწავლება'],
  ['სახლსა', 'სახლი'],
  ['გამოყენებისთვის', 'გამოყენება'],
  ['ქირაობენ', 'ქირაობა'],
  ['აქტივობა', 'საქმე'],
  ['ვარჯიშობს', 'ვარჯიში'],
  ['ვამოწმებ', 'შემოწმება'],
  ['ჯგუფისთვის', 'ჯგუფი'],
  ['მომსახურებისთვის', 'დახმარება'],
  ['გამოიმუშავებს', 'მუშაობა'],
  ['მოგვცა', 'მიცემა'],
  ['ფსიქიკის', 'გრძნობა'],
  ['მოგზაურობისთვის', 'მოგზაურობა'],
  ['მოუწია', 'საჭიროება'],
  ['განსაკუთრებით', 'განსაკუთრებული'],
  ['ერთსა', 'ერთი'],
  ['გასაგებად', 'გაგება'],
  ['უხსნის', 'ახსნა'],
  ['რაიმედ', 'რაღაც'],
  ['შეუჩერებლად', 'გაგრძელება'],
  ['ფინანსურ', 'ფული'],
  ['აგება', 'კეთება'],
  ['შემიძლია', 'შეძლება'],
  ['ისწავლოს', 'სწავლა'],
  ['ვცხოვრობ', 'ცხოვრება'],
  ['ჭურჭლის', 'ჭურჭელი'],
  ['დამტკიცება', 'დადასტურება'],
  ['შორს', 'შორი'],
  ['ლანჩის', 'ლანჩი'],
  ['საკუთრებაში', 'საკუთრება'],
  ['ჭუჭყის', 'ჭუჭყი'],
  ['მიჰყევით', 'გაყოლა'],
  ['აფრიკაში', 'აფრიკა'],
  ['ჩადება', 'დადება'],
  ['რაღაცამდე', 'რაღაც'],
  ['მიაქვს', 'ტარება'],
  ['დარეკა', 'დარეკვა'],
  ['ემსახურება', 'დახმარება'],
  ['სტუმრებისთვის', 'სტუმარი'],
  ['წარმოდგენა', 'სპექტაკლი'],
  ['უსმენენ', 'მოსმენა'],
  ['ვატარებ', 'ტარება'],
  ['გვჭირდება', 'საჭიროება'],
  ['იკეთებენ', 'კეთება'],
  ['უხდება', 'კარგი'],
  ['აკავშირებს', 'ერთად'],
  ['ჩართვა', 'მონაწილეობა'],
  ['გაწევა', 'დახმარება'],
  ['ამარტივებს', 'ადვილი'],
  ['შემქმნელი', 'შექმნა'],
  ['თანამედროვე', 'ახალი'],
  ['სრულიად', 'ძალიან'],
  ['დაპირისპირებული', 'წინააღმდეგობა'],
  ['არსზე', 'არსი'],
  ['ზევით', 'ზედა'],
  ['მეწამული', 'იისფერი'],
  ['მისალმება', 'გამარჯობა'],
  ['გამომხატველი', 'გამოხატვა'],
  ['დამავიწყდა', 'დავიწყება'],
  ['დახურე', 'დახურვა'],
  ['სატელეფონო', 'ტელეფონი'],
  ['ნორმალური', 'ჩვეულებრივი'],
  ['საკმაოდ', 'ძალიან'],
  ['შაბათობით', 'შაბათი'],
  ['დამოუკიდებლად', 'მარტო'],
  ['ცის', 'ცა'],
  ['საზოგადოებრივი', 'საერთო'],
  ['ერთობლივი', 'საერთო'],
  ['უკრავს', 'თამაში'],
  ['წონის', 'წონა'],
  ['საშუალოზე', 'საშუალო'],
  ['საფრთხისგან', 'საფრთხე'],
  ['თვალისთვის', 'თვალი'],
  ['ჰყვება', 'მოყოლა'],
  ['ხმაურის', 'ხმაური'],
  ['ბავშვებისთვისაა', 'ბავშვი'],
  ['გავყავით', 'გაყოფა'],
  ['ჩანთაშია', 'ჩანთა'],
  ['წყლისგან', 'წყალი'],
  ['პარკშია', 'პარკი'],
  ['კითხულობთ', 'კითხვა'],
  ['დახმარებისთვის', 'დახმარება'],
  ['შენი', 'შენ'],
  ['დადებითი', 'კარგი'],
  ['ყველაფერი', 'ყველა'],
  ['ცხოვრობ', 'ცხოვრება'],
  ['დაბრუნდა', 'დაბრუნება'],
  ['ჰყავთ', 'ქონა'],
  ['საუზმისთვის', 'საუზმე'],
  ['რძისგან', 'რძე'],
  ['იყიდება', 'ყიდვა'],
  ['უმატებენ', 'დამატება'],
  ['ხილისგან', 'ხილი'],
  ['კერძი', 'საკვები'],
  ['ჭრიან', 'ჭრა'],
  ['იღვიძებს', 'გაღვიძება'],
  ['რაღაცაზე', 'რაღაც'],
  ['გარკვევა', 'გაგება'],
  ['ფართოდ', 'ფართო'],
  ['სხვებზე', 'სხვა'],
  ['სახლშია', 'სახლი'],
  ['ფიქრობს', 'ფიქრი'],
  ['რისი', 'რა'],
  ['ჰყავს', 'ქონა'],
  ['სწავლისთვის', 'სწავლა'],
  ['წვიმდა', 'წვიმა'],
  ['დღევანდელი', 'დღეს'],
  ['ვვარჯიშობ', 'ვარჯიში'],
  ['კუთვნილი', 'საკუთარი'],
  ['დალიე', 'სმა'],
  ['ჭამისა', 'ჭამა'],
  ['შეამოწმა', 'შემოწმება'],
  ['აძლიერებს', 'ძლიერი'],
  ['აღებენ', 'გახსნა'],
  ['კეტავენ', 'დახურვა'],
  ['ძილისთვის', 'ძილი'],
  ['ბნელი', 'შავი'],
  ['დონე', 'სართული'],
  ['რჩება', 'დარჩენა'],
  ['შევინახე', 'შენახვა'],
  ['გასცემენ', 'მიცემა'],
  ['ვსაუბრობთ', 'საუბარი'],
  ['კომპიუტერული', 'კომპიუტერი'],
  ['მარცვლების', 'მარცვალი'],
  ['ტვირთისგან', 'ტვირთი'],
  ['ძლიერდება', 'ძლიერი'],
  ['მტკივა', 'ტკივილი'],
  ['ექიმმა', 'ექიმი'],
  ['წლების', 'წელი'],
  ['განმავლობაში', 'დრო'],
  ['ექიმის', 'ექიმი'],
  ['მუშამ', 'მუშა'],
  ['დაასრულა', 'დასრულება'],
  ['წყლისა', 'წყალი'],
  ['ცუდ', 'ცუდი'],
  ['ჯობია', 'კარგი'],
  ['გააკეთებ', 'გაკეთება'],
  ['იფიქრე', 'ფიქრი'],
  ['ვახორციელებთ', 'განხორციელება'],
  ['მუდმივ', 'მუდმივი'],
  ['ამბობენ', 'თქმა'],
  ['აზროვნებაზე', 'აზრი'],
  ['იჭერს', 'დაჭერა'],
]);

// Surface forms that look like case forms of another word but are lexicalised
// differently. Do not let the nominal fallback guess for them.
const GEORGIAN_FALLBACK_EXCEPTIONS = new Set([
  'შორის', 'გარეშე', 'შესახებ', 'მიმართ', 'მიერ', 'ქვეშ', 'ზედა', 'ქვედა',
  'გამო', 'მხოლოდ', 'მე', 'შენ', 'ის', 'ჩვენ', 'თქვენ', 'ისინი',
  'სხვა', 'ყოველ', 'ყველა',
  'როგორც', 'თავიდან',
]);

// Exact high-frequency Georgian verb forms. The nominal fallback must not guess
// verb paradigms, so this list is deliberately finite and verified against the
// dictionary lemmas it points to.
const GEORGIAN_VERB_FORMS = new Map([
  ['აქვს', 'ქონა'], ['აქვთ', 'ქონა'], ['ქონდა', 'ქონა'], ['ჰქონდა', 'ქონა'],
  ['ექნება', 'ქონა'], ['ჰქონია', 'ქონა'],
  ['არის', 'ყოფნა'], ['არიან', 'ყოფნა'], ['იყო', 'ყოფნა'], ['იქნება', 'ყოფნა'],
  ['იქნა', 'ყოფნა'], ['ვარ', 'ყოფნა'], ['ხარ', 'ყოფნა'], ['ვართ', 'ყოფნა'],
  ['ხართ', 'ყოფნა'],
  ['ცხოვრობს', 'ცხოვრება'], ['ცხოვრობენ', 'ცხოვრება'], ['ცხოვრობდა', 'ცხოვრება'],
  ['გაგრძელდა', 'გაგრძელება'], ['გრძელდება', 'გაგრძელება'],
  ['დგას', 'დგომა'], ['დგანან', 'დგომა'],
  ['იცავს', 'დაცვა'], ['იცავენ', 'დაცვა'],
  ['იწყება', 'დაწყება'], ['დაიწყო', 'დაწყება'], ['დაიწყება', 'დაწყება'],
  ['მოდის', 'მოსვლა'], ['მოდიან', 'მოსვლა'], ['მოვიდა', 'მოსვლა'],
  ['მოვიდნენ', 'მოსვლა'],
  ['სწავლობს', 'სწავლა'], ['სწავლობენ', 'სწავლა'], ['ვსწავლობ', 'სწავლა'],
  ['ვისწავლე', 'სწავლა'], ['ისწავლა', 'სწავლა'],
  ['გამოიყენება', 'გამოყენება'], ['გამოიყენებს', 'გამოყენება'],
  ['იყენებენ', 'გამოყენება'], ['გამოიყენებენ', 'გამოყენება'],
  ['იღებს', 'მიღება'], ['იღებენ', 'მიღება'], ['მიიღო', 'მიღება'],
  ['აძლევს', 'მიცემა'], ['აძლევენ', 'მიცემა'], ['იძლევა', 'მიცემა'],
  ['მისცა', 'მიცემა'], ['მისცეს', 'მიცემა'],
  ['ეხმარება', 'დახმარება'], ['ეხმარებიან', 'დახმარება'],
  ['ატარებს', 'ტარება'], ['ატარებენ', 'ტარება'],
  ['გადის', 'გავლა'], ['გავიდა', 'გავლა'], ['გავიდნენ', 'გავლა'],
  ['ინახავს', 'შენახვა'], ['ინახავენ', 'შენახვა'],
  ['ხდება', 'გახდომა'], ['გახდა', 'გახდომა'], ['გახდნენ', 'გახდომა'],
  ['ხსნის', 'გახსნა'], ['გაიხსნა', 'გახსნა'],
  ['აღნიშნავს', 'აღნიშვნა'], ['აღნიშნავენ', 'აღნიშვნა'],
  ['შეიძლება', 'შეძლება'],
  ['დასრულდა', 'დასრულება'], ['დასრულდება', 'დასრულება'],
  ['გაიზარდა', 'გაზრდა'], ['იზრდება', 'გაზრდა'],
  ['მოხდა', 'მოხდენა'], ['მოხდება', 'მოხდენა'], ['ახდენს', 'მოხდენა'],
  ['მუშაობს', 'მუშაობა'], ['მუშაობენ', 'მუშაობა'], ['ვმუშაობ', 'მუშაობა'],
  ['ვმუშაობთ', 'მუშაობა'], ['მუშაობდა', 'მუშაობა'], ['იმუშავა', 'მუშაობა'],
  ['მიდის', 'წასვლა'], ['მიდიან', 'წასვლა'],
  ['აკეთებს', 'კეთება'], ['აკეთებენ', 'კეთება'], ['ვაკეთებ', 'კეთება'],
  ['გააკეთა', 'კეთება'],
  ['წერს', 'წერა'], ['წერენ', 'წერა'], ['ვწერ', 'წერა'], ['დავწერე', 'წერა'],
  ['კითხულობს', 'კითხვა'], ['კითხულობენ', 'კითხვა'], ['ვკითხულობ', 'კითხვა'],
  ['ჭამს', 'ჭამა'], ['ჭამენ', 'ჭამა'], ['ვჭამ', 'ჭამა'],
  ['სვამს', 'სმა'], ['სვამენ', 'სმა'], ['ვსვამ', 'სმა'],
  ['ცვლის', 'შეცვლა'], ['შეიცვალა', 'შეცვლა'],
  ['ჩანს', 'ჩვენება'],
  ['მოითხოვს', 'მოთხოვნა'],
  ['იწვევს', 'გამოწვევა'],
  ['მიყვარს', 'სიყვარული'],
  ['დარჩა', 'დარჩენა'],
  ['ვთქვი', 'თქმა'],
  ['გამოხატავს', 'გამოხატვა'], ['გამოხატავენ', 'გამოხატვა'],
  ['მდებარეობს', 'მდებარეობა'], ['მდებარეობენ', 'მდებარეობა'],
  ['ჩავიცვი', 'ჩაცმა'], ['ჩაიცვა', 'ჩაცმა'],
  ['ეხება', 'შეხება'], ['ეხებიან', 'შეხება'],
  ['იკვლევს', 'კვლევა'], ['იკვლევენ', 'კვლევა'],
  ['მოძრაობს', 'მოძრაობა'], ['მოძრაობენ', 'მოძრაობა'],
  ['გაიმართა', 'გამართვა'], ['გაიმართება', 'გამართვა'],
  ['ჩატარდა', 'ჩატარება'], ['ჩატარდება', 'ჩატარება'],
  ['მაქვს', 'ქონა'], ['გაქვს', 'ქონა'], ['გვაქვს', 'ქონა'],
  ['გაქვთ', 'ქონა'],
  ['მიღებული', 'მიღება'],
  ['გადასცემს', 'გადაცემა'], ['გადასცემენ', 'გადაცემა'],
  ['იყენებს', 'გამოყენება'], ['იყენებენ', 'გამოყენება'],
  ['თამაშობენ', 'თამაში'], ['თამაშობს', 'თამაში'],
  ['უდრის', 'ტოლობა'],
  ['კიდია', 'კიდება'],
  ['მოქმედებს', 'მოქმედება'], ['მოქმედებენ', 'მოქმედება'],
  ['გასაგები', 'გაგება'],
  ['განსაზღვრავს', 'განსაზღვრა'], ['განსაზღვრავენ', 'განსაზღვრა'],
  ['ცენტრშია', 'ცენტრი'],
  ['იზომება', 'გაზომვა'], ['იზომებიან', 'გაზომვა'],
  ['ჩანდა', 'ჩვენება'],
  ['ამზადებს', 'მომზადება'], ['ამზადებენ', 'მომზადება'],
]);

function georgianCandidates(token) {
  const verb = GEORGIAN_VERB_FORMS.get(token);
  if (verb) return new Set([verb]);
  if (GEORGIAN_FALLBACK_EXCEPTIONS.has(token)) return new Set();

  const candidates = new Set();
  const add = (candidate) => {
    if (candidate && candidate.length >= 2) candidates.add(candidate);
  };
  const bases = new Set([token]);

  for (const clitic of GEORGIAN_CLITICS) {
    if (token.endsWith(clitic) && token.length - clitic.length >= 2) {
      bases.add(token.slice(0, -clitic.length));
    }
  }

  for (const base of bases) {
    add(base);

    // Copula -ა after a vowel: წიგნია -> წიგნი, მაგიდაა -> მაგიდა.
    // Restrict this to vowel + ა so adjectives such as წინა are not reduced.
    if (/[იაოე]ა$/u.test(base)) add(base.slice(0, -1));

    for (const [suffix, minStem] of GEORGIAN_CASE_SUFFIXES) {
      if (!base.endsWith(suffix)) continue;
      const stem = base.slice(0, -suffix.length);
      if (stem.length < minStem) continue;
      for (const ending of GEORGIAN_STEM_ENDINGS) add(`${stem}${ending}`);
      const irregular = GEORGIAN_IRREGULAR_LEMMAS.get(stem);
      if (irregular) add(irregular);
    }

    const irregular = GEORGIAN_IRREGULAR_LEMMAS.get(base);
    if (irregular) add(irregular);
  }

  return candidates;
}


// German articles, determiners and pronouns are highly inflected and are not
// stored as dictionary entries. They are closed-class forms, not coverage gaps.
const GERMAN_CLOSED_CLASS = new Set(`
der die das den dem des ein eine einen einem einer eines kein keine keinen
keinem keiner keines mein meine meinen meinem meiner meines dein deine deinen
deinem deiner deines sein seine seinen seinem seiner seines ihr ihre ihren
ihrem ihrer ihres unser unsere unseren unserem unserer unseres euer eure euren
eurem eurer eures dieser diese diesen diesem dieser dieses jener jene jenen
jenem jener jenes welcher welche welchen welchem welcher welches man jemand
niemand etwas nichts alle alles viele vielen viel wenige wenigen einige
einigen andere anderen anderes anderm ich du er sie es wir mich dich sich uns
euch mir dir ihm ihnen wem wen wessen im am um zum zur vom beim ins ans aufs
durchs fürs ums als wie wenn dass ob weil aber oder und doch auch nur noch
schon sehr mehr weniger mit ohne für gegen über unter vor nach bei aus von zu
in an auf durch um bis seit während wegen trotz statt außer hinter neben
zwischen jemandem jemanden solche mehrere allen sodass
`.split(/\s+/).filter(Boolean).map(normalize));

// German verbs are not stored with their inflected forms (COSYtools owns the
// full paradigms), so the audit maps the common irregular forms back to their
// infinitives. Regular forms are handled by germanVerbCandidates.
const GERMAN_IRREGULAR_LEMMAS = new Map(Object.entries({
  bin: 'sein', bist: 'sein', ist: 'sein', sind: 'sein', seid: 'sein',
  war: 'sein', warst: 'sein', waren: 'sein', wart: 'sein', gewesen: 'sein',
  sei: 'sein', seien: 'sein',
  habe: 'haben', hast: 'haben', hat: 'haben', haben: 'haben', habt: 'haben',
  hatte: 'haben', hattest: 'haben', hatten: 'haben', hattet: 'haben', gehabt: 'haben',
  werde: 'werden', wirst: 'werden', wird: 'werden', werden: 'werden',
  werdet: 'werden', wurde: 'werden', wurdest: 'werden', wurden: 'werden',
  wurdet: 'werden', geworden: 'werden',
  kann: 'können', kannst: 'können', können: 'können', könnt: 'können',
  konnte: 'können', konntest: 'können', konnten: 'können', konntet: 'können',
  gekonnt: 'können',
  muss: 'müssen', musst: 'müssen', müssen: 'müssen', musste: 'müssen',
  musstest: 'müssen', mussten: 'müssen', musstet: 'müssen', gemusst: 'müssen',
  will: 'wollen', willst: 'wollen', wollen: 'wollen', wollt: 'wollen',
  wollte: 'wollen', wolltest: 'wollen', wollten: 'wollen', wolltet: 'wollen',
  gewollt: 'wollen',
  soll: 'sollen', sollst: 'sollen', sollen: 'sollen', sollt: 'sollen',
  sollte: 'sollen', solltest: 'sollen', sollten: 'sollen', solltet: 'sollen',
  gesollt: 'sollen',
  darf: 'dürfen', darfst: 'dürfen', dürfen: 'dürfen', dürft: 'dürfen',
  durfte: 'dürfen', durftest: 'dürfen', durften: 'dürfen', durftet: 'dürfen',
  gedurft: 'dürfen',
  mag: 'mögen', magst: 'mögen', mögen: 'mögen', mögt: 'mögen',
  mochte: 'mögen', mochtest: 'mögen', mochten: 'mögen', mochtet: 'mögen',
  gemocht: 'mögen',
  weiß: 'wissen', weißt: 'wissen', wissen: 'wissen', wisst: 'wissen',
  wusste: 'wissen', wusstest: 'wissen', wussten: 'wissen', wusstet: 'wissen',
  gewusst: 'wissen',
  tue: 'tun', tust: 'tun', tut: 'tun', tat: 'tun', taten: 'tun', getan: 'tun',
  isst: 'essen', esse: 'essen', esst: 'essen', ass: 'essen', assen: 'essen',
  gegessen: 'essen',
  trinkt: 'trinken', trinke: 'trinken', trinkst: 'trinken', trinken: 'trinken',
  trank: 'trinken', tranken: 'trinken', getrunken: 'trinken',
  spricht: 'sprechen', spreche: 'sprechen', sprichst: 'sprechen',
  sprechen: 'sprechen', sprach: 'sprechen', sprachen: 'sprechen',
  gesprochen: 'sprechen',
  liest: 'lesen', lese: 'lesen', lesen: 'lesen', las: 'lesen', lasen: 'lesen',
  gelesen: 'lesen',
  fährt: 'fahren', fahre: 'fahren', fährst: 'fahren', fahren: 'fahren',
  fuhr: 'fahren', fuhren: 'fahren', gefahren: 'fahren',
  schläft: 'schlafen', schlafe: 'schlafen', schlafen: 'schlafen',
  schlief: 'schlafen', schliefen: 'schlafen', geschlafen: 'schlafen',
  nimmt: 'nehmen', nehme: 'nehmen', nimmst: 'nehmen', nehmen: 'nehmen',
  nahm: 'nehmen', nahmen: 'nehmen', genommen: 'nehmen',
  gibt: 'geben', gebe: 'geben', gibst: 'geben', geben: 'geben', gab: 'geben',
  gaben: 'geben', gegeben: 'geben',
  hilft: 'helfen', helfe: 'helfen', hilfst: 'helfen', helfen: 'helfen',
  half: 'helfen', halfen: 'helfen', geholfen: 'helfen',
  wirft: 'werfen', werfe: 'werfen', wirfst: 'werfen', werfen: 'werfen',
  warf: 'werfen', warfen: 'werfen', geworfen: 'werfen',
  trifft: 'treffen', treffe: 'treffen', triffst: 'treffen', treffen: 'treffen',
  traf: 'treffen', trafen: 'treffen', getroffen: 'treffen',
  hält: 'halten', halte: 'halten', hältst: 'halten', halten: 'halten',
  hielt: 'halten', hielten: 'halten', gehalten: 'halten',
  lässt: 'lassen', lasse: 'lassen', lassen: 'lassen', ließ: 'lassen',
  ließen: 'lassen', gelassen: 'lassen',
  fällt: 'fallen', falle: 'fallen', fällst: 'fallen', fallen: 'fallen',
  fiel: 'fallen', fielen: 'fallen', gefallen: 'fallen',
  wächst: 'wachsen', wachse: 'wachsen', wachsen: 'wachsen', wuchs: 'wachsen',
  wuchsen: 'wachsen', gewachsen: 'wachsen',
  wäscht: 'waschen', wasche: 'waschen', waschen: 'waschen', wusch: 'waschen',
  wuschen: 'waschen', gewaschen: 'waschen',
  backt: 'backen', backe: 'backen', backen: 'backen', buk: 'backen',
  buken: 'backen', gebacken: 'backen',
  gräbt: 'graben', grabe: 'graben', graben: 'graben', grub: 'graben',
  gruben: 'graben', gegraben: 'graben',
  lädt: 'laden', lade: 'laden', laden: 'laden', lud: 'laden', luden: 'laden',
  geladen: 'laden',
  schlägt: 'schlagen', schlage: 'schlagen', schlagen: 'schlagen',
  schlug: 'schlagen', schlugen: 'schlagen', geschlagen: 'schlagen',
  trägt: 'tragen', trage: 'tragen', tragen: 'tragen', trug: 'tragen',
  trugen: 'tragen', getragen: 'tragen',
  empfiehlt: 'empfehlen', empfehle: 'empfehlen', empfehlen: 'empfehlen',
  empfahl: 'empfehlen', empfahlen: 'empfehlen', empfohlen: 'empfehlen',
  stirbt: 'sterben', sterbe: 'sterben', sterben: 'sterben', starb: 'sterben',
  starben: 'sterben', gestorben: 'sterben',
  beginnt: 'beginnen', beginne: 'beginnen', beginnen: 'beginnen',
  begann: 'beginnen', begannen: 'beginnen', begonnen: 'beginnen',
  gewinnt: 'gewinnen', gewinne: 'gewinnen', gewinnen: 'gewinnen',
  gewann: 'gewinnen', gewannen: 'gewinnen', gewonnen: 'gewinnen',
  schwimmt: 'schwimmen', schwimme: 'schwimmen', schwimmen: 'schwimmen',
  schwamm: 'schwimmen', schwammen: 'schwimmen', geschwommen: 'schwimmen',
  läuft: 'laufen', laufe: 'laufen', laufen: 'laufen', lief: 'laufen',
  liefen: 'laufen', gelaufen: 'laufen',
  ruft: 'rufen', rufe: 'rufen', rufen: 'rufen', rief: 'rufen', riefen: 'rufen',
  gerufen: 'rufen',
  heißt: 'heißen', heiße: 'heißen', heißen: 'heißen', hieß: 'heißen',
  hießen: 'heißen', geheißen: 'heißen',
  sieht: 'sehen', sehe: 'sehen', siehst: 'sehen', sehen: 'sehen', sah: 'sehen',
  sahen: 'sehen', gesehen: 'sehen',
  geht: 'gehen', gehe: 'gehen', gehst: 'gehen', gehen: 'gehen', ging: 'gehen',
  gingen: 'gehen', gegangen: 'gehen',
  steht: 'stehen', stehe: 'stehen', stehst: 'stehen', stehen: 'stehen',
  stand: 'stehen', standen: 'stehen', gestanden: 'stehen',
  kommt: 'kommen', komme: 'kommen', kommst: 'kommen', kommen: 'kommen',
  kam: 'kommen', kamen: 'kommen', gekommen: 'kommen',
  bleibt: 'bleiben', bleibe: 'bleiben', bleiben: 'bleiben', blieb: 'bleiben',
  blieben: 'bleiben', geblieben: 'bleiben',
  bringt: 'bringen', bringe: 'bringen', bringen: 'bringen', brachte: 'bringen',
  brachten: 'bringen', gebracht: 'bringen',
  denkt: 'denken', denke: 'denken', denken: 'denken', dachte: 'denken',
  dachten: 'denken', gedacht: 'denken',
  findet: 'finden', finde: 'finden', finden: 'finden', fand: 'finden',
  fanden: 'finden', gefunden: 'finden',
  liegt: 'liegen', liege: 'liegen', liegen: 'liegen', lag: 'liegen',
  lagen: 'liegen', gelegen: 'liegen',
  misst: 'messen', messe: 'messen', messen: 'messen', maß: 'messen',
  maßen: 'messen', gemessen: 'messen',
  gilt: 'gelten', gelte: 'gelten', gelten: 'gelten', galt: 'gelten',
  galten: 'gelten', gegolten: 'gelten',
  frisst: 'fressen', fresse: 'fressen', fressen: 'fressen', fraß: 'fressen',
  fraßen: 'fressen', gefressen: 'fressen',
  beträgt: 'betragen', betrage: 'betragen', betragen: 'betragen',
  betrug: 'betragen', betrugen: 'betragen',
  regnet: 'regnen', regne: 'regnen', regnen: 'regnen', regnete: 'regnen',
  geregnet: 'regnen',
  verwendet: 'verwenden', verwende: 'verwenden', verwenden: 'verwenden',
  verwendete: 'verwenden', verwendeten: 'verwenden',
  stammt: 'stammen', stamme: 'stammen', stammen: 'stammen', stammte: 'stammen',
  stammten: 'stammen', gestammt: 'stammen',
  betrifft: 'betreffen', betreffe: 'betreffen', betreffen: 'betreffen',
  betraf: 'betreffen', betrafen: 'betreffen', betroffen: 'betreffen',
  empfindet: 'empfinden', empfinde: 'empfinden', empfinden: 'empfinden',
  empfand: 'empfinden', empfanden: 'empfinden', empfunden: 'empfinden',
  dauert: 'dauern', dauere: 'dauern', dauern: 'dauern', dauerte: 'dauern',
  dauerten: 'dauern', gedauert: 'dauern',
  wohnt: 'wohnen', wohne: 'wohnen', wohnen: 'wohnen', wohnte: 'wohnen',
  wohnten: 'wohnen', gewohnt: 'wohnen',
  schmeckt: 'schmecken', schmecke: 'schmecken', schmecken: 'schmecken',
  schmeckte: 'schmecken', geschmeckt: 'schmecken',
  schützt: 'schützen', schütze: 'schützen', schützen: 'schützen',
  schützte: 'schützen', geschützt: 'schützen',
  verbindet: 'verbinden', verbinde: 'verbinden', verbinden: 'verbinden',
  verband: 'verbinden', verbanden: 'verbinden', verbunden: 'verbinden',
  bewegt: 'bewegen', bewege: 'bewegen', bewegen: 'bewegen',
  bewegte: 'bewegen', bewegten: 'bewegen', bewegt: 'bewegen',
}).map(([form, lemma]) => [normalize(form), normalize(lemma)]));

const GERMAN_VERB_SUFFIXES = ['est', 'et', 'st', 'en', 'te', 'test', 'ten', 'tet', 'e', 't', 'end'];

function germanVerbCandidates(token) {
  const candidates = new Set();
  const irregular = GERMAN_IRREGULAR_LEMMAS.get(token);
  if (irregular) candidates.add(irregular);
  for (const suffix of GERMAN_VERB_SUFFIXES) {
    if (!token.endsWith(suffix) || token.length - suffix.length < 3) continue;
    const base = token.slice(0, -suffix.length);
    for (const infinitive of ['en', 'n', 'eln', 'ern']) candidates.add(base + infinitive);
  }
  if (token.startsWith('ge') && token.length > 4) {
    const base = token.slice(2);
    for (const suffix of ['t', 'en', 'et']) {
      if (!base.endsWith(suffix) || base.length - suffix.length < 3) continue;
      const stem = base.slice(0, -suffix.length);
      for (const infinitive of ['en', 'n', 'eln', 'ern']) candidates.add(stem + infinitive);
    }
  }
  return candidates;
}

const GERMAN_ADJECTIVE_SUFFIXES = ['sten', 'stem', 'ster', 'stes', 'ste', 'en', 'em', 'er', 'es', 'e'];

function germanAdjectiveCandidates(token) {
  const candidates = new Set();
  for (const suffix of GERMAN_ADJECTIVE_SUFFIXES) {
    if (!token.endsWith(suffix) || token.length - suffix.length < 3) continue;
    candidates.add(token.slice(0, -suffix.length));
  }
  return candidates;
}

const GERMAN_NOUN_SUFFIXES = ['n', 'en', 'es', 's', 'e', 'er', 'ern'];

function germanNounCandidates(token) {
  const candidates = new Set();
  for (const suffix of GERMAN_NOUN_SUFFIXES) {
    if (!token.endsWith(suffix) || token.length - suffix.length < 3) continue;
    candidates.add(token.slice(0, -suffix.length));
  }
  return candidates;
}

const GERMAN_NUMBER_SUFFIXES = ['ten', 'ter', 'tes', 'tem', 'te', 'n', 'r', 's', 'm', 'e'];

function germanNumberCandidates(token) {
  const candidates = new Set();
  for (const suffix of GERMAN_NUMBER_SUFFIXES) {
    if (!token.endsWith(suffix) || token.length - suffix.length < 3) continue;
    candidates.add(token.slice(0, -suffix.length));
  }
  return candidates;
}


function tatarCandidates(token) {
  const candidates = new Set();
  const addVerbStems = (stem) => {
    for (const ending of TATAR_VERB_ENDINGS) candidates.add(`${stem}${ending}`);
  };
  const visit = (word, depth) => {
    if (depth >= 2) return;
    for (const [suffix, minStem] of TATAR_INFLECTION_SUFFIXES) {
      if (!word.endsWith(suffix)) continue;
      const stem = word.slice(0, -suffix.length);
      if (stem.length < minStem) continue;
      candidates.add(stem);
      visit(stem, depth + 1);
    }
    for (const [suffix, minStem] of TATAR_VERB_SUFFIXES) {
      if (!word.endsWith(suffix)) continue;
      const stem = word.slice(0, -suffix.length);
      if (stem.length < minStem) continue;
      addVerbStems(stem);
      visit(stem, depth + 1);
    }
  };
  visit(token, 0);
  return candidates;
}

// Chuvash is agglutinative, so the exact-token lookup treats ordinary case,
// plural, possessive and verb forms as unknown. The fallback only proposes
// stems; a candidate still has to exist in the Chuvash index.
const CHUVASH_INFLECTION_SUFFIXES = [
  ['сенчен', 2], ['сенче', 2], ['сене', 2], ['семпе', 2], ['сен', 2], ['сем', 2],
  ['ран', 2], ['рен', 2], ['тан', 2], ['тен', 2], ['тра', 2], ['тре', 2],
  ['ра', 2], ['ре', 2], ['та', 2], ['те', 2], ['на', 2], ['не', 2],
  ['ӑн', 2], ['ӗн', 2], ['па', 2], ['пе', 2], ['шӑн', 2], ['шӗн', 2],
  ['сӑр', 2], ['сӗр', 2], ['алла', 2], ['елле', 2], ['лла', 2], ['лле', 2],
  ['чен', 2], ['ччен', 2], ['ӑмӑр', 2], ['ӗмӗр', 2], ['ӑм', 2], ['ӗм', 2],
  ['ӗнче', 2], ['инче', 2], ['ӗнчен', 2], ['инчен', 2],
  ['ӑв', 2], ['ӗв', 2], ['у', 2], ['ӳ', 2], ['и', 2], ['ӗ', 2],
  ['ла', 3], ['ле', 3], ['а', 2], ['е', 2], ['хи', 2], ['ри', 2], ['ти', 2], ['чи', 2], ['лӑ', 2], ['лӗ', 2],
];

// Verb endings propose the infinitive (stem + -ма/-ме). They do not add the
// bare stem, so a noun such as апат cannot be mistaken for an unrelated verb.
const CHUVASH_VERB_SUFFIXES = [
  ['атӑп', 2], ['етӗп', 2], ['тӑп', 2], ['тӗп', 2],
  ['рӑмӑр', 2], ['рӗмӗр', 2], ['тӑмӑр', 2], ['тӗмӗр', 2],
  ['рӑм', 2], ['рӗм', 2], ['тӑм', 2], ['тӗм', 2],
  ['малли', 2], ['мелли', 2], ['масӑр', 2], ['месӗр', 2],
  ['асӑр', 2], ['есӗр', 2], ['ман', 2], ['мен', 2],
  ['нинчен', 2], ['нинче', 2], ['нисен', 2], ['нисем', 2],
  ['нипе', 2], ['нине', 2], ['акан', 2], ['екен', 2],
  ['ани', 2], ['ени', 2], ['рӑн', 2], ['рӗн', 2],
  ['аҫҫӗ', 2], ['еҫҫӗ', 2], ['ать', 2], ['ет', 2], ['ҫҫӗ', 2], ['кан', 2], ['кен', 2],
  ['сан', 2], ['сен', 2], ['са', 2], ['се', 2],
  ['ас', 2], ['ес', 2],
  ['ччӗ', 2], ['чӗ', 2], ['ни', 2], ['нӑ', 2], ['нӗ', 2], ['рӗ', 2], ['рӑ', 2], ['ть', 2],
  ['ма', 2], ['ме', 2],
];

const CHUVASH_VERB_ENDINGS = ['ма', 'ме'];

function chuvashCandidates(token) {
  const candidates = new Set();
  const addVerbStems = (stem) => {
    for (const ending of CHUVASH_VERB_ENDINGS) candidates.add(`${stem}${ending}`);
  };
  const addPossessiveStems = (word) => {
    if (word.endsWith('чӗ') && word.length >= 4) candidates.add(`${word.slice(0, -2)}т`);
    if (word.endsWith('и') && word.length >= 3) {
      const stem = word.slice(0, -1);
      candidates.add(`${stem}а`);
      candidates.add(`${stem}ӑ`);
    }
    if (word.endsWith('ӗ') && word.length >= 3) candidates.add(`${word.slice(0, -1)}е`);
  };
  addPossessiveStems(token);
  const visit = (word, depth) => {
    if (depth >= 2) return;
    for (const [suffix, minStem] of CHUVASH_INFLECTION_SUFFIXES) {
      if (!word.endsWith(suffix)) continue;
      const stem = word.slice(0, -suffix.length);
      if (stem.length < minStem) continue;
      candidates.add(stem);
      visit(stem, depth + 1);
    }
    for (const [suffix, minStem] of CHUVASH_VERB_SUFFIXES) {
      if (!word.endsWith(suffix)) continue;
      const stem = word.slice(0, -suffix.length);
      if (stem.length < minStem) continue;
      addVerbStems(stem);
      visit(stem, depth + 1);
    }
  };
  visit(token, 0);
  return candidates;
}

function lookupLevel(map, token, language) {
  if (!map) return null;
  if (map.has(token)) return map.get(token).level;
  if (language === 'en') {
    for (const candidate of englishCandidates(token)) {
      if (map.has(candidate)) return map.get(candidate).level;
    }
  }
  if (language === 'tt') {
    for (const candidate of tatarCandidates(token)) {
      if (map.has(candidate)) return map.get(candidate).level;
    }
  }
  if (language === 'ka') {
    for (const candidate of georgianCandidates(token)) {
      if (map.has(candidate)) return map.get(candidate).level;
    }
  }
  if (language === 'cv') {
    for (const candidate of chuvashCandidates(token)) {
      if (map.has(candidate)) return map.get(candidate).level;
    }
  }
  if (language === 'fr') {
    const elided = FRENCH_ELISIONS.get(token);
    if (elided && map.has(elided)) return map.get(elided).level;
    for (const candidate of frenchVerbCandidates(token)) {
      const hit = map.get(candidate);
      if (hit && hit.form === 'verb') return hit.level;
    }
  }
  if (language === 'de') {
    const irregular = GERMAN_IRREGULAR_LEMMAS.get(token);
    if (irregular) {
      const hit = map.get(irregular);
      if (hit) return hit.level;
    }
    for (const candidate of germanVerbCandidates(token)) {
      const hit = map.get(candidate);
      if (hit && hit.form === 'verb') return hit.level;
    }
    for (const candidate of germanAdjectiveCandidates(token)) {
      const hit = map.get(candidate);
      if (hit && hit.form === 'adjective') return hit.level;
    }
    for (const candidate of germanNounCandidates(token)) {
      const hit = map.get(candidate);
      if (hit && hit.form === 'noun') return hit.level;
    }
    for (const candidate of germanNumberCandidates(token)) {
      const hit = map.get(candidate);
      if (hit && hit.form === 'number') return hit.level;
    }
  }
  return null;
}

function scriptOf(text) {
  const found = new Set();
  for (const [name, pattern] of Object.entries(SCRIPT_PATTERNS)) {
    if (pattern.test(text)) found.add(name);
  }
  return found;
}

function isRomanNumeral(token) {
  return /^[IVXLCDM]+$/i.test(token) && token.length <= 6;
}

function stripRomanNumerals(text) {
  return text.replace(/\b[IVXLCDM]{1,6}\b/g, ' ');
}

function isEnglishContamination(text) {
  const tokens = tokenize(text).filter((token) => token.length >= 3);
  if (!tokens.length) return false;
  const markers = tokens.filter((token) => ENGLISH_MARKERS.has(token));
  return markers.length >= 3 && markers.length / tokens.length > 0.25;
}

function collect(entries) {
  const index = buildLanguageIndex(entries);
  const closedClass = buildClosedClass(entries);
  const results = {
    definitionContainsHeadword: [],
    definitionEqualsHeadword: [],
    wrongScript: [],
    chuvashLatin: [],
    englishInNonEnglish: [],
    aboveLevel: [],
    unknownWords: [],
    longSentences: [],
    byLanguage: {},
  };

  for (const { entry, file } of entries) {
    const language = entry.language;
    const headwordTokens = tokenize(entry.word || '');
    const closed = new Set(closedClass.get(language) || []);
    if (language === 'de') {
      for (const token of GERMAN_CLOSED_CLASS) closed.add(token);
    }
    if (language === 'fr') {
      // Contraction and tokenizer fragments of aujourd'hui.
      for (const token of ['aux', 'aujourd', 'hui']) closed.add(token);
    }
    const languageIndex = index.get(language);
    const record = {
      id: entry.id,
      language,
      level: entry.level,
      form: (entry.form || entry.pos),
      file: path.relative(rootDir, file).replace(/\\/g, '/'),
    };

    if (!results.byLanguage[language]) {
      results.byLanguage[language] = {
        entries: 0,
        definitionContainsHeadword: 0,
        wrongScript: 0,
        chuvashLatin: 0,
        englishInNonEnglish: 0,
        aboveLevel: 0,
        unknownWords: 0,
        longSentences: 0,
      };
    }
    results.byLanguage[language].entries += 1;

    const views = Object.entries(entry.cefr_views || {});
    for (const [viewLevel, view] of views) {
      const viewRecord = { ...record, level: viewLevel };
      for (const definition of view.definitions || []) {
        if (containsSequence(definition, headwordTokens)) {
          results.definitionContainsHeadword.push({ ...viewRecord, text: definition });
          results.byLanguage[language].definitionContainsHeadword += 1;
          if (normalize(definition).trim() === normalize(entry.word || '').trim()) {
            results.definitionEqualsHeadword.push({ ...viewRecord, text: definition });
          }
        }
      }
    }

    for (const [viewLevel, view] of views) {
      const viewRecord = { ...record, level: viewLevel };
      for (const field of ['definitions', 'examples']) {
        for (const text of view[field] || []) {
          const expected = EXPECTED_SCRIPT[language];
          let scriptText = text;
          if (language === 'cv' && /[ăĕçÿĂĔÇŸ]/.test(text)) {
            results.chuvashLatin.push({ ...viewRecord, field, text });
            results.byLanguage[language].chuvashLatin += 1;
            scriptText = scriptText.replace(CHUVASH_LATIN_SUBSTITUTIONS, '');
          }
          if (expected && expected !== 'latin') {
            scriptText = stripRomanNumerals(scriptText);
          }
          const scripts = scriptOf(scriptText);
          if (expected) {
            const wrong = [...scripts].filter((script) => script !== expected);
            if (wrong.length && !SCRIPT_EXCEPTION_NOTES.has(entry.id)) {
              results.wrongScript.push({ ...viewRecord, field, text, scripts: wrong });
              results.byLanguage[language].wrongScript += 1;
            }
          }
          if (language !== 'en' && expected === 'latin' && isEnglishContamination(text)) {
            results.englishInNonEnglish.push({ ...viewRecord, field, text });
            results.byLanguage[language].englishInNonEnglish += 1;
          }
        }
      }
    }

    for (const [viewLevel, view] of views) {
      const viewRecord = { ...record, level: viewLevel };
      const level = LEVEL_VALUE[viewLevel];
      if (!level) continue;
      for (const field of ['definitions', 'examples']) {
        for (const text of view[field] || []) {
          let content = 0;
          let above = 0;
          let unknown = 0;
          const aboveWords = [];
          const unknownWords = [];
          for (const token of wordTokens(text)) {
            if (token.length < 3) continue;
            if (closed.has(token)) continue;
            if (headwordTokens.includes(token)) continue;
            if (isRomanNumeral(token)) continue;
            content += 1;
            const tokenLevel = lookupLevel(languageIndex, token, language);
            if (tokenLevel === null) {
              unknown += 1;
              if (unknownWords.length < 8) unknownWords.push(token);
            } else if (tokenLevel > level) {
              above += 1;
              if (aboveWords.length < 8) aboveWords.push(`${token}:${LEVEL_NAME[tokenLevel]}`);
            }
          }
          if (content === 0) continue;
          const aboveShare = above / content;
          const unknownShare = unknown / content;
          if (above >= 2 && aboveShare >= 0.15) {
            results.aboveLevel.push({
              ...viewRecord,
              field,
              text,
              above,
              content,
              share: Number(aboveShare.toFixed(3)),
              words: aboveWords,
            });
            results.byLanguage[language].aboveLevel += 1;
          }
          if (unknown >= 3 && unknownShare >= 0.4) {
            results.unknownWords.push({
              ...viewRecord,
              field,
              text,
              unknown,
              content,
              share: Number(unknownShare.toFixed(3)),
              words: unknownWords,
            });
            results.byLanguage[language].unknownWords += 1;
          }
          const limit = SENTENCE_LIMIT[viewLevel];
          const maxSentence = Math.max(...sentenceWordCounts(text), 0);
          if (limit && maxSentence > limit) {
            results.longSentences.push({
              ...viewRecord,
              field,
              text,
              maxSentence,
              limit,
            });
            results.byLanguage[language].longSentences += 1;
          }
        }
      }
    }
  }

  return results;
}

function countByLanguage(items) {
  const counts = new Map();
  for (const item of items) counts.set(item.language, (counts.get(item.language) || 0) + 1);
  return counts;
}

function tableRows(counts, languages) {
  return languages.map((language) => `| ${language} | ${counts.get(language) || 0} |`).join('\n');
}

function sampleList(items, limit = 30) {
  return items.slice(0, limit).map((item) => {
    const location = `${item.id} (${item.level}, ${item.field || 'definitions'})`;
    const extra = item.words ? ` [${item.words.join(', ')}]` : '';
    return `- \`${location}\`: ${item.text}${extra}`;
  }).join('\n');
}

function writeReport(results, languages) {
  const totalEntries = languages.reduce((sum, language) => sum + (results.byLanguage[language]?.entries || 0), 0);
  const lines = [];
  lines.push('# Content-rule audit');
  lines.push('');
  lines.push('Generated by `npm run audit:content`. Report-only: this file does not fail `npm run validate`.');
  lines.push('');
  lines.push('The audit checks three rules:');
  lines.push('');
  lines.push('1. A definition must not contain its own headword.');
  lines.push('2. Definitions and examples must be monolingual.');
  lines.push('3. Definitions and examples should be understandable at the entry CEFR level.');
  lines.push('');
  lines.push('The CEFR check is a heuristic. It looks up content words in the same language dictionary and compares their level with the entry level. Closed-class words are excluded. Unknown words are reported separately because they usually mean the language coverage is incomplete, not that the sentence is wrong.');
  lines.push('');
  lines.push('## Summary');
  lines.push('');
  lines.push('| Check | Entries/strings |');
  lines.push('| --- | ---: |');
  lines.push(`| Entries scanned | ${totalEntries} |`);
  lines.push(`| Definitions containing the headword | ${results.definitionContainsHeadword.length} |`);
  lines.push(`| Definitions equal to the headword | ${results.definitionEqualsHeadword.length} |`);
  lines.push(`| Wrong-script strings | ${results.wrongScript.length} |`);
  lines.push(`| Chuvash Latin substitutions | ${results.chuvashLatin.length} |`);
  lines.push(`| English-looking strings in non-English entries | ${results.englishInNonEnglish.length} |`);
  lines.push(`| Strings with above-level content words | ${results.aboveLevel.length} |`);
  lines.push(`| Strings with many unknown words | ${results.unknownWords.length} |`);
  lines.push(`| Sentences above the level length limit | ${results.longSentences.length} |`);
  lines.push('');
  lines.push('## By language');
  lines.push('');
  lines.push('| Language | Entries | Def. contains headword | Wrong script | Chuvash Latin | English markers | Above-level | Unknown-heavy | Long sentences |');
  lines.push('| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
  for (const language of languages) {
    const row = results.byLanguage[language];
    lines.push(`| ${language} | ${row.entries} | ${row.definitionContainsHeadword} | ${row.wrongScript} | ${row.chuvashLatin} | ${row.englishInNonEnglish} | ${row.aboveLevel} | ${row.unknownWords} | ${row.longSentences} |`);
  }
  lines.push('');
  lines.push('All columns except `Entries` count definition/example strings, not unique entries. One entry can contribute both a definition and an example.');
  lines.push('');
  lines.push('## 1. Definitions containing the headword');
  lines.push('');
  lines.push('These are exact token-sequence matches after accent folding. They are the clearest violations of the rule and should be fixed first.');
  lines.push('');
  lines.push(sampleList(results.definitionContainsHeadword, 80) || 'None.');
  lines.push('');
  lines.push('## 2. Monolingual check');
  lines.push('');
  lines.push('### 2.1 Wrong script');
  lines.push('');
  lines.push(sampleList(results.wrongScript, 80) || 'None.');
  lines.push('');
  if (SCRIPT_EXCEPTION_NOTES.size) {
    lines.push('Accepted exceptions:');
    for (const [id, note] of SCRIPT_EXCEPTION_NOTES) {
      lines.push(`- \`${id}\` (${note})`);
    }
  }
  lines.push('');
  lines.push('### 2.2 Chuvash Latin substitutions');
  lines.push('');
  lines.push('Chuvash Cyrillic uses `ӑ ӗ ҫ ӳ`. These strings use the Latin lookalikes `ă ĕ ç ÿ` instead, producing mixed-script text. This is a systematic orthography defect, not a foreign-language contamination.');
  lines.push('');
  lines.push(sampleList(results.chuvashLatin, 40) || 'None.');
  lines.push('');
  lines.push('### 2.3 English-looking strings in non-English entries');
  lines.push('');
  lines.push(sampleList(results.englishInNonEnglish, 40) || 'None.');
  lines.push('');
  lines.push('## 3. CEFR readability');
  lines.push('');
  lines.push('### 3.1 Strings with above-level content words');
  lines.push('');
  lines.push('A string is listed when it has at least two content words above the entry level and those words are at least 15% of its content words. The bracketed words are `token:level`.');
  lines.push('');
  lines.push(sampleList(results.aboveLevel, 100) || 'None.');
  lines.push('');
  lines.push('### 3.2 Strings with many unknown words');
  lines.push('');
  lines.push('A string is listed when at least three content words are not in the dictionary and they are at least 40% of its content words. This is usually a coverage signal, not a defect.');
  lines.push('');
  lines.push(sampleList(results.unknownWords, 60) || 'None.');
  lines.push('');
  lines.push('### 3.3 Sentences above the level length limit');
  lines.push('');
  lines.push(`Limits: A1 ${SENTENCE_LIMIT.A1}, A2 ${SENTENCE_LIMIT.A2}, B1 ${SENTENCE_LIMIT.B1}, B2 ${SENTENCE_LIMIT.B2}, C1 ${SENTENCE_LIMIT.C1}, C2 ${SENTENCE_LIMIT.C2} words.`);
  lines.push('');
  lines.push(sampleList(results.longSentences, 60) || 'None.');
  lines.push('');
  lines.push('## 4. Machine-readable output');
  lines.push('');
  lines.push('The same data is in `reports/content-rules.json`.');
  lines.push('');
  fs.writeFileSync(reportPath, `${lines.join('\n')}\n`, 'utf8');
}

function main() {
  const { entries } = readEntries(path.join(rootDir, 'vocabulary'));
  const results = collect(entries);
  const languages = [...new Set(entries.map(({ entry }) => entry.language))].sort();
  writeReport(results, languages);
  fs.writeFileSync(jsonPath, `${JSON.stringify({
    generated: new Date().toISOString(),
    entries: entries.length,
    summary: {
      definitionContainsHeadword: results.definitionContainsHeadword.length,
      definitionEqualsHeadword: results.definitionEqualsHeadword.length,
      wrongScript: results.wrongScript.length,
      chuvashLatin: results.chuvashLatin.length,
      englishInNonEnglish: results.englishInNonEnglish.length,
      aboveLevel: results.aboveLevel.length,
      unknownWords: results.unknownWords.length,
      longSentences: results.longSentences.length,
    },
    byLanguage: results.byLanguage,
    samples: {
      definitionContainsHeadword: results.definitionContainsHeadword.slice(0, 200),
      wrongScript: results.wrongScript.slice(0, 200),
      chuvashLatin: results.chuvashLatin.slice(0, 200),
      englishInNonEnglish: results.englishInNonEnglish.slice(0, 200),
      aboveLevel: results.aboveLevel.slice(0, 200),
      unknownWords: results.unknownWords.slice(0, 200),
      longSentences: results.longSentences.slice(0, 200),
    },
  }, null, 2)}\n`, 'utf8');
  console.log(`content audit: ${entries.length} entries`);
  console.log(`  definitions containing headword: ${results.definitionContainsHeadword.length}`);
  console.log(`  wrong script: ${results.wrongScript.length}`);
  console.log(`  Chuvash Latin substitutions: ${results.chuvashLatin.length}`);
  console.log(`  English-looking non-English: ${results.englishInNonEnglish.length}`);
  console.log(`  above-level strings: ${results.aboveLevel.length}`);
  console.log(`  unknown-heavy strings: ${results.unknownWords.length}`);
  console.log(`  long sentences: ${results.longSentences.length}`);
  console.log(`  report: ${path.relative(rootDir, reportPath)}`);
}

if (require.main === module) main();

module.exports = {
  normalize,
  tokenize,
  containsSequence,
  isEnglishContamination,
  stripRomanNumerals,
  scriptOf,
  lookupLevel,
  tatarCandidates,
  georgianCandidates,

  chuvashCandidates,
  germanVerbCandidates,
  germanAdjectiveCandidates,
  germanNounCandidates,
  germanNumberCandidates,
  buildLanguageIndex,
  buildClosedClass,
  collect,
};
