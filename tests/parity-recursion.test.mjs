import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const require = createRequire(import.meta.url);
const { loadLevelEntries } = require('../scripts/a0-a1-parity.cjs');
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('parity loader includes nested housing vocabulary files', () => {
  const entries = loadLevelEntries(rootDir, 'en', 'a0_a1');
  assert.equal(entries.length, 1684);
  const nested = entries.filter((entry) => entry._filename.startsWith('housing/'));
  assert.ok(nested.length > 0);
  assert.ok(nested.some((entry) => entry._filename === 'housing/homes.json'));
});

test('parity loader ignores index files and records relative paths', () => {
  const entries = loadLevelEntries(rootDir, 'en', 'a0_a1');
  assert.ok(entries.every((entry) => !entry._filename.endsWith('index.json')));
  assert.ok(entries.every((entry) => !path.isAbsolute(entry._filename)));
});
