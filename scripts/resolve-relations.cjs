#!/usr/bin/env node
/**
 * Resolves unresolved synonym/antonym terms to existing entry IDs.
 *
 * A term resolves only when its normalized headword matches exactly one entry in the same language,
 * or exactly one entry with the same part of speech. Ambiguous terms stay unresolved; a term is never
 * linked to a different sense by guessing. Terms with no matching entry stay unresolved as well.
 *
 *   node scripts/resolve-relations.cjs           # write
 *   node scripts/resolve-relations.cjs --check   # report what would change, exit 1 if stale
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { listEntryFiles } = require('./lib/vocabulary-scan.cjs');

const ROOT = path.resolve(__dirname, '..');
const VOCABULARY = path.join(ROOT, 'vocabulary');
const TODAY = new Date().toISOString().slice(0, 10);
const REPORT_MD = path.join(ROOT, 'reports', 'relation-resolution.md');
const REPORT_JSON = path.join(ROOT, 'reports', 'relation-resolution.json');
const REPORT_UNRESOLVED = path.join(ROOT, 'reports', 'relation-unresolved.json');

const PHRASE_HEAD_EXCLUSIONS = new Set([
  'de:abstimmen:verb\0wählen über'
]);

const PHRASE_TAILS = {
  de: new Set([
    'an', 'auf', 'aus', 'bei', 'für', 'gegen', 'mit', 'nach', 'über', 'um', 'unter',
    'von', 'vor', 'zu', 'in', 'ab', 'entlang', 'trotz', 'während', 'wegen', 'wider',
    'zwischen', 'hinter', 'neben', 'seit', 'ohne', 'bis', 'durch', 'gen', 'samt',
    'zufolge', 'gegenüber', 'sein'
  ])
};

const normalise = (value) => String(value).normalize('NFC').trim().toLowerCase().replace(/\s+/g, ' ');

function unique(values) {
  return [...new Set(values)];
}

function loadFiles() {
  const files = listEntryFiles(VOCABULARY);
  const arrays = new Map();
  const records = [];
  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!Array.isArray(data)) continue;
    arrays.set(file, data);
    data.forEach((entry, index) => {
      if (entry && typeof entry === 'object') records.push({ entry, file, index });
    });
  }
  return { files, arrays, records };
}

function addToIndex(index, entry, value) {
  if (typeof value !== 'string' || !value.trim()) return;
  const key = `${entry.language}\0${normalise(value)}`;
  if (!index.has(key)) index.set(key, []);
  index.get(key).push(entry);
}

function buildIndex(records) {
  const words = new Map();
  const forms = new Map();
  for (const { entry } of records) {
    addToIndex(words, entry, entry.word);
    for (const value of [entry.plural_form, entry.past_tense, entry.past_participle, entry.present_participle, entry.morphology?.comparative ?? entry.comparative, entry.morphology?.superlative ?? entry.superlative]) {
      addToIndex(forms, entry, value);
    }
    if (entry.present_forms && typeof entry.present_forms === 'object') {
      for (const value of Object.values(entry.present_forms)) addToIndex(forms, entry, value);
    }
  }
  return { words, forms };
}

function matchPhraseHead(entry, term, index) {
  const tails = PHRASE_TAILS[entry.language];
  if (!tails) return null;
  if (PHRASE_HEAD_EXCLUSIONS.has(`${entry.id}\0${term}`)) return null;
  let words = normalise(term).split(' ').filter(Boolean);
  if (words[0] === 'sich' && words.length > 1) words = words.slice(1);
  for (let n = words.length; n >= 1; n -= 1) {
    const base = words.slice(0, n).join(' ');
    const tail = words.slice(n);
    if (tail.length && !tail.every((word) => tails.has(word))) continue;
    const candidates = (index.words.get(`${entry.language}\0${base}`) || [])
      .filter((candidate) => candidate.id !== entry.id);
    if (!candidates.length) continue;
    const samePos = candidates.filter((candidate) => candidate.pos && candidate.pos === entry.pos);
    if (samePos.length === 1) return { target: samePos[0], reason: 'phrase-head' };
    if (candidates.length === 1) return { target: candidates[0], reason: 'phrase-head' };
    return { target: null, reason: 'ambiguous', candidates };
  }
  return null;
}

function chooseTarget(entry, term, index) {
  const key = `${entry.language}\0${normalise(term)}`;
  const all = index.words.get(key) || [];
  const candidates = all.filter((candidate) => candidate.id !== entry.id);
  const samePos = candidates.filter((candidate) => candidate.pos && candidate.pos === entry.pos);
  if (samePos.length === 1) return { target: samePos[0], reason: 'same-pos' };
  if (candidates.length === 1) return { target: candidates[0], reason: 'unique' };

  const formCandidates = (index.forms.get(key) || [])
    .filter((candidate) => candidate.id !== entry.id && candidate.pos === entry.pos);
  if (formCandidates.length === 1) return { target: formCandidates[0], reason: 'inflected' };
  const phraseHead = matchPhraseHead(entry, term, index);
  if (phraseHead) return phraseHead;
  if (candidates.length) return { target: null, reason: 'ambiguous', candidates };
  return { target: null, reason: all.length ? 'self' : 'missing' };
}

function emptyStats() {
  return {
    entries: 0,
    resolved_synonyms: 0,
    resolved_antonyms: 0,
    inflected_synonyms: 0,
    inflected_antonyms: 0,
    phrase_synonyms: 0,
    phrase_antonyms: 0,
    synonym_ids_total: 0,
    antonym_ids_total: 0,
    entries_without_synonyms: 0,
    entries_without_antonyms: 0,
    entries_without_relations: 0,
    unresolved_synonyms: 0,
    unresolved_antonyms: 0,
    ambiguous_synonyms: 0,
    ambiguous_antonyms: 0,
    missing_synonyms: 0,
    missing_antonyms: 0,
    self_references: 0
  };
}

function printTable(stats) {
  console.log('language  entries  synonym_ids  antonym_ids  resolved_this_run  unresolved_syn  unresolved_ant  ambiguous  missing  self');
  for (const [lang, s] of Object.entries(stats).sort(([a], [b]) => a.localeCompare(b))) {
    console.log(
      `${lang.padEnd(8)}  ${String(s.entries).padStart(7)}  ${String(s.synonym_ids_total).padStart(11)}  ` +
      `${String(s.antonym_ids_total).padStart(11)}  ${String(s.resolved_synonyms + s.resolved_antonyms).padStart(17)}  ` +
      `${String(s.unresolved_synonyms).padStart(14)}  ` +
      `${String(s.unresolved_antonyms).padStart(14)}  ${String(s.ambiguous_synonyms + s.ambiguous_antonyms).padStart(9)}  ` +
      `${String(s.missing_synonyms + s.missing_antonyms).padStart(7)}  ${String(s.self_references).padStart(4)}`
    );
  }
}

function report(stats, changedFiles, ambiguousSamples, unresolvedTerms) {
  const totals = Object.values(stats).reduce((acc, s) => {
    for (const key of Object.keys(acc)) acc[key] += s[key];
    return acc;
  }, emptyStats());
  const lines = [
    '# Synonym and antonym ID resolution',
    '',
    `Generated by \`npm run resolve:relations\` on ${TODAY}.`,
    '',
    'A term resolves only when its normalized headword matches exactly one entry in the same language,',
    'or exactly one entry with the same part of speech. Ambiguous terms and terms with no matching entry',
    'stay in `unresolved_synonyms` / `unresolved_antonyms` rather than being linked to a guess.',
    '',
    `- Entries scanned: **${totals.entries.toLocaleString('en-US')}**`,
    `- Files changed: **${changedFiles.toLocaleString('en-US')}**`,
    `- Current synonym IDs: **${totals.synonym_ids_total.toLocaleString('en-US')}**`,
    `- Current antonym IDs: **${totals.antonym_ids_total.toLocaleString('en-US')}**`,
    `- Resolved this run: **${(totals.resolved_synonyms + totals.resolved_antonyms).toLocaleString('en-US')}** (${totals.resolved_synonyms.toLocaleString('en-US')} synonyms, ${totals.resolved_antonyms.toLocaleString('en-US')} antonyms; ${(totals.inflected_synonyms + totals.inflected_antonyms).toLocaleString('en-US')} inflected forms, ${(totals.phrase_synonyms + totals.phrase_antonyms).toLocaleString('en-US')} phrase heads)`,
    `- Still unresolved synonyms: **${totals.unresolved_synonyms.toLocaleString('en-US')}**`,
    `- Still unresolved antonyms: **${totals.unresolved_antonyms.toLocaleString('en-US')}**`,
    `- Ambiguous terms: **${(totals.ambiguous_synonyms + totals.ambiguous_antonyms).toLocaleString('en-US')}**`,
    `- Terms with no matching entry: **${(totals.missing_synonyms + totals.missing_antonyms).toLocaleString('en-US')}**`,
    `- Self-references skipped: **${totals.self_references.toLocaleString('en-US')}**`,
    `- Entries without synonyms: **${totals.entries_without_synonyms.toLocaleString('en-US')}**`,
    `- Entries without antonyms: **${totals.entries_without_antonyms.toLocaleString('en-US')}**`,
    `- Entries without either: **${totals.entries_without_relations.toLocaleString('en-US')}**`,
    '',
    '| Language | Entries | Synonym IDs now | Antonym IDs now | Unresolved synonyms | Unresolved antonyms | Ambiguous | Missing | Self |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...Object.entries(stats).sort(([a], [b]) => a.localeCompare(b)).map(([lang, s]) =>
      `| ${lang} | ${s.entries} | ${s.synonym_ids_total} | ${s.antonym_ids_total} | ${s.unresolved_synonyms} | ${s.unresolved_antonyms} | ${s.ambiguous_synonyms + s.ambiguous_antonyms} | ${s.missing_synonyms + s.missing_antonyms} | ${s.self_references} |`
    ),
    ''
  ];
  lines.push(
    '## Entries without relations',
    '',
    'A missing relation is not a defect: many words have no natural synonym or antonym. These counts',
    'show where the dictionary has no relation at all, so later editorial work can target them.',
    '',
    '| Language | Entries | No synonyms | No antonyms | No relations |',
    '| --- | ---: | ---: | ---: | ---: |',
    ...Object.entries(stats).sort(([a], [b]) => a.localeCompare(b)).map(([lang, s]) =>
      `| ${lang} | ${s.entries} | ${s.entries_without_synonyms} | ${s.entries_without_antonyms} | ${s.entries_without_relations} |`
    ),
    ''
  );
  if (ambiguousSamples.length) {
    lines.push('## Ambiguous terms left unresolved', '', '| Entry | Term | Candidate ids |', '| --- | --- | --- |');
    for (const sample of ambiguousSamples) {
      lines.push(`| \`${sample.entry}\` | \`${sample.term}\` | ${sample.candidates.map((id) => `\`${id}\``).join(', ')} |`);
    }
    lines.push('');
  }
  fs.mkdirSync(path.dirname(REPORT_MD), { recursive: true });
  fs.writeFileSync(REPORT_MD, lines.join('\n'));
  fs.writeFileSync(REPORT_JSON, JSON.stringify({ generated: TODAY, totals, languages: stats, ambiguous_samples: ambiguousSamples }, null, 2) + '\n');
  fs.writeFileSync(REPORT_UNRESOLVED, JSON.stringify({ generated: TODAY, languages: unresolvedTerms }, null, 2) + '\n');
}

function main() {
  const checkOnly = process.argv.includes('--check');
  const { files, arrays, records } = loadFiles();
  const index = buildIndex(records);
  const stats = {};
  const ambiguousSamples = [];
  let changedEntries = 0;
  let changedFiles = 0;

  for (const [file, data] of arrays) {
    let fileChanged = false;
    for (const entry of data) {
      const lang = String(entry.language || '').toLowerCase();
      if (!stats[lang]) stats[lang] = emptyStats();
      stats[lang].entries += 1;

      let changed = false;
      for (const [unresolvedField, idField, kind] of [
        ['unresolved_synonyms', 'synonym_ids', 'synonym'],
        ['unresolved_antonyms', 'antonym_ids', 'antonym']
      ]) {
        const terms = Array.isArray(entry[unresolvedField]) ? entry[unresolvedField] : [];
        if (!terms.length) continue;
        const originalTerms = terms.slice();
        const originalIds = Array.isArray(entry[idField]) ? entry[idField].slice() : [];
        const remaining = [];
        const resolved = [];
        for (const term of terms) {
          const result = chooseTarget(entry, term, index);
          if (result.target) {
            resolved.push(result.target.id);
            if (kind === 'synonym') stats[lang].resolved_synonyms += 1;
            else stats[lang].resolved_antonyms += 1;
            if (result.reason === 'inflected') {
              if (kind === 'synonym') stats[lang].inflected_synonyms += 1;
              else stats[lang].inflected_antonyms += 1;
            }
            if (result.reason === 'phrase-head') {
              if (kind === 'synonym') stats[lang].phrase_synonyms += 1;
              else stats[lang].phrase_antonyms += 1;
            }
          } else {
            remaining.push(term);
            if (result.reason === 'ambiguous') {
              if (kind === 'synonym') stats[lang].ambiguous_synonyms += 1;
              else stats[lang].ambiguous_antonyms += 1;
              if (ambiguousSamples.length < 200) {
                ambiguousSamples.push({ entry: entry.id, term, candidates: result.candidates.map((candidate) => candidate.id) });
              }
            } else if (result.reason === 'missing') {
              if (kind === 'synonym') stats[lang].missing_synonyms += 1;
              else stats[lang].missing_antonyms += 1;
            } else {
              stats[lang].self_references += 1;
            }
          }
        }
        if (resolved.length) {
          entry[idField] = unique([...(entry[idField] || []), ...resolved]);
        }
        if (remaining.length) entry[unresolvedField] = unique(remaining);
        else delete entry[unresolvedField];
        const newTerms = entry[unresolvedField] || [];
        if (resolved.length ||
            JSON.stringify(originalTerms) !== JSON.stringify(newTerms) ||
            JSON.stringify(originalIds) !== JSON.stringify(entry[idField] || [])) {
          changed = true;
        }
      }

      if ((entry.antonym_ids?.length || entry.unresolved_antonyms?.length) && entry.no_antonym === true) {
        delete entry.no_antonym;
        changed = true;
      }
      if (changed) {
        entry.updated = TODAY;
        changedEntries += 1;
        fileChanged = true;
      }
    }
    if (fileChanged) {
      changedFiles += 1;
      if (!checkOnly) fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
    }
  }

  for (const s of Object.values(stats)) {
    s.unresolved_synonyms = 0;
    s.unresolved_antonyms = 0;
  }
  // Recount the remaining unresolved values after the write pass.
  for (const { entry } of records) {
    const lang = String(entry.language || '').toLowerCase();
    if (!stats[lang]) continue;
    stats[lang].unresolved_synonyms += (entry.unresolved_synonyms || []).length;
    stats[lang].unresolved_antonyms += (entry.unresolved_antonyms || []).length;
    stats[lang].synonym_ids_total += (entry.synonym_ids || []).length;
    stats[lang].antonym_ids_total += (entry.antonym_ids || []).length;
    const hasSynonyms = (entry.synonym_ids || []).length || (entry.unresolved_synonyms || []).length;
    const hasAntonyms = (entry.antonym_ids || []).length || (entry.unresolved_antonyms || []).length;
    if (!hasSynonyms) stats[lang].entries_without_synonyms += 1;
    if (!hasAntonyms) stats[lang].entries_without_antonyms += 1;
    if (!hasSynonyms && !hasAntonyms) stats[lang].entries_without_relations += 1;
  }

  const unresolvedTerms = {};
  for (const { entry } of records) {
    const lang = String(entry.language || '').toLowerCase();
    if (!unresolvedTerms[lang]) unresolvedTerms[lang] = { synonyms: {}, antonyms: {} };
    for (const term of entry.unresolved_synonyms || []) {
      unresolvedTerms[lang].synonyms[term] = (unresolvedTerms[lang].synonyms[term] || 0) + 1;
    }
    for (const term of entry.unresolved_antonyms || []) {
      unresolvedTerms[lang].antonyms[term] = (unresolvedTerms[lang].antonyms[term] || 0) + 1;
    }
  }

  if (!checkOnly) report(stats, changedFiles, ambiguousSamples, unresolvedTerms);
  if (checkOnly && !changedFiles && !changedEntries) return;
  printTable(stats);
  const totals = Object.values(stats).reduce((acc, s) => {
    for (const key of Object.keys(acc)) acc[key] += s[key];
    return acc;
  }, emptyStats());
  console.log('');
  console.log(JSON.stringify({ mode: checkOnly ? 'check' : 'write', files: files.length, changed_files: changedFiles, changed_entries: changedEntries, ...totals }, null, 2));

  if (checkOnly && (changedFiles || changedEntries)) process.exitCode = 1;
}

main();
