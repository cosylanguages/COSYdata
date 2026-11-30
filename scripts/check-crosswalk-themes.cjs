#!/usr/bin/env node
'use strict';

// The legacy slug crosswalk names a taxonomy id per vocabulary theme, and every id it names exists, so a
// referential check passes on a file whose ids point at the wrong themes. That is what happened: the crosswalk was
// written against an earlier numbering, and `housing` named V03 (numbers) while its own note said "Home, rooms,
// furniture". This check compares the *name* of each target with the theme it is meant to describe.
//
//   node scripts/check-crosswalk-themes.cjs

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const taxonomy = JSON.parse(fs.readFileSync(path.join(rootDir, 'taxonomy', 'themes.json'), 'utf8'));
const schema = JSON.parse(fs.readFileSync(path.join(rootDir, 'schemas', 'themes.json'), 'utf8'));
const crosswalk = JSON.parse(fs.readFileSync(path.join(rootDir, 'taxonomy', 'crosswalk-themes.json'), 'utf8'));

const names = new Map();
const domains = new Map();
for (const [domain, spec] of Object.entries(taxonomy.domains || {})) {
  for (const theme of spec.themes || []) {
    names.set(theme.id, theme.name || '');
    domains.set(theme.id, domain);
    for (const sub of theme.subthemes || []) {
      names.set(sub.id, sub.name || '');
      domains.set(sub.id, domain);
    }
  }
}

// What each slug means, as the name of a target should read. `null` means the slug is a word class or a grammatical
// function rather than a topic, so it must not name a vocabulary theme at all.
const EXPECT = {
  actions: null,
  administration: /administration|emergenc|appointment|document|contract|form/i,
  activities: /free time|hobb|habit|invitation/i,
  animals: /animal|plant/i,
  arts: /arts|culture|cinema|theatre|music|literature/i,
  body: /body/i,
  business: /business|market|trade|management|negotiat/i,
  clothing: /clothes|accessor/i,
  colors: /colour|color|size|price/i,
  // The slug holds greetings, social expressions and argumentation vocabulary, not device words (see its note).
  communication: /greeting|social|opinion|argument|cohesion|nuance|idiom|expression|discourse/i,
  crime: /justice|rights|theft|law|discriminat/i,
  customs: /greeting|politeness|variet|language|holiday|community|culture/i,
  descriptors: null,
  education: /education|classroom|school|subject|exam|study|enrol/i,
  emotions: /feeling|emotion/i,
  environment: /environment|climate|eco|biodiversit|recycling/i,
  family: /family|relative|relationship/i,
  food: /food|drink|meal|order/i,
  general: null,
  geography: /geography|landscape|place|neighbourhood|town/i,
  grammar: null,
  health: /health|symptom|doctor|pharmacy|first aid/i,
  housing: /home|housing|room|furniture|chore|neighbour|repair/i,
  internet: /internet|device|online|chat/i,
  law: /law|rights|rule|contract/i,
  leisure: /leisure|hobb|outing|invitation|free time/i,
  measurement: /measure|quantit|weight|approximation/i,
  media: /media|press|news/i,
  money: /money|bank|payment|price|currency/i,
  nature: /nature|weather|animal|plant|landscape/i,
  navigation: /direction|location|way/i,
  numbers: /number|numeral/i,
  objects: /object|product|noun/i,
  personality: /personality|character/i,
  philosophy: /moral|ethic|value|fairness|right and wrong/i,
  politics: /politic|election|institution|international|debate/i,
  religion: /religion|belief|worldview/i,
  science: /science|finding|experiment|academic|research/i,
  shapes: null,
  shopping: /shop|product|return|market|buying/i,
  society: /society|public service|civic/i,
  sports: /sport|game|competition/i,
  technology: /device|gadget|innovat|internet/i,
  time: /time|date|calendar|frequency/i,
  transport: /transport|ticket|timetable|reservation|travel/i,
  travel: /travel|hotel|itinerar|tourism|check-in/i,
  weather: /weather|season/i,
  work: /work|job|profession|career|colleague|interview/i,
};

const errors = [];
const mappings = crosswalk.legacy_schema_mappings || {};

for (const slug of Object.keys(mappings)) {
  if (!Object.prototype.hasOwnProperty.call(schema.themes, slug)) {
    errors.push(`slug '${slug}' is not a key of schemas/themes.json`);
  }
}

for (const slug of Object.keys(schema.themes)) {
  if (!mappings[slug]) errors.push(`schemas/themes.json theme '${slug}' has no crosswalk entry`);
}

for (const [slug, spec] of Object.entries(mappings)) {
  const targets = Array.isArray(spec.targets) ? spec.targets : [];
  const vocabulary = [];
  for (const target of targets) {
    if (!names.has(target)) {
      errors.push(`${slug}: target '${target}' does not exist in taxonomy/themes.json`);
      continue;
    }
    if (domains.get(target) === 'vocabulary') vocabulary.push(target);
  }
  if (!Object.prototype.hasOwnProperty.call(EXPECT, slug)) {
    errors.push(`${slug}: no expectation declared in this checker`);
    continue;
  }
  const expectation = EXPECT[slug];
  if (expectation === null) {
    if (vocabulary.length) {
      errors.push(`${slug}: a word-class or function bucket must not name a vocabulary theme, but names ${vocabulary.join(', ')}`);
    }
    continue;
  }
  if (!vocabulary.length) {
    errors.push(`${slug}: names no vocabulary theme, so the checker cannot tell whether it is right`);
    continue;
  }
  if (!vocabulary.some((target) => expectation.test(names.get(target) || ''))) {
    const described = vocabulary.map((target) => `${target} ${names.get(target)}`).join('; ');
    errors.push(`${slug}: no target reads like '${expectation.source}' (${described})`);
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} crosswalk problem(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

const reached = new Set();
for (const spec of Object.values(mappings)) {
  for (const target of spec.targets || []) {
    if (domains.get(target) === 'vocabulary') reached.add(target.split('.')[0]);
  }
}
const all = [...domains.entries()].filter(([, domain]) => domain === 'vocabulary').map(([id]) => id)
  .filter((id) => !id.includes('.'));
const unreached = all.filter((id) => !reached.has(id));

console.log(`✓ ${Object.keys(mappings).length} slugs: every target exists and reads like the theme it describes`);
console.log(`  vocabulary themes reached: ${reached.size}/${all.length}${unreached.length ? ` (unreached: ${unreached.join(', ')})` : ''}`);
