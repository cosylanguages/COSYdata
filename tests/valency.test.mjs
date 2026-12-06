import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const doc = JSON.parse(fs.readFileSync(path.join(root, 'shared', 'valency-patterns.json'), 'utf8'));
const patterns = new Set(Object.keys(doc.patterns));

test('every language allows only defined patterns', () => {
  for (const [language, config] of Object.entries(doc.languages)) {
    for (const pattern of config.allowed) {
      assert.ok(patterns.has(pattern), `${language} allows unknown pattern ${pattern}`);
    }
  }
});

test('every defined pattern is allowed in at least one language', () => {
  const used = new Set(Object.values(doc.languages).flatMap((config) => config.allowed));
  for (const pattern of patterns) {
    assert.ok(used.has(pattern), `pattern ${pattern} is not allowed in any language`);
  }
});

test('the valency audit passes', () => {
  execFileSync(process.execPath, ['scripts/audit-valency.cjs', '--check'], {
    cwd: root,
    stdio: 'pipe',
  });
});
