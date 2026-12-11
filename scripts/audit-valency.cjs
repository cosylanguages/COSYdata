#!/usr/bin/env node
/**
 * Valency audit.
 *
 * Checks that every `valency` value uses the canonical pattern set in
 * shared/valency-patterns.json, is unique, and is compatible with the entry's
 * `transitivity`. Missing valency is report-only until the backfill is complete.
 *
 *   node scripts/audit-valency.cjs
 *   node scripts/audit-valency.cjs --check
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { readEntries } = require('./lib/vocabulary-scan.cjs');

const rootDir = path.join(__dirname, '..');
const vocabDir = path.join(rootDir, 'vocabulary');
const patternsPath = path.join(rootDir, 'shared', 'valency-patterns.json');
const reportPath = path.join(rootDir, 'reports', 'valency.md');
const jsonPath = path.join(rootDir, 'reports', 'valency.json');

const DIRECT_OBJECT = new Set([
  'sth',
  'sb',
  'sb/sth',
  'sb sth',
  'sb sb',
  'sth to sb',
  'sth for sb',
  'sb for sth',
  'sb from sth',
  'sth from sb',
  'sth with sth',
  'sth on sth',
  'sth in sth',
  'sth into sth',
  'sb/sth from sth',
  'sb/sth from gerund',
  'sb to sth',
  'sb to do sth',
  'sb do sth',
  'sb adj',
  'sth with sb',
]);

const PREPOSITIONAL = new Set([
  'to sb',
  'to sth',
  'to sb/sth',
  'with sb',
  'with sth',
  'with sb/sth',
  'about sb/sth',
  'about sth',
  'on sb',
  'on sb/sth',
  'in sth',
  'at sb',
  'at sth',
  'at sb/sth',
  'for sb',
  'for sth',
  'for sb/sth',
  'of sb/sth',
  'from sb/sth',
  'as sth',
  'into sth',
  'out of sth',
  'like sth',
  'to a place',
  'from a place',
  'in a place',
  'at a place',
  'for a place',
  'to gerund',
  'in sb/sth',
  'like sb/sth',
  'on sth',
  'from sth',
  'through sth',
  'across sth',
  'up sth',
  'off sth',
  'from sb',
  'across sb/sth',
  'around sth',
  'over sb',
  'sb for sb',
  'after sb/sth',
  'without sth',
  'of sth',
  'over sth',
  'into sb/sth',
  'after sb',
  'against sth',
  'between sth',
  'sb with sth',
  'for sb',
  'sb of sth',
  'upon sb/sth',
  'against sb/sth',
  'onto sb/sth',
  'around sb/sth',
  'towards sb/sth',
  'sth in sb',
  'sth towards sth',
  'sth onto sb',
]);

const DITRANSITIVE = new Set(['sb sth', 'sb sb', 'sth to sb', 'sth for sb', 'sb for sth']);
const COPULAR = new Set(['adj', 'as adj', 'sb', 'sth', 'sb/sth', 'in a place', 'to-infinitive', 'that-clause']);
const COMPLEX_TRANSITIVE = new Set([
  'sb adj',
  'sb to do sth',
  'sb do sth',
  'sth with sth',
  'sth on sth',
  'sth in sth',
  'sth into sth',
  'sb to sth',
  'sb/sth from sth',
  'sb/sth from gerund',
  'bare infinitive',
  'to-infinitive',
  'that-clause',
  'sb on sth',
  'sb to sb',
  'to sb/sth',
  'sb/sth as sth',
  'sb about sth',
  'sb from gerund',
  'sb for sb',
  'sb that-clause',
  'sb of sth',
  'sth to sth',
  'sth to sb',
  'sth from sth',
  'sth on sb',
  'sth against sth',
  'upon sb/sth',
  'against sb/sth',
  'onto sb/sth',
  'around sb/sth',
  'towards sb/sth',
  'sth in sb',
  'sth towards sth',
  'sth onto sb',
  'sb into sth',
  'sb out of sth',
]);

function isVerbEntry(entry) {
  return entry.form === 'verb' || (entry.form === 'idiom' && entry.pos === 'verb');
}

function transitivityNeedsValency(transitivity) {
  return ['transitive', 'ditransitive', 'prepositional', 'copular', 'complex_transitive'].includes(transitivity);
}

function validateEntry(entry, allowed, patterns) {
  const errors = [];
  const valency = entry.valency;
  if (!Array.isArray(valency)) {
    errors.push('valency is not an array');
    return errors;
  }
  if (valency.length === 0) errors.push('valency is empty');
  const seen = new Set();
  for (const value of valency) {
    if (typeof value !== 'string' || !value.trim()) {
      errors.push('valency contains an empty or non-string value');
      continue;
    }
    if (seen.has(value)) errors.push(`duplicate pattern: ${value}`);
    seen.add(value);
    if (!patterns[value]) errors.push(`unknown pattern: ${value}`);
    else if (!allowed.has(value)) errors.push(`pattern not allowed for ${entry.language}: ${value}`);
  }
  const t = entry.transitivity;
  if (t === 'intransitive' && valency.some((v) => DIRECT_OBJECT.has(v))) {
    errors.push('intransitive entry has a direct-object pattern');
  }
  if (t === 'prepositional' && !valency.some((v) => PREPOSITIONAL.has(v) || v === 'that-clause' || v === 'to-infinitive' || v === 'gerund')) {
    errors.push('prepositional entry has no prepositional pattern');
  }
  if (t === 'ditransitive' && !valency.some((v) => DITRANSITIVE.has(v))) {
    errors.push('ditransitive entry has no two-object pattern');
  }
  if (t === 'copular' && !valency.some((v) => COPULAR.has(v))) {
    errors.push('copular entry has no complement pattern');
  }
  if (t === 'complex_transitive' && !valency.some((v) => COMPLEX_TRANSITIVE.has(v))) {
    errors.push('complex_transitive entry has no complex complement pattern');
  }
  return errors;
}

function bump(map, key) {
  map[key] = (map[key] || 0) + 1;
}

function main() {
  const checkOnly = process.argv.includes('--check');
  const patternDoc = JSON.parse(fs.readFileSync(patternsPath, 'utf8'));
  const patterns = patternDoc.patterns || {};
  const languages = patternDoc.languages || {};
  const { entries } = readEntries(vocabDir);

  const byLanguage = {};
  const byForm = {};
  const byLevel = {};
  const values = {};
  const problems = [];
  const missing = [];
  let withValency = 0;

  for (const { entry } of entries) {
    const lang = entry.language;
    const allowed = new Set((languages[lang] && languages[lang].allowed) || []);
    if (entry.valency !== undefined) {
      withValency += 1;
      bump(byLanguage, lang);
      bump(byForm, entry.form);
      bump(byLevel, entry.level);
      for (const value of entry.valency) bump(values, value);
      const errors = validateEntry(entry, allowed, patterns);
      for (const message of errors) problems.push({ id: entry.id, language: lang, message });
    } else if (isVerbEntry(entry) && transitivityNeedsValency(entry.transitivity)) {
      missing.push({
        id: entry.id,
        language: lang,
        level: entry.level,
        form: entry.form,
        transitivity: entry.transitivity,
      });
    }
  }

  const lines = [
    '# Valency audit',
    '',
    `Generated: ${new Date().toISOString().slice(0, 10)}`,
    '',
    `Entries with \`valency\`: **${withValency}**`,
    `Entries with a complement-taking transitivity but no \`valency\`: **${missing.length}** (report-only)`,
    `Invalid patterns or transitivity conflicts: **${problems.length}**`,
    '',
    '## Coverage by language',
    '',
    '| Language | Entries with valency |',
    '| --- | ---: |',
  ];
  for (const lang of Object.keys(languages).sort()) {
    lines.push(`| \`${lang}\` | ${byLanguage[lang] || 0} |`);
  }
  lines.push('', '## Coverage by form', '', '| Form | Entries with valency |', '| --- | ---: |');
  for (const form of Object.keys(byForm).sort()) lines.push(`| \`${form}\` | ${byForm[form]} |`);
  lines.push('', '## Coverage by level', '', '| Level | Entries with valency |', '| --- | ---: |');
  for (const level of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) {
    if (byLevel[level]) lines.push(`| ${level} | ${byLevel[level]} |`);
  }
  lines.push('', '## Pattern frequency', '', '| Pattern | Entries |', '| --- | ---: |');
  for (const [pattern, count] of Object.entries(values).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))) {
    lines.push(`| \`${pattern}\` | ${count} |`);
  }
  if (problems.length) {
    lines.push('', '## Problems', '', '| ID | Message |', '| --- | --- |');
    for (const problem of problems) lines.push(`| \`${problem.id}\` | ${problem.message} |`);
  }
  if (missing.length) {
    lines.push('', '## Missing valency (report-only)', '', '| ID | Level | Form | Transitivity |', '| --- | --- | --- | --- |');
    for (const item of missing.slice(0, 500)) {
      lines.push(`| \`${item.id}\` | ${item.level} | \`${item.form}\` | \`${item.transitivity}\` |`);
    }
    if (missing.length > 500) lines.push(`| … | | | ${missing.length - 500} more |`);
  }
  lines.push('');

  fs.writeFileSync(reportPath, `${lines.join('\n')}\n`, 'utf8');
  fs.writeFileSync(jsonPath, `${JSON.stringify({
    generatedAt: new Date().toISOString().slice(0, 10),
    entries: entries.length,
    withValency,
    missing: missing.length,
    problems: problems.length,
    byLanguage,
    byForm,
    byLevel,
    values,
    problemDetails: problems,
    missingDetails: missing,
  }, null, 2)}\n`, 'utf8');

  console.log(`valency audit: ${entries.length} entries`);
  console.log(`  with valency: ${withValency}`);
  console.log(`  missing (report-only): ${missing.length}`);
  console.log(`  problems: ${problems.length}`);
  console.log(`  report: ${path.relative(rootDir, reportPath)}`);
  if (problems.length) {
    for (const problem of problems.slice(0, 20)) console.log(`  - ${problem.id}: ${problem.message}`);
    if (problems.length > 20) console.log(`  ... ${problems.length - 20} more`);
  }
  if (checkOnly && problems.length) process.exit(1);
}

main();
