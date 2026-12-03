import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'shared', 'emoji', 'openmoji');
const SVG_DIR = path.join(DIR, 'color', 'svg');

test('the OpenMoji subset is complete and matches its manifest', () => {
  const map = JSON.parse(fs.readFileSync(path.join(DIR, 'map.json'), 'utf8'));
  const manifest = JSON.parse(fs.readFileSync(path.join(DIR, 'MANIFEST.json'), 'utf8'));

  assert.equal(map.version, 1);
  assert.equal(map.openmoji, '17.0.0');
  assert.equal(map.license, 'CC BY-SA 4.0');
  assert.equal(manifest.openmoji_version, '17.0.0');
  assert.equal(manifest.license, 'CC BY-SA 4.0');
  assert.equal(manifest.license_url, 'https://creativecommons.org/licenses/by-sa/4.0/');
  assert.ok(manifest.tarball_sha256, 'the pinned tarball hash is recorded');
  assert.match(
    fs.readFileSync(path.join(DIR, 'LICENSE.txt'), 'utf8'),
    /Attribution-ShareAlike 4.0 International/
  );

  const hexcodes = new Set(Object.values(map.map));
  assert.equal(manifest.files.length, hexcodes.size);

  for (const file of manifest.files) {
    const buffer = fs.readFileSync(path.join(SVG_DIR, `${file.hexcode}.svg`));
    assert.equal(buffer.length, file.bytes, `${file.hexcode}.svg size`);
    assert.equal(
      crypto.createHash('sha256').update(buffer).digest('hex'),
      file.sha256,
      `${file.hexcode}.svg hash`
    );
  }

  const mapHash = crypto
    .createHash('sha256')
    .update(fs.readFileSync(path.join(DIR, 'map.json')))
    .digest('hex');
  assert.equal(mapHash, manifest.map_sha256);
});
