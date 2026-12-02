import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slots = JSON.parse(fs.readFileSync(path.join(root, 'shared', 'audit', 'core-slots.json'), 'utf8'));

test('every slot has at least one surface form in every language', () => {
  for (const lang of slots.languages) {
    const forms = slots.forms[lang];
    assert.ok(forms, `${lang} has no forms object`);
    for (const slot of slots.slots) {
      const accepted = forms[slot];
      assert.ok(Array.isArray(accepted) && accepted.length > 0, `${lang}/${slot} has no accepted form`);
      for (const form of accepted) {
        assert.ok(typeof form === 'string' && form.trim().length > 0, `${lang}/${slot} has an empty form`);
      }
    }
  }
});

test('slot ids are unique and no language carries an unknown slot', () => {
  assert.equal(new Set(slots.slots).size, slots.slots.length, 'duplicate slot id');
  for (const lang of slots.languages) {
    for (const key of Object.keys(slots.forms[lang])) {
      assert.ok(slots.slots.includes(key), `${lang} has unknown slot ${key}`);
    }
  }
});

test('the audit exits clean and writes its report', () => {
  const output = execFileSync(process.execPath, [path.join(root, 'scripts', 'audit-core-vocabulary.cjs'), '--check'], {
    cwd: root,
    encoding: 'utf8',
  });
  for (const lang of slots.languages) {
    assert.match(output, new RegExp(`^${lang}: 0 missing slot`, 'm'), `${lang} reports a missing slot`);
  }
  const report = fs.readFileSync(path.join(root, 'reports', 'core-vocabulary.md'), 'utf8');
  assert.match(report, /Core vocabulary necessity audit/);
});
