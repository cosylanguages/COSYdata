'use strict';

/**
 * Builds the committed OpenMoji subset used by the dictionary.
 *
 * The source is the pinned OpenMoji npm tarball. Only the SVG files referenced
 * by the vocabulary are copied; the SVG bytes are never rewritten. The map and
 * manifest let `npm run check:emoji` verify that the subset is fresh and that
 * every file still matches the pinned release.
 */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const {
  ROOT,
  OPENMOJI_VERSION,
  OPENMOJI_TARBALL_URL,
  OPENMOJI_TARBALL_SHA256,
  OPENMOJI_SOURCE,
  OPENMOJI_LICENSE_URL,
  OPENMOJI_DIR,
  OPENMOJI_SVG_DIR,
  stripVariationSelectors,
  isEmojiLike,
  sha256,
  collectEmojiGraphemes,
  writeIfChanged
} = require('./lib/emoji.cjs');

const CACHE_DIR = path.join(ROOT, '.cache', 'openmoji');
const TARBALL = path.join(CACHE_DIR, `openmoji-${OPENMOJI_VERSION}.tgz`);
const compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

async function ensureTarball() {
  if (!fs.existsSync(TARBALL)) {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    const response = await fetch(OPENMOJI_TARBALL_URL);
    if (!response.ok) {
      throw new Error(`Could not download ${OPENMOJI_TARBALL_URL}: ${response.status}`);
    }
    fs.writeFileSync(TARBALL, Buffer.from(await response.arrayBuffer()));
  }

  const actual = sha256(fs.readFileSync(TARBALL));
  if (actual !== OPENMOJI_TARBALL_SHA256) {
    throw new Error(
      `OpenMoji tarball hash mismatch: expected ${OPENMOJI_TARBALL_SHA256}, got ${actual}`
    );
  }
}

function readTarEntry(entry) {
  return execFileSync('tar', ['-xOzf', TARBALL, entry], {
    maxBuffer: 64 * 1024 * 1024
  });
}

function extractSvgs(hexcodes) {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cosydictionary-openmoji-'));
  const listFile = path.join(tempDir, 'files.txt');
  fs.writeFileSync(
    listFile,
    hexcodes.map((hexcode) => `package/color/svg/${hexcode}.svg`).join('\n') + '\n'
  );
  execFileSync('tar', ['-xzf', TARBALL, '-C', tempDir, '-T', listFile], {
    stdio: 'pipe'
  });
  return tempDir;
}

function buildLookup(records) {
  const byExact = new Map();
  const byNoVariationSelector = new Map();

  for (const record of records) {
    if (!record.emoji || !record.hexcode) continue;
    byExact.set(record.emoji, record.hexcode);
    const normalized = stripVariationSelectors(record.emoji);
    if (!byNoVariationSelector.has(normalized)) {
      byNoVariationSelector.set(normalized, record.hexcode);
    }
  }

  return { byExact, byNoVariationSelector };
}

function readme() {
  return `# OpenMoji subset

This directory contains the OpenMoji ${OPENMOJI_VERSION} SVG graphics used by the
COSYdictionary dictionary. The files are unmodified copies of \`color/svg/*.svg\` from
the [OpenMoji npm package](${OPENMOJI_SOURCE}).

- Source: https://github.com/hfg-gmuend/openmoji/tree/${OPENMOJI_VERSION}
- License: CC BY-SA 4.0 (see \`LICENSE.txt\`)
- Attribution: All emojis designed by OpenMoji – the open-source emoji and icon
  project. License: CC BY-SA 4.0.
- Regenerate: \`npm run build:emoji\`
- Verify: \`npm run check:emoji\`

\`map.json\` maps each Unicode grapheme used in \`vocabulary/\` to its OpenMoji
hexcode. It is derived from the OpenMoji metadata and is likewise CC BY-SA 4.0.
\`MANIFEST.json\` records the source tarball, its SHA-256, and the SHA-256 of
every SVG and of \`map.json\`.
`;
}

async function main() {
  await ensureTarball();

  const records = JSON.parse(readTarEntry('package/data/openmoji.json').toString('utf8'));
  const { byExact, byNoVariationSelector } = buildLookup(records);
  const { graphemes, entriesWithEmoji } = collectEmojiGraphemes();

  const mapped = new Map();
  const unmapped = [];

  for (const grapheme of graphemes.keys()) {
    const hexcode =
      byExact.get(grapheme) || byNoVariationSelector.get(stripVariationSelectors(grapheme));
    if (!hexcode) {
      unmapped.push(grapheme);
      continue;
    }

    mapped.set(grapheme, hexcode);
    const alias = stripVariationSelectors(grapheme);
    if (alias !== grapheme && !mapped.has(alias)) mapped.set(alias, hexcode);
  }

  const mapObject = {};
  for (const [grapheme, hexcode] of [...mapped.entries()].sort(([a], [b]) => compare(a, b))) {
    mapObject[grapheme] = hexcode;
  }

  const mapDoc = {
    version: 1,
    openmoji: OPENMOJI_VERSION,
    license: 'CC BY-SA 4.0',
    map: mapObject,
    unmapped: [...unmapped].sort(compare)
  };

  const hexcodes = [...new Set(Object.values(mapObject))].sort(compare);
  const tempDir = extractSvgs(hexcodes);

  try {
    fs.mkdirSync(OPENMOJI_SVG_DIR, { recursive: true });
    for (const hexcode of hexcodes) {
      const source = path.join(tempDir, 'package', 'color', 'svg', `${hexcode}.svg`);
      if (!fs.existsSync(source)) {
        throw new Error(`OpenMoji tarball is missing ${hexcode}.svg`);
      }
      writeIfChanged(path.join(OPENMOJI_SVG_DIR, `${hexcode}.svg`), fs.readFileSync(source));
    }
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }

  const hexcodeSet = new Set(hexcodes);
  for (const name of fs.readdirSync(OPENMOJI_SVG_DIR)) {
    if (!name.endsWith('.svg')) continue;
    const hexcode = name.slice(0, -4);
    if (!hexcodeSet.has(hexcode)) {
      fs.unlinkSync(path.join(OPENMOJI_SVG_DIR, name));
    }
  }

  writeIfChanged(path.join(OPENMOJI_DIR, 'LICENSE.txt'), readTarEntry('package/LICENSE.txt'));
  writeIfChanged(path.join(OPENMOJI_DIR, 'README.md'), readme());

  const mapPath = path.join(OPENMOJI_DIR, 'map.json');
  writeIfChanged(mapPath, JSON.stringify(mapDoc, null, 2) + '\n');

  const files = hexcodes.map((hexcode) => {
    const buffer = fs.readFileSync(path.join(OPENMOJI_SVG_DIR, `${hexcode}.svg`));
    return { hexcode, bytes: buffer.length, sha256: sha256(buffer) };
  });

  const manifest = {
    version: 1,
    openmoji_version: OPENMOJI_VERSION,
    source: OPENMOJI_SOURCE,
    tarball: OPENMOJI_TARBALL_URL,
    tarball_sha256: OPENMOJI_TARBALL_SHA256,
    license: 'CC BY-SA 4.0',
    license_url: OPENMOJI_LICENSE_URL,
    map_sha256: sha256(fs.readFileSync(mapPath)),
    total_bytes: files.reduce((sum, file) => sum + file.bytes, 0),
    files
  };
  writeIfChanged(path.join(OPENMOJI_DIR, 'MANIFEST.json'), JSON.stringify(manifest, null, 2) + '\n');

  const missingEmoji = unmapped.filter(isEmojiLike);
  console.log(
    `OpenMoji ${OPENMOJI_VERSION}: ${hexcodes.length} SVG file(s), ${manifest.total_bytes} bytes`
  );
  console.log(
    `Mapped ${mapped.size} grapheme key(s) from ${entriesWithEmoji} entries; ${unmapped.length} fallback(s).`
  );
  if (unmapped.length) {
    console.log(`Native fallbacks: ${unmapped.join(' ')}`);
  }
  if (missingEmoji.length) {
    console.warn(
      `[WARN] ${missingEmoji.length} emoji grapheme(s) have no OpenMoji record and will use the native glyph: ${missingEmoji.join(' ')}`
    );
  }
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exitCode = 1;
});
