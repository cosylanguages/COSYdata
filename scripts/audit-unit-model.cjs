#!/usr/bin/env node
/**
 * Unit-model audit (report-only).
 *
 * Checks the P0 classification fields added to the vocabulary schema:
 * pos, unit_type, transitivity, valency, animacy, sense_group/sense_index,
 * number_type and register.
 *
 * It does not fail `npm run validate`. The goal is to measure the backfill
 * before any field becomes required for existing entries.
 *
 *   node scripts/audit-unit-model.cjs
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { readEntries } = require('./lib/vocabulary-scan.cjs');

const rootDir = path.join(__dirname, '..');
const vocabDir = path.join(rootDir, 'vocabulary');
const reportPath = path.join(rootDir, 'reports', 'unit-model.md');
const jsonPath = path.join(rootDir, 'reports', 'unit-model.json');
const baselinePath = path.join(rootDir, 'reports', 'unit-model-baseline.json');

const RULE_KEYS = [
  'posMissing',
  'unitTypeMissing',
  'posFormMismatch',
  'singleWordPhrase',
  'singleWordIdiom',
  'transitivityMissing',
  'animacyMissing',
  'senseLabelMissing',
  'senseGroupMissing',
  'numberTypeMissing',
  'registerMissing',
  'genderInvalid',
  'pluralFormArticle',
];

// Only low-volume structural defects are gated. The high-volume backfill fields
// (pos, unit_type, transitivity, animacy, number_type, register)
// stay report-only until their migration is complete.
const GATED_RULES = new Set([
  'posFormMismatch',
  'singleWordPhrase',
  'singleWordIdiom',
  'senseLabelMissing',
  'senseGroupMissing',
  'genderInvalid',
  'pluralFormArticle',
]);

// Legacy single-token formulas keep `form: phrase` and their IDs, but must carry
// `pos` and `unit_type: formula` (or `collocation` for an adverbial phrase).
const LEGACY_SINGLE_TOKEN_TYPES = new Set(['formula', 'collocation']);

function findingKey(rule, item) {
  return rule === 'senseGroupMissing' ? item.key : item.id;
}

const POS_REQUIRED_FORMS = new Set(['phrase', 'idiom', 'proverb', 'phrasal_verb', 'expression', 'interjection']);
const REGISTER_FORMS = new Set(['idiom', 'proverb', 'interjection']);
const REGISTER_POS = new Set(['interjection']);
const REGISTER_UNIT_TYPES = new Set(['idiom', 'proverb', 'formula']);
const GENDER_VALUES = new Set(['masculine', 'feminine', 'neuter', 'common', 'plural']);
const ARTICLE_FORMS = new Set([
  'il', 'lo', 'la', 'i', 'gli', 'le', "l'",
  'un', 'uno', 'una', "un'",
  'der', 'die', 'das', 'ein', 'eine', 'einen', 'einem', 'einer',
  'el', 'los', 'las', 'unos', 'unas',
  'les', 'une',
  'o', 'a', 'os', 'as', 'um', 'uma',
  'the', 'an',
]);
const CORE_LEVELS = new Set(['A1', 'A2', 'B1', 'B2']);

function tokenCount(word) {
  return String(word || '').trim().split(/\s+/).filter(Boolean).length;
}

function isMultiword(entry) {
  return tokenCount(entry.word) > 1;
}

function expectedPos(form) {
  if (form === 'number') return 'numeral';
  // An expression is a unit type, not a grammatical category: it may be a
  // verb, an interjection or a full sentence.
  if (form === 'expression') return null;
  return form;
}

function bump(map, key) {
  map[key] = (map[key] || 0) + 1;
}

function newLanguageRow() {
  return {
    entries: 0,
    posMissing: 0,
    unitTypeMissing: 0,
    transitivityMissing: 0,
    animacyMissing: 0,
    senseLabelMissing: 0,
    senseGroupMissing: 0,
    numberTypeMissing: 0,
    registerMissing: 0,
    genderInvalid: 0,
    pluralFormArticle: 0,
    interjections: 0,
    proverbs: 0,
  };
}

function collect(entries) {
  const results = {
    posMissing: [],
    unitTypeMissing: [],
    posFormMismatch: [],
    singleWordPhrase: [],
    singleWordIdiom: [],
    transitivityMissing: [],
    animacyMissing: [],
    senseLabelMissing: [],
    senseGroupMissing: [],
    numberTypeMissing: [],
    registerMissing: [],
    genderInvalid: [],
    pluralFormArticle: [],
    formCounts: {},
    posCounts: {},
    unitTypeCounts: {},
    transitivityCounts: {},
    animacyCounts: {},
    registerCounts: {},
    byLanguage: {},
  };
  const groups = new Map();
  const explicitSenseGroups = new Map();

  for (const { entry, file } of entries) {
    const language = entry.language;
    if (!results.byLanguage[language]) results.byLanguage[language] = newLanguageRow();
    const row = results.byLanguage[language];
    row.entries += 1;

    const record = {
      id: entry.id,
      word: entry.word,
      language,
      form: entry.form,
      level: entry.level,
      file: path.relative(rootDir, file),
    };
    const effectiveForm = entry.form || entry.pos || '';

    bump(results.formCounts, effectiveForm || '(none)');
    if (entry.pos) bump(results.posCounts, entry.pos);
    if (entry.unit_type) bump(results.unitTypeCounts, entry.unit_type);
    if (entry.transitivity) bump(results.transitivityCounts, entry.transitivity);
    if (entry.animacy) bump(results.animacyCounts, entry.animacy);
    if (entry.register) bump(results.registerCounts, entry.register);

    if (effectiveForm === 'interjection') row.interjections += 1;
    if (effectiveForm === 'proverb') row.proverbs += 1;

    if (!entry.pos && (POS_REQUIRED_FORMS.has(effectiveForm) || isMultiword(entry))) {
      results.posMissing.push(record);
      row.posMissing += 1;
    }

    if (!entry.unit_type && isMultiword(entry)) {
      results.unitTypeMissing.push(record);
      row.unitTypeMissing += 1;
    }

    const legacyFormula = entry.form === 'phrase'
      && tokenCount(entry.word) === 1
      && entry.pos
      && LEGACY_SINGLE_TOKEN_TYPES.has(entry.unit_type);
    const expected = expectedPos(effectiveForm);
    if (entry.pos && tokenCount(entry.word) === 1 && !legacyFormula && expected && entry.pos !== expected) {
      results.posFormMismatch.push({ ...record, pos: entry.pos, expected });
    }

    if (entry.form === 'phrase' && tokenCount(entry.word) === 1) {
      const classified = entry.pos && LEGACY_SINGLE_TOKEN_TYPES.has(entry.unit_type);
      if (!classified) results.singleWordPhrase.push(record);
    }

    if (entry.form === 'idiom' && tokenCount(entry.word) === 1) {
      results.singleWordIdiom.push(record);
    }

    const verbUnit = entry.form === 'verb' || (entry.form === 'idiom' && entry.pos === 'verb');
    if (verbUnit && !entry.transitivity) {
      results.transitivityMissing.push(record);
      row.transitivityMissing += 1;
    }

    if (entry.language === 'ru' && entry.form === 'noun' && !entry.animacy && CORE_LEVELS.has(entry.level)) {
      results.animacyMissing.push(record);
      row.animacyMissing += 1;
    }

    if (entry.sense && !entry.sense_label) {
      results.senseLabelMissing.push({ ...record, sense: entry.sense });
      row.senseLabelMissing += 1;
    }

    const numberType = entry.morphology?.number_type ?? entry.number_type;
    if ((entry.form === 'number' || entry.pos === 'numeral') && !numberType) {
      results.numberTypeMissing.push(record);
      row.numberTypeMissing += 1;
    }

    if ((REGISTER_FORMS.has(effectiveForm) || REGISTER_POS.has(entry.pos) || REGISTER_UNIT_TYPES.has(entry.unit_type)) && !entry.register) {
      results.registerMissing.push(record);
      row.registerMissing += 1;
    }

    if (entry.gender && !GENDER_VALUES.has(entry.gender)) {
      results.genderInvalid.push({ ...record, gender: entry.gender });
      row.genderInvalid += 1;
    }

    if (entry.plural_form && ARTICLE_FORMS.has(String(entry.plural_form).toLowerCase())) {
      results.pluralFormArticle.push({ ...record, plural_form: entry.plural_form });
      row.pluralFormArticle += 1;
    }

    const key = `${language}|${entry.word}|${entry.form || entry.pos}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ entry, record });

    if (entry.sense_group) {
      if (!explicitSenseGroups.has(entry.sense_group)) explicitSenseGroups.set(entry.sense_group, []);
      explicitSenseGroups.get(entry.sense_group).push({ entry, record });
    }
  }

  const flaggedKeys = new Set();
  for (const [key, members] of groups) {
    if (members.length < 2) continue;
    const missing = members.filter(({ entry }) => !entry.sense_group || entry.sense_index == null);
    if (!missing.length) continue;
    const language = members[0].entry.language;
    results.senseGroupMissing.push({
      key,
      ids: members.map(({ entry }) => entry.id),
      missing: missing.map(({ entry }) => entry.id),
    });
    results.byLanguage[language].senseGroupMissing += 1;
    flaggedKeys.add(key);
  }

  for (const [group, members] of explicitSenseGroups) {
    if (members.length < 2) continue;
    const memberKeys = members.map(({ entry }) => `${entry.language}|${entry.word}|${entry.form || entry.pos}`);
    if (memberKeys.some((key) => flaggedKeys.has(key))) continue;
    const missing = members.filter(({ entry }) => entry.sense_index == null);
    const seen = new Set();
    const duplicates = [];
    for (const { entry } of members) {
      if (entry.sense_index == null) continue;
      if (seen.has(entry.sense_index)) duplicates.push(entry.id);
      else seen.add(entry.sense_index);
    }
    if (!missing.length && !duplicates.length) continue;
    const language = members[0].entry.language;
    results.senseGroupMissing.push({
      key: `group:${group}`,
      ids: members.map(({ entry }) => entry.id),
      missing: [...new Set([...missing.map(({ entry }) => entry.id), ...duplicates])],
    });
    results.byLanguage[language].senseGroupMissing += 1;
  }

  return results;
}

function tableRow(cells) {
  return `| ${cells.join(' | ')} |`;
}

function sampleList(items, limit, format) {
  return items.slice(0, limit).map(format).join('\n');
}

function buildReport(entries, results) {
  const total = entries.length;
  const sum = (key) => Object.values(results.byLanguage).reduce((acc, row) => acc + row[key], 0);
  const languages = Object.keys(results.byLanguage).sort();
  const lines = [];

  lines.push('# Unit-model audit');
  lines.push('');
  lines.push('Generated by `npm run audit:units`. The high-volume backfill counts are report-only. `npm run check:units` fails on new gated findings: `pos`/`form` mismatch, single-token phrase, single-token idiom, missing `sense_label`, inconsistent `sense_group`/`sense_index`, invalid `gender` and article-like `plural_form`.');
  lines.push('');
  lines.push('The audit measures the P0 classification fields in the vocabulary schema. Existing entries are not required to carry them yet; the counts show how much backfill is left.');
  lines.push('');
  lines.push('## Summary');
  lines.push('');
  lines.push('| Check | Count |');
  lines.push('| --- | ---: |');
  lines.push(`| Entries scanned | ${total} |`);
  lines.push(`| Entries with \`pos\` | ${Object.values(results.posCounts).reduce((a, b) => a + b, 0)} |`);
  lines.push(`| Entries missing \`pos\` where required | ${results.posMissing.length} |`);
  lines.push(`| Entries with \`unit_type\` | ${Object.values(results.unitTypeCounts).reduce((a, b) => a + b, 0)} |`);
  lines.push(`| Multiword entries missing \`unit_type\` | ${results.unitTypeMissing.length} |`);
  lines.push(`| \`pos\` / \`form\` mismatches on single tokens | ${results.posFormMismatch.length} |`);
  lines.push(`| Single-token \`phrase\` entries without formula classification | ${results.singleWordPhrase.length} |`);
  lines.push(`| Single-token entries labelled \`idiom\` | ${results.singleWordIdiom.length} |`);
  lines.push(`| Verbs (and verb idioms) missing \`transitivity\` | ${results.transitivityMissing.length} |`);
  lines.push(`| Russian nouns at A1-B2 missing \`animacy\` | ${results.animacyMissing.length} |`);
  lines.push(`| Entries with \`sense\` but no \`sense_label\` | ${results.senseLabelMissing.length} |`);
  lines.push(`| Polysemy groups with inconsistent \`sense_group\`/\`sense_index\` | ${results.senseGroupMissing.length} |`);
  lines.push(`| Numbers missing \`number_type\` | ${results.numberTypeMissing.length} |`);
  lines.push(`| Idioms/proverbs/interjections/formulas missing \`register\` | ${results.registerMissing.length} |`);
  lines.push(`| Invalid \`gender\` values | ${results.genderInvalid.length} |`);
  lines.push(`| \`plural_form\` values that are articles | ${results.pluralFormArticle.length} |`);
  lines.push(`| Interjections | ${sum('interjections')} |`);
  lines.push(`| Proverbs | ${sum('proverbs')} |`);
  lines.push('');

  lines.push('## By language');
  lines.push('');
  lines.push(tableRow(['Language', 'Entries', 'Pos missing', 'Unit type missing', 'Transitivity missing', 'Animacy missing', 'Sense label missing', 'Sense groups missing', 'Number type missing', 'Register missing', 'Gender invalid', 'Plural article', 'Interjections', 'Proverbs']));
  lines.push('| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
  for (const language of languages) {
    const row = results.byLanguage[language];
    lines.push(tableRow([language, row.entries, row.posMissing, row.unitTypeMissing, row.transitivityMissing, row.animacyMissing, row.senseLabelMissing, row.senseGroupMissing, row.numberTypeMissing, row.registerMissing, row.genderInvalid, row.pluralFormArticle, row.interjections, row.proverbs]));
  }
  lines.push('');

  lines.push('## Form counts');
  lines.push('');
  lines.push('| Form | Count |');
  lines.push('| --- | ---: |');
  for (const [form, count] of Object.entries(results.formCounts).sort((a, b) => b[1] - a[1])) {
    lines.push(tableRow([form, count]));
  }
  lines.push('');

  lines.push('## Findings');
  lines.push('');

  lines.push('### 1. `pos` missing where required');
  lines.push('');
  lines.push('`pos` is required for multiword units and for the forms `phrase`, `idiom`, `proverb`, `phrasal_verb`, `expression` and `interjection`.');
  lines.push('');
  lines.push(sampleList(results.posMissing, 40, (r) => `- \`${r.id}\` (${r.form}, ${r.level})`) || 'None.');
  lines.push('');

  lines.push('### 2. `unit_type` missing on multiword units');
  lines.push('');
  lines.push(sampleList(results.unitTypeMissing, 40, (r) => `- \`${r.id}\` (${r.form}, ${r.level})`) || 'None.');
  lines.push('');

  lines.push('### 3. `pos` / `form` mismatch on single tokens');
  lines.push('');
  lines.push(sampleList(results.posFormMismatch, 40, (r) => `- \`${r.id}\`: pos \`${r.pos}\`, form \`${r.form}\``) || 'None.');
  lines.push('');

  lines.push('### 4. Single-token `phrase` and `idiom`');
  lines.push('');
  lines.push('A single token is not a phrase unless it is a legacy formula. Add `pos` and `unit_type: formula` (or `collocation` for an adverbial phrase), or reclassify it to its real form. New single-word interjections should use `form: interjection`.');
  lines.push('');
  lines.push('**Phrase:**');
  lines.push('');
  lines.push(sampleList(results.singleWordPhrase, 40, (r) => `- \`${r.id}\` (${r.level})`) || 'None.');
  lines.push('');
  lines.push('**Idiom:**');
  lines.push('');
  lines.push(sampleList(results.singleWordIdiom, 40, (r) => `- \`${r.id}\` (${r.level})`) || 'None.');
  lines.push('');

  lines.push('### 5. `transitivity` missing on verbs and verb idioms');
  lines.push('');
  lines.push(sampleList(results.transitivityMissing, 40, (r) => `- \`${r.id}\` (${r.level})`) || 'None.');
  lines.push('');

  lines.push('### 6. `animacy` missing on Russian nouns at A1-B2');
  lines.push('');
  lines.push(sampleList(results.animacyMissing, 40, (r) => `- \`${r.id}\` (${r.level})`) || 'None.');
  lines.push('');

  lines.push('### 7. `sense_label` missing when `sense` is present');
  lines.push('');
  lines.push(sampleList(results.senseLabelMissing, 40, (r) => `- \`${r.id}\`: sense \`${r.sense}\``) || 'None.');
  lines.push('');

  lines.push('### 8. Polysemy groups with inconsistent `sense_group` / `sense_index`');
  lines.push('');
  lines.push(sampleList(results.senseGroupMissing, 40, (g) => `- \`${g.key}\`: ${g.ids.join(', ')} (missing on ${g.missing.join(', ')})`) || 'None.');
  lines.push('');

  lines.push('### 9. `number_type` missing on numbers');
  lines.push('');
  lines.push(sampleList(results.numberTypeMissing, 40, (r) => `- \`${r.id}\` (${r.level})`) || 'None.');
  lines.push('');

  lines.push('### 10. `register` missing on idioms/proverbs/interjections/formulas');
  lines.push('');
  lines.push(sampleList(results.registerMissing, 40, (r) => `- \`${r.id}\` (${r.form}, ${r.level})`) || 'None.');
  lines.push('');

  lines.push('### 11. Invalid `gender` values');
  lines.push('');
  lines.push('Allowed values are `masculine`, `feminine`, `neuter`, `common` and the Russian pluralia-tantum convention `plural`.');
  lines.push('');
  lines.push(sampleList(results.genderInvalid, 40, (r) => `- \`${r.id}\`: \`${r.gender}\``) || 'None.');
  lines.push('');

  lines.push('### 12. `plural_form` values that are articles');
  lines.push('');
  lines.push('A plural form must be a word form, not a definite or indefinite article.');
  lines.push('');
  lines.push(sampleList(results.pluralFormArticle, 40, (r) => `- \`${r.id}\`: \`${r.plural_form}\``) || 'None.');
  lines.push('');

  lines.push('## Recommended order');
  lines.push('');
  let step = 1;
  const addStep = (text) => {
    lines.push(`${step}. ${text}`);
    step += 1;
  };
  if (results.singleWordPhrase.length || results.singleWordIdiom.length) {
    addStep('Fill `pos` and `unit_type` for the single-token `phrase` and `idiom` entries listed above.');
  }
  if (results.genderInvalid.length) {
    addStep(`Replace the ${results.genderInvalid.length} invalid \`gender\` value(s) listed above.`);
  }
  if (results.pluralFormArticle.length) {
    addStep(`Replace the ${results.pluralFormArticle.length} article-like \`plural_form\` value(s) listed above.`);
  }
  if (results.transitivityMissing.length) {
    addStep(`Fill \`transitivity\` for the ${results.transitivityMissing.length} verb(s) listed above.`);
  }
  if (results.animacyMissing.length) {
    addStep(`Fill \`animacy\` for the ${results.animacyMissing.length} Russian noun(s) at A1-B2 listed above.`);
  }
  if (results.senseLabelMissing.length || results.senseGroupMissing.length) {
    addStep('Fill `sense_label` and `sense_group`/`sense_index` for the polysemy groups listed above.');
  }
  if (results.numberTypeMissing.length) {
    addStep(`Fill \`number_type\` for the ${results.numberTypeMissing.length} number(s) listed above.`);
  }
  if (results.registerMissing.length) {
    addStep(`Fill \`register\` for the ${results.registerMissing.length} idiom(s), proverb(s), interjection(s) or formula(s) listed above.`);
  }
  if (step === 1) {
    addStep('No gated unit-model gaps remain. Continue the report-only valency backfill with `npm run audit:valency`.');
  }
  lines.push('');
  lines.push('Do not make these fields required for existing entries until the backfill is complete. Make them required for new and changed entries first.');
  lines.push('');

  return lines.join('\n');
}

function snapshotRules(results) {
  const snapshot = {};
  for (const rule of GATED_RULES) {
    snapshot[rule] = [...new Set((results[rule] || []).map((item) => findingKey(rule, item)))].sort();
  }
  return snapshot;
}

function main() {
  const args = new Set(process.argv.slice(2));
  const checkOnly = args.has('--check') && !args.has('--write-baseline');
  const { entries } = readEntries(vocabDir);
  const results = collect(entries);
  const report = buildReport(entries, results);
  const today = new Date().toISOString().slice(0, 10);
  if (!checkOnly) {
    fs.writeFileSync(reportPath, `${report}\n`, 'utf8');
    fs.writeFileSync(jsonPath, `${JSON.stringify({
    generatedAt: today,
    entries: entries.length,
    summary: {
      posMissing: results.posMissing.length,
      unitTypeMissing: results.unitTypeMissing.length,
      posFormMismatch: results.posFormMismatch.length,
      singleWordPhrase: results.singleWordPhrase.length,
      singleWordIdiom: results.singleWordIdiom.length,
      transitivityMissing: results.transitivityMissing.length,
      animacyMissing: results.animacyMissing.length,
      senseLabelMissing: results.senseLabelMissing.length,
      senseGroupMissing: results.senseGroupMissing.length,
      numberTypeMissing: results.numberTypeMissing.length,
      registerMissing: results.registerMissing.length,
      genderInvalid: results.genderInvalid.length,
      pluralFormArticle: results.pluralFormArticle.length,
    },
    formCounts: results.formCounts,
    posCounts: results.posCounts,
    unitTypeCounts: results.unitTypeCounts,
    transitivityCounts: results.transitivityCounts,
    animacyCounts: results.animacyCounts,
    registerCounts: results.registerCounts,
    byLanguage: results.byLanguage,
    samples: {
      posMissing: results.posMissing.slice(0, 200),
      unitTypeMissing: results.unitTypeMissing.slice(0, 200),
      posFormMismatch: results.posFormMismatch.slice(0, 200),
      singleWordPhrase: results.singleWordPhrase.slice(0, 200),
      singleWordIdiom: results.singleWordIdiom.slice(0, 200),
      transitivityMissing: results.transitivityMissing.slice(0, 200),
      animacyMissing: results.animacyMissing.slice(0, 200),
      senseLabelMissing: results.senseLabelMissing.slice(0, 200),
      senseGroupMissing: results.senseGroupMissing.slice(0, 200),
      numberTypeMissing: results.numberTypeMissing.slice(0, 200),
      registerMissing: results.registerMissing.slice(0, 200),
      genderInvalid: results.genderInvalid.slice(0, 200),
      pluralFormArticle: results.pluralFormArticle.slice(0, 200),
    },
  }, null, 2)}\n`, 'utf8');
  }

  const snapshot = snapshotRules(results);
  if (args.has('--write-baseline')) {
    fs.writeFileSync(baselinePath, `${JSON.stringify({ generatedAt: today, rules: snapshot }, null, 2)}\n`, 'utf8');
    console.log(`  baseline: ${path.relative(rootDir, baselinePath)}`);
  }

  console.log(`unit-model audit: ${entries.length} entries`);
  console.log(`  pos missing: ${results.posMissing.length}`);
  console.log(`  unit_type missing: ${results.unitTypeMissing.length}`);
  console.log(`  pos/form mismatches: ${results.posFormMismatch.length}`);
  console.log(`  single-token phrase: ${results.singleWordPhrase.length}`);
  console.log(`  single-token idiom: ${results.singleWordIdiom.length}`);
  console.log(`  transitivity missing: ${results.transitivityMissing.length}`);
  console.log(`  animacy missing: ${results.animacyMissing.length}`);
  console.log(`  sense_label missing: ${results.senseLabelMissing.length}`);
  console.log(`  sense_group missing: ${results.senseGroupMissing.length}`);
  console.log(`  number_type missing: ${results.numberTypeMissing.length}`);
  console.log(`  register missing: ${results.registerMissing.length}`);
  console.log(`  gender invalid: ${results.genderInvalid.length}`);
  console.log(`  plural form article: ${results.pluralFormArticle.length}`);
  console.log(`  report: ${path.relative(rootDir, reportPath)}`);

  if (args.has('--check')) {
    if (!fs.existsSync(baselinePath)) {
      console.error(`unit-model check failed: missing ${path.relative(rootDir, baselinePath)}`);
      process.exitCode = 1;
      return;
    }
    const baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf8'));
    let newCount = 0;
    for (const rule of GATED_RULES) {
      const known = new Set(baseline.rules?.[rule] || []);
      const current = new Set(snapshot[rule]);
      const added = snapshot[rule].filter((id) => !known.has(id));
      const removed = [...known].filter((id) => !current.has(id));
      if (added.length) {
        newCount += added.length;
        console.error(`NEW ${rule}: ${added.length}`);
        for (const id of added.slice(0, 10)) console.error(`  ${id}`);
      }
      if (removed.length) console.log(`resolved ${rule}: ${removed.length}`);
    }
    if (newCount) {
      console.error(`unit-model check failed: ${newCount} new gated finding(s)`);
      process.exitCode = 1;
    } else {
      console.log('unit-model check passed: no new gated findings');
    }
  }
}

if (require.main === module) main();

module.exports = { tokenCount, isMultiword, expectedPos, collect };
