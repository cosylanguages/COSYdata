#!/usr/bin/env node
/**
 * Builds the curated study sets: a category (a theme) is a group of vocabulary,
 * and inside it a category has several sets (numbers → 0–9, 10–99, large numbers,
 * mathematics, ordinals, quantities, all numbers).
 *
 * A set is a list of entry ids. Nothing is hand-typed: the numeric value of a
 * numeral is read from its own definition ("Die Kardinalzahl gleich 8." →
 * 8, "66 саны." → 66). A definition that yields other than exactly one integer
 * is not guessed at — the entry is left out of the ranged sets and named in
 * reports/study-sets.md.
 *
 *   node scripts/build-study-sets.cjs           write the files
 *   node scripts/build-study-sets.cjs --check   fail when they are stale
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const { readEntries } = require('./lib/vocabulary-scan.cjs');
const { canonicalTheme, canonicalSubTheme, canonicalSecondaryTheme } = require('./lib/metadata-aliases.cjs');

const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'shared', 'data', 'study-sets');
const REPORT = path.join(ROOT, 'reports', 'study-sets.md');
const CHECK = process.argv.includes('--check');
// Quantity words live under many themes, so this one deck is an explicit id list.
const QUANTITIES = require('../shared/audit/quantity-set.json');

const CATEGORIES = [
  {
    id: 'numbers',
    label: 'Numbers',
    theme: 'numbers',
    subThemes: ['cardinal_numbers'],
    sets: [
      { id: 'numbers:0-9', label: '0–9', range: [0, 9] },
      { id: 'numbers:10-99', label: '10–99', range: [10, 99] },
      { id: 'numbers:large', label: 'Large numbers', range: [100, Infinity] }
    ],
    groups: [
      { id: 'numbers:math', label: 'Mathematics', subThemes: ['general'] },
      { id: 'numbers:ordinal', label: 'Ordinal numbers', subThemes: ['ordinal_numbers'], maxValue: 10 }
    ],
    catchAll: { id: 'numbers:all', label: 'All numbers' }
  }
];

// Values a language must cover before the category counts as complete.
const REQUIRED_RANGES = [
  { id: 'numbers:0-9', min: 10 },
  { id: 'numbers:10-99', min: 90 }
];

function languages() {
  const dir = path.join(ROOT, 'vocabulary');
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((item) => item.isDirectory())
    .map((item) => item.name)
    .filter((code) => fs.existsSync(path.join(dir, code)))
    .sort();
}

/** Every integer written in a definition: "1.000.000" and "1,000" are one value. */
function integersIn(text) {
  const found = String(text || '').match(/\d[\d.,\s\u00a0\u202f]*\d|\d/g) || [];
  const values = new Set();
  for (const raw of found) {
    const digits = raw.replace(/[.,\s\u00a0\u202f]/g, '');
    if (!digits) continue;
    const value = Number(digits);
    if (Number.isFinite(value)) values.add(value);
  }
  return [...values].sort((a, b) => a - b);
}

function definitionOf(entry) {
  const views = entry.cefr_views || {};
  const view = views[entry.level] || views[Object.keys(views)[0]] || {};
  const definitions = Array.isArray(view.definitions) ? view.definitions : [];
  return definitions[0] || '';
}

function themeEntries(lang, category) {
  const { entries } = readEntries(path.join(ROOT, 'vocabulary', lang));
  return entries
    .map((row) => row.entry)
    .filter((entry) => entry && typeof entry.id === 'string' && canonicalTheme(entry.theme, lang) === category.theme);
}

function numeralsFor(lang, category) {
  return themeEntries(lang, category).filter((entry) => category.subThemes.includes(canonicalSubTheme(entry.sub_theme, lang)));
}

function buildLanguage(lang, category, report) {
  const entries = numeralsFor(lang, category).map((entry) => {
    const values = integersIn(definitionOf(entry));
    return {
      id: entry.id,
      word: entry.word,
      level: entry.level,
      value: values.length === 1 ? values[0] : null,
      values,
      definition: definitionOf(entry)
    };
  });

  if (!entries.length) return null;

  const byValue = new Map();
  for (const item of entries) {
    if (item.value == null) continue;
    if (!byValue.has(item.value)) byValue.set(item.value, []);
    byValue.get(item.value).push(item);
  }

  // Two correct spellings of one number (pt dezenove / dezanove) both belong in the set.
  const shared = [];
  for (const [value, bucket] of byValue) {
    if (bucket.length > 1) shared.push({ value, words: bucket.map((item) => item.word) });
  }

  const order = (a, b) => a.value - b.value || String(a.word).localeCompare(String(b.word));
  const sets = [];
  for (const set of category.sets) {
    const [low, high] = set.range;
    const items = [];
    for (const [value, bucket] of byValue) {
      if (value < low || value > high) continue;
      for (const item of bucket) items.push(item);
    }
    items.sort(order);
    if (!items.length) continue;
    sets.push({
      id: set.id,
      label: set.label,
      count: items.length,
      ids: items.map((item) => item.id)
    });
  }

  for (const group of category.groups || []) {
    const wanted = group.subThemes.map((subTheme) => `${category.theme}/${subTheme}`);
    const members = themeEntries(lang, category)
      .filter((entry) => {
        const primary = group.subThemes.includes(canonicalSubTheme(entry.sub_theme, lang));
        const secondary = (entry.secondary_themes || [])
          .map((value) => canonicalSecondaryTheme(value, lang))
          .some((value) => wanted.includes(value));
        // a capped deck keeps only entries whose declared value is within the cap
        const value = entry.morphology && entry.morphology.value;
        if (group.maxValue && !(value <= group.maxValue)) return false;
        return primary || secondary;
      })
      .map((entry) => ({ id: entry.id, word: entry.word, value: (entry.morphology || {}).value }))
      .sort((a, b) => (group.maxValue ? a.value - b.value : 0) || String(a.word).localeCompare(String(b.word)));
    if (!members.length) continue;
    sets.push({
      id: group.id,
      label: group.label,
      count: members.length,
      ids: members.map((member) => member.id)
    });
  }

  const quantityIds = QUANTITIES.languages[lang] || [];
  if (quantityIds.length) {
    const known = new Set(readEntries(path.join(ROOT, 'vocabulary', lang)).entries.map((row) => row.entry.id));
    const gone = quantityIds.filter((id) => !known.has(id));
    if (gone.length) throw new Error(`${lang}: quantity-set.json names missing entries: ${gone.join(', ')}`);
    sets.push({ id: 'numbers:quantities', label: 'Quantities', level: QUANTITIES.level, count: quantityIds.length, ids: quantityIds });
  }

  if (category.catchAll) {
    const all = entries
      .slice()
      .sort((a, b) => (a.value == null ? Infinity : a.value) - (b.value == null ? Infinity : b.value)
        || String(a.word).localeCompare(String(b.word)));
    sets.push({
      id: category.catchAll.id,
      label: category.catchAll.label,
      count: all.length,
      ids: all.map((item) => item.id)
    });
  }

  const unresolved = entries.filter((item) => item.value == null);
  report.languages.push({
    lang,
    entries: entries.length,
    parsed: entries.length - unresolved.length,
    shared,
    unresolved: unresolved.map((item) => ({ word: item.word, definition: item.definition })),
    sets: sets.map((set) => ({ id: set.id, count: set.count }))
  });

  return {
    schema: 'cosy.study-sets.lang/1',
    lang,
    categories: [
      {
        id: category.id,
        label: category.label,
        entries: entries.length,
        sets
      }
    ]
  };
}

function buildReport(report) {
  const lines = [
    '# Study sets',
    '',
    'Generated by `npm run build:study-sets`. Each category is a theme; each set is a',
    'list of entry ids inside it. The value of a numeral is read from its own',
    'definition, and an entry whose definition does not carry exactly one integer is',
    'left out of the ranged sets and listed under "unresolved" instead of guessed.',
    '',
    '## Coverage',
    '',
    '| Language | Numerals | Values read | 0–9 | 10–99 | Large | Ordinals | Quantities | All | Unresolved |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |'
  ];
  const size = (row, id) => {
    const set = row.sets.find((candidate) => candidate.id === id);
    return set ? String(set.count) : '—';
  };
  for (const row of report.languages) {
    lines.push(
      `| ${row.lang} | ${row.entries} | ${row.parsed} | ${size(row, 'numbers:0-9')} | ${size(row, 'numbers:10-99')} | ` +
      `${size(row, 'numbers:large')} | ${size(row, 'numbers:ordinal')} | ${size(row, 'numbers:quantities')} | ` +
      `${size(row, 'numbers:all')} | ${row.unresolved.length} |`
    );
  }

  const unparsed = report.languages.filter((row) => row.unresolved.length);
  lines.push('', '## Numerals left out of the ranged sets', '');
  if (!unparsed.length) {
    lines.push('None: every numeral definition carries exactly one integer.');
  } else {
    for (const row of unparsed) {
      for (const item of row.unresolved) {
        lines.push(`- \`${row.lang}\` ${item.word}: “${item.definition}” — no integer, or more than one.`);
      }
    }
  }

  const sharedRows = [];
  for (const row of report.languages) {
    for (const item of row.shared) sharedRows.push(`- \`${row.lang}\` ${item.value}: ${item.words.join(', ')}`);
  }
  lines.push('', '## One number, two correct words', '');
  if (!sharedRows.length) lines.push('None.');
  else {
    lines.push('Both spellings stay in the set (they are both correct words for the value).', '');
    lines.push(...sharedRows);
  }
  lines.push('');
  return lines.join('\n');
}

function invariants(report) {
  const failures = [];
  for (const row of report.languages) {
    for (const required of REQUIRED_RANGES) {
      const set = row.sets.find((candidate) => candidate.id === required.id);
      if (!set) failures.push(`${row.lang}: set ${required.id} is missing`);
      else if (set.count < required.min) failures.push(`${row.lang}: set ${required.id} has ${set.count} words, expected at least ${required.min}`);
    }
  }
  return failures;
}

function write(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function main() {
  const report = { languages: [] };
  const index = { schema: 'cosy.study-sets/1', categories: [] };
  const files = new Map();

  for (const category of CATEGORIES) {
    const entry = { id: category.id, label: category.label, theme: category.theme, languages: {} };
    for (const lang of languages()) {
      const data = buildLanguage(lang, category, report);
      if (!data) continue;
      files.set(path.join(OUT_DIR, `${lang}.json`), `${JSON.stringify(data, null, 2)}\n`);
      entry.languages[lang] = {
        file: `${lang}.json`,
        entries: data.categories[0].entries,
        sets: data.categories[0].sets.length
      };
    }
    if (Object.keys(entry.languages).length) index.categories.push(entry);
  }

  files.set(path.join(OUT_DIR, 'index.json'), `${JSON.stringify(index, null, 2)}\n`);
  files.set(REPORT, buildReport(report));

  const failures = invariants(report);
  if (failures.length) {
    console.error('study sets: the category is incomplete');
    for (const failure of failures) console.error(`  ${failure}`);
    process.exitCode = 1;
    return;
  }

  if (CHECK) {
    const stale = [];
    for (const [file, content] of files) {
      const current = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
      if (current !== content) stale.push(path.relative(ROOT, file));
    }
    if (stale.length) {
      console.error('study sets are stale — run npm run build:study-sets:');
      for (const file of stale) console.error(`  ${file}`);
      process.exitCode = 1;
      return;
    }
    console.log(`study sets are current (${report.languages.length} language(s), ${index.categories.length} categor(ies))`);
    return;
  }

  for (const [file, content] of files) write(file, content);
  console.log(
    `study sets written: ${report.languages.length} language(s), ` +
    `${index.categories.length} category (${CATEGORIES[0].sets.length + 1} sets)`
  );
}

main();
