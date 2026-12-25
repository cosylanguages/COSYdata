#!/usr/bin/env node
/**
 * Snapshots the COSYtools tool catalog.
 *
 * COSYtools owns the full conjugation, gender/declension and preposition
 * engines. COSYdictionary does not copy those tables; it records which tools exist,
 * links to them from the dictionary, and keeps the snapshot honest.
 *
 *   node scripts/sync-cosytools-catalog.cjs ../COSYtools
 *   node scripts/sync-cosytools-catalog.cjs --check
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const SNAPSHOT = path.join(ROOT, 'shared', 'cosytools-catalog.json');
const DEFAULT_SOURCE = path.resolve(ROOT, '..', 'COSYtools');
const BASE_URL = 'https://cosylanguages.github.io/COSYtools/';
const LANGUAGES = new Set(['en', 'fr', 'it', 'de', 'ru', 'el', 'es', 'pt', 'hy', 'ka', 'ba', 'br', 'cv', 'tt']);
const TYPES = new Set(['conjugation', 'gender', 'nouns', 'case', 'gender-case', 'prepositions', 'syntax', 'speaking']);
const STATUSES = new Set(['stable', 'beta', 'stub']);

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

function snapshot(sourceDir) {
  const catalogPath = path.join(sourceDir, 'catalog.json');
  if (!fs.existsSync(catalogPath)) throw new Error(`catalog.json not found in ${sourceDir}`);
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  if (!Array.isArray(catalog)) throw new Error('catalog.json must be an array');
  const commit = execFileSync('git', ['-C', sourceDir, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  const tools = catalog.map((tool) => ({
    id: tool.id,
    language: tool.language,
    type: tool.type,
    status: tool.status,
    title: tool.title,
    description: tool.description || '',
    entry_url: tool.entry_url,
    data_file_paths: tool.data_file_paths || [],
    entry_counts: tool.entry_counts || {}
  })).sort((a, b) => (a.language + a.type + a.id).localeCompare(b.language + b.type + b.id));
  return {
    source: 'COSYtools',
    commit,
    base_url: BASE_URL,
    catalog_url: `https://raw.githubusercontent.com/cosylanguages/COSYtools/${commit}/catalog.json`,
    generated: new Date().toISOString().slice(0, 10),
    tools
  };
}

function check(data) {
  if (data.source !== 'COSYtools') fail('source must be COSYtools');
  if (!/^[0-9a-f]{7,40}$/.test(String(data.commit || ''))) fail('commit must be a git SHA');
  if (data.base_url !== BASE_URL) fail(`base_url must be ${BASE_URL}`);
  if (!String(data.catalog_url || '').includes(String(data.commit))) fail('catalog_url must pin the commit');
  if (!Array.isArray(data.tools) || !data.tools.length) { fail('tools must be a non-empty array'); return; }
  const ids = new Set();
  const langs = new Set();
  const conjugations = new Set();
  for (const tool of data.tools) {
    if (!tool.id || ids.has(tool.id)) fail(`duplicate or missing tool id: ${tool.id}`);
    ids.add(tool.id);
    if (!LANGUAGES.has(tool.language)) fail(`${tool.id}: unknown language ${tool.language}`);
    langs.add(tool.language);
    if (!TYPES.has(tool.type)) fail(`${tool.id}: unknown type ${tool.type}`);
    if (!STATUSES.has(tool.status)) fail(`${tool.id}: unknown status ${tool.status}`);
    if (tool.type === 'conjugation') conjugations.add(tool.language);
    if (!/^tools\/[a-z]{2,3}\/[a-z0-9-]+\/index\.html$/.test(String(tool.entry_url || ''))) {
      fail(`${tool.id}: entry_url must be a relative tools/.../index.html path`);
    }
    for (const file of tool.data_file_paths || []) {
      if (!/^tools\/[a-z]{2,3}\/[a-z0-9-]+(?:\/data)?\/[a-z0-9._-]+\.json$/.test(String(file))) {
        fail(`${tool.id}: unsafe data path ${file}`);
      }
    }
  }
  for (const lang of LANGUAGES) {
    if (!langs.has(lang)) fail(`language ${lang} has no COSYtools tool`);
    if (!conjugations.has(lang)) fail(`language ${lang} has no conjugation tool`);
  }
  if (process.exitCode) return;
  console.log(`COSYtools catalog snapshot is valid (${data.tools.length} tools, ${langs.size} languages).`);
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes('--check')) {
    if (!fs.existsSync(SNAPSHOT)) return fail('shared/cosytools-catalog.json is missing. Run: npm run sync:cosytools-catalog');
    return check(JSON.parse(fs.readFileSync(SNAPSHOT, 'utf8')));
  }
  const sourceDir = args.find((arg) => !arg.startsWith('--')) || DEFAULT_SOURCE;
  const data = snapshot(sourceDir);
  fs.writeFileSync(SNAPSHOT, JSON.stringify(data, null, 2) + '\n');
  console.log(`Wrote ${path.relative(ROOT, SNAPSHOT)} with ${data.tools.length} COSYtools tools from ${data.commit.slice(0, 7)}.`);
}

try {
  main();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
