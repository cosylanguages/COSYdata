#!/usr/bin/env node
/**
 * Fail fast when an entry's language disagrees with the language encoded in its path.
 *
 * The `language` field is kept; this gate only asserts that it agrees with the
 * folder (or, for staging exports and generated indexes, the filename).
 *
 *   node scripts/check-language-folders.cjs
 *
 * Covered:
 *   vocabulary/<lang>/...                  entry.language
 *   vocabulary/_canonical/<lang>/...       entry.language when present (staging)
 *   functional-phrases/<lang>/...          entry.language
 *   curriculum/<lang>/...                  entry.language when present
 *   daily/<lang>/...                       top-level lang, or id prefix for idioms
 *   practice/items/<lang>/...              top-level lang and item.lang
 *   intake/<dir>/vocabulary-export-<lang>.json entry.language
 *   shared/data/definition-index/<lang>.json record id prefix
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const LANGUAGE_RE = /^[a-z]{2}$/;
const AREAS = [
  'vocabulary',
  'functional-phrases',
  'curriculum',
  'daily',
  'practice/items',
  'intake',
  'shared/data/definition-index'
];
// Generated indexes duplicate source entries and do not carry `language`.
const GENERATED_INDEX_FILES = new Set([
  'index.json',
  'flat-index.json',
  'search-index.json',
  'themes-index.json',
  'manifest.json'
]);

function languageCode(value) {
  return typeof value === 'string' && LANGUAGE_RE.test(value) ? value : null;
}

function expectedLanguageForPath(relPath) {
  const parts = relPath.split('/');
  if (parts[0] === 'vocabulary') {
    return languageCode(parts[1] === '_canonical' ? parts[2] : parts[1]);
  }
  if (parts[0] === 'functional-phrases' || parts[0] === 'curriculum' || parts[0] === 'daily') {
    return languageCode(parts[1]);
  }
  if (parts[0] === 'practice' && parts[1] === 'items') {
    return languageCode(parts[2]);
  }
  if (parts[0] === 'intake') {
    const match = path.basename(relPath).match(/^vocabulary-export-([a-z]{2})\.json$/);
    return match ? match[1] : null;
  }
  if (parts[0] === 'shared' && parts[1] === 'data' && parts[2] === 'definition-index') {
    return languageCode(path.basename(relPath, '.json'));
  }
  return null;
}

function entriesOf(data) {
  if (Array.isArray(data)) return data;
  if (data && typeof data === 'object') {
    if (Array.isArray(data.items)) return data.items;
    if (data.id) return [data];
  }
  return [];
}

function collectLanguageErrors(relPath, data) {
  const expected = expectedLanguageForPath(relPath);
  if (!expected) return { expected: null, checked: 0, errors: [] };

  const errors = [];
  let checked = 0;

  const check = (actual, where) => {
    if (actual === undefined || actual === null) return;
    checked += 1;
    if (String(actual) !== expected) {
      errors.push({ relPath, where, expected, actual: String(actual) });
    }
  };

  const checkEntry = (entry) => {
    if (!entry || typeof entry !== 'object') return;
    if (typeof entry.language === 'string') {
      check(entry.language, `language${entry.id ? ` (${entry.id})` : ''}`);
    } else if (typeof entry.lang === 'string') {
      check(entry.lang, `lang${entry.id ? ` (${entry.id})` : ''}`);
    }
  };

  const entries = entriesOf(data);
  for (const entry of entries) checkEntry(entry);

  if (relPath.startsWith('daily/') || relPath.startsWith('practice/items/')) {
    if (data && typeof data === 'object' && !Array.isArray(data)) check(data.lang, 'top-level lang');
  }

  if (relPath.startsWith('shared/data/definition-index/')) {
    for (const entry of entries) {
      if (entry && typeof entry.id === 'string') {
        check(entry.id.split(':')[0], `id prefix (${entry.id})`);
      }
    }
  }

  if (relPath.startsWith('practice/items/') && data && Array.isArray(data.items)) {
    for (const item of data.items) {
      if (item && !item.lang && typeof item.id === 'string') {
        check(item.id.split(':')[0], `id prefix (${item.id})`);
      }
    }
  }

  if (relPath.startsWith('daily/')) {
    // Legacy daily idiom files and exclude lists carry no `lang`; their IDs still name the language.
    if (entries.length && !entries.some((entry) => entry && (entry.lang || entry.language))) {
      for (const entry of entries) {
        if (typeof entry === 'string') {
          check(entry.split(':')[0], `id prefix (${entry})`);
        } else if (entry && typeof entry.id === 'string') {
          check(entry.id.split(':')[0], `id prefix (${entry.id})`);
        }
      }
    }
    // Calendar cards are nested under days/<date>/<level>; their IDs carry the language too.
    if (data && typeof data === 'object' && !Array.isArray(data) && data.days && typeof data.days === 'object') {
      for (const day of Object.values(data.days)) {
        if (!day || typeof day !== 'object') continue;
        for (const card of Object.values(day)) {
          if (card && typeof card.id === 'string') {
            check(card.id.split(':')[0], `id prefix (${card.id})`);
          }
        }
      }
    }
  }

  return { expected, checked, errors };
}

function walkJson(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      walkJson(full, out);
    } else if (item.name.endsWith('.json') && !GENERATED_INDEX_FILES.has(item.name)) {
      out.push(full);
    }
  }
  return out;
}

function main() {
  const errors = [];
  let filesChecked = 0;
  let filesSkipped = 0;
  let fieldsChecked = 0;

  for (const area of AREAS) {
    for (const file of walkJson(path.join(ROOT, area))) {
      const relPath = path.relative(ROOT, file).replace(/\\/g, '/');
      let data;
      try {
        data = JSON.parse(fs.readFileSync(file, 'utf8'));
      } catch (error) {
        errors.push({ relPath, where: 'JSON parse', expected: 'valid JSON', actual: error.message });
        continue;
      }

      const result = collectLanguageErrors(relPath, data);
      if (!result.expected) {
        filesSkipped += 1;
        continue;
      }
      filesChecked += 1;
      fieldsChecked += result.checked;
      errors.push(...result.errors);
    }
  }

  if (errors.length) {
    for (const error of errors) {
      console.error(`\n[LANGUAGE FOLDER ERROR] File: ${error.relPath}`);
      console.error(`  - ${error.where}: expected '${error.expected}' from the path, found '${error.actual}'`);
    }
    console.error(`\nLanguage-folder check failed: ${errors.length} mismatch(es) in ${filesChecked} file(s).`);
    process.exit(1);
  }

  console.log(`Language-folder check passed: ${filesChecked} file(s), ${fieldsChecked} language field(s), ${filesSkipped} file(s) without a language path.`);
}

module.exports = {
  AREAS,
  GENERATED_INDEX_FILES,
  expectedLanguageForPath,
  collectLanguageErrors
};

if (require.main === module) main();
