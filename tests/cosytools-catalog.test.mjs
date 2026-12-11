import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SNAPSHOT = path.join(ROOT, 'shared', 'cosytools-catalog.json');
const catalog = JSON.parse(fs.readFileSync(SNAPSHOT, 'utf8'));
const languages = ['en', 'fr', 'it', 'de', 'ru', 'el', 'es', 'pt', 'hy', 'ka', 'ba', 'br', 'cv', 'tt'];

test('the COSYtools snapshot names its owner, commit and base URL', () => {
  assert.equal(catalog.source, 'COSYtools');
  assert.match(catalog.commit, /^[0-9a-f]{7,40}$/);
  assert.equal(catalog.base_url, 'https://cosylanguages.github.io/COSYtools/');
  assert.ok(catalog.catalog_url.includes(catalog.commit), 'catalog URL is pinned to the commit');
  assert.ok(Array.isArray(catalog.tools) && catalog.tools.length > 0);
});

test('every dictionary language has a COSYtools tool and a conjugation tool', () => {
  const byLanguage = new Map();
  for (const tool of catalog.tools) {
    if (!byLanguage.has(tool.language)) byLanguage.set(tool.language, []);
    byLanguage.get(tool.language).push(tool);
  }
  for (const lang of languages) {
    const tools = byLanguage.get(lang) || [];
    assert.ok(tools.length > 0, `${lang} has a COSYtools tool`);
    assert.ok(tools.some((tool) => tool.type === 'conjugation'), `${lang} has a conjugation tool`);
  }
});

test('tool ids, types, statuses and paths are safe and unique', () => {
  const ids = new Set();
  for (const tool of catalog.tools) {
    assert.ok(!ids.has(tool.id), `unique tool id: ${tool.id}`);
    ids.add(tool.id);
    assert.ok(['conjugation', 'gender', 'nouns', 'case', 'gender-case', 'prepositions', 'syntax', 'speaking'].includes(tool.type), `known type: ${tool.id}`);
    assert.ok(['stable', 'beta', 'stub'].includes(tool.status), `known status: ${tool.id}`);
    assert.match(tool.entry_url, /^tools\/[a-z]{2,3}\/[a-z0-9-]+\/index\.html$/, `safe entry URL: ${tool.id}`);
    for (const file of tool.data_file_paths) {
      assert.match(file, /^tools\/[a-z]{2,3}\/[a-z0-9-]+(?:\/data)?\/[a-z0-9._-]+\.json$/, `safe data path: ${tool.id}`);
    }
  }
});

test('the dictionary links language tools and entry-level tools', () => {
  const ui = fs.readFileSync(path.join(ROOT, 'shared', 'dictionary-ui.js'), 'utf8');
  assert.match(ui, /cosytools-catalog\.json/);
  assert.match(ui, /cosy-dict-tools/);
  assert.match(ui, /Practise in COSYtools/);
});

test('the snapshot passes its own check', () => {
  const output = execFileSync(process.execPath, ['scripts/sync-cosytools-catalog.cjs', '--check'], {
    cwd: ROOT,
    encoding: 'utf8'
  });
  assert.match(output, /COSYtools catalog snapshot is valid/);
});
