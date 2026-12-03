'use strict';

/**
 * Verifies that the committed OpenMoji subset matches the vocabulary and the
 * pinned release. This is the gate that keeps `map.json` from going stale when
 * an entry gains a new emoji.
 */
const fs = require('node:fs');
const path = require('node:path');
const {
  OPENMOJI_VERSION,
  OPENMOJI_TARBALL_SHA256,
  OPENMOJI_DIR,
  OPENMOJI_SVG_DIR,
  stripVariationSelectors,
  isEmojiLike,
  sha256,
  collectEmojiGraphemes
} = require('./lib/emoji.cjs');

function fail(message) {
  console.error(`[check:emoji] ${message}`);
  process.exitCode = 1;
}

function main() {
  const mapPath = path.join(OPENMOJI_DIR, 'map.json');
  const manifestPath = path.join(OPENMOJI_DIR, 'MANIFEST.json');
  const licensePath = path.join(OPENMOJI_DIR, 'LICENSE.txt');

  for (const file of [mapPath, manifestPath, licensePath]) {
    if (!fs.existsSync(file)) {
      fail(`missing ${path.relative(process.cwd(), file)}`);
      return;
    }
  }

  const mapDoc = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const license = fs.readFileSync(licensePath, 'utf8');

  if (mapDoc.version !== 1) fail('map.json version must be 1');
  if (mapDoc.openmoji !== OPENMOJI_VERSION) {
    fail(`map.json is for OpenMoji ${mapDoc.openmoji}, expected ${OPENMOJI_VERSION}`);
  }
  if (mapDoc.license !== 'CC BY-SA 4.0') fail('map.json license must be CC BY-SA 4.0');
  if (manifest.openmoji_version !== OPENMOJI_VERSION) {
    fail(`MANIFEST.json is for OpenMoji ${manifest.openmoji_version}, expected ${OPENMOJI_VERSION}`);
  }
  if (manifest.tarball_sha256 !== OPENMOJI_TARBALL_SHA256) {
    fail('MANIFEST.json tarball SHA-256 does not match the pinned release');
  }
  if (!license.includes('Attribution-ShareAlike 4.0 International')) {
    fail('LICENSE.txt does not contain the CC BY-SA 4.0 text');
  }

  const { graphemes } = collectEmojiGraphemes();
  const used = new Set(graphemes.keys());
  const expectedKeys = new Set();
  for (const grapheme of used) {
    if (!mapDoc.map[grapheme]) continue;
    expectedKeys.add(grapheme);
    const alias = stripVariationSelectors(grapheme);
    if (alias !== grapheme && mapDoc.map[alias]) expectedKeys.add(alias);
  }

  const mapKeys = new Set(Object.keys(mapDoc.map));
  const missingKeys = [...expectedKeys].filter((key) => !mapKeys.has(key));
  const extraKeys = [...mapKeys].filter((key) => !expectedKeys.has(key));

  if (missingKeys.length) {
    fail(`map.json is stale; missing: ${missingKeys.join(' ')} (run npm run build:emoji)`);
  }
  if (extraKeys.length) {
    fail(`map.json has unused keys: ${extraKeys.join(' ')} (run npm run build:emoji)`);
  }

  const expectedUnmapped = [...used]
    .filter((grapheme) => !mapDoc.map[grapheme])
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  const actualUnmapped = [...(mapDoc.unmapped || [])].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  if (JSON.stringify(expectedUnmapped) !== JSON.stringify(actualUnmapped)) {
    fail('map.json unmapped list is stale (run npm run build:emoji)');
  }

  const hexcodes = new Set(Object.values(mapDoc.map));
  const manifestFiles = new Map((manifest.files || []).map((file) => [file.hexcode, file]));
  if (manifestFiles.size !== hexcodes.size) {
    fail(`MANIFEST.json lists ${manifestFiles.size} files, map.json needs ${hexcodes.size}`);
  }

  for (const hexcode of hexcodes) {
    const file = manifestFiles.get(hexcode);
    if (!file) {
      fail(`MANIFEST.json is missing ${hexcode}`);
      continue;
    }
    const svgPath = path.join(OPENMOJI_SVG_DIR, `${hexcode}.svg`);
    if (!fs.existsSync(svgPath)) {
      fail(`missing SVG file ${hexcode}.svg`);
      continue;
    }
    const buffer = fs.readFileSync(svgPath);
    if (buffer.length !== file.bytes) {
      fail(`${hexcode}.svg size changed; expected ${file.bytes}, got ${buffer.length}`);
    }
    if (sha256(buffer) !== file.sha256) {
      fail(`${hexcode}.svg SHA-256 changed; run npm run build:emoji`);
    }
  }

  const svgFiles = new Set(
    fs
      .readdirSync(OPENMOJI_SVG_DIR)
      .filter((name) => name.endsWith('.svg'))
      .map((name) => name.slice(0, -4))
  );
  const extraSvg = [...svgFiles].filter((hexcode) => !hexcodes.has(hexcode));
  if (extraSvg.length) {
    fail(`unused SVG file(s): ${extraSvg.join(' ')} (run npm run build:emoji)`);
  }

  if (sha256(fs.readFileSync(mapPath)) !== manifest.map_sha256) {
    fail('map.json SHA-256 does not match MANIFEST.json');
  }
  const totalBytes = [...manifestFiles.values()].reduce((sum, file) => sum + file.bytes, 0);
  if (manifest.total_bytes !== totalBytes) {
    fail(`MANIFEST.json total_bytes is ${manifest.total_bytes}, expected ${totalBytes}`);
  }

  const missingEmoji = expectedUnmapped.filter(isEmojiLike);
  if (missingEmoji.length) {
    console.warn(
      `[check:emoji] ${missingEmoji.length} emoji grapheme(s) use the native fallback: ${missingEmoji.join(' ')}`
    );
  }

  if (process.exitCode) return;
  console.log(
    `OpenMoji subset is up to date (${hexcodes.size} SVG files, ${manifest.total_bytes} bytes).`
  );
}

main();
