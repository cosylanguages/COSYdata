'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { readEntries } = require('./vocabulary-scan.cjs');

const ROOT = path.join(__dirname, '..', '..');
const OPENMOJI_VERSION = '17.0.0';
const OPENMOJI_TARBALL_URL = `https://registry.npmjs.org/openmoji/-/openmoji-${OPENMOJI_VERSION}.tgz`;
const OPENMOJI_TARBALL_SHA256 = '55ee7d13485dec86e9f38c1f3a645a13382d33ff97c0cd845ee824b0aef45e68';
const OPENMOJI_SOURCE = `https://www.npmjs.com/package/openmoji/v/${OPENMOJI_VERSION}`;
const OPENMOJI_LICENSE_URL = 'https://creativecommons.org/licenses/by-sa/4.0/';
const OPENMOJI_DIR = path.join(ROOT, 'shared', 'emoji', 'openmoji');
const OPENMOJI_SVG_DIR = path.join(OPENMOJI_DIR, 'color', 'svg');

function splitGraphemes(value) {
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    return Array.from(
      new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(value),
      (part) => part.segment
    );
  }
  return Array.from(value);
}

function stripVariationSelectors(value) {
  return value.replace(/\uFE0F/g, '');
}

function isEmojiLike(value) {
  return /\p{Emoji}/u.test(value);
}

function sha256(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

function collectEmojiGraphemes() {
  const { entries } = readEntries(path.join(ROOT, 'vocabulary'));
  const graphemes = new Map();
  let entriesWithEmoji = 0;
  let entriesNoEmoji = 0;

  for (const { entry } of entries) {
    if (entry.no_emoji) {
      entriesNoEmoji += 1;
      continue;
    }
    if (!entry.emoji || typeof entry.emoji !== 'string') continue;
    entriesWithEmoji += 1;
    for (const grapheme of splitGraphemes(entry.emoji)) {
      graphemes.set(grapheme, (graphemes.get(grapheme) || 0) + 1);
    }
  }

  return { graphemes, entriesWithEmoji, entriesNoEmoji };
}

function writeIfChanged(file, content) {
  const buffer = Buffer.isBuffer(content) ? content : Buffer.from(content);
  if (fs.existsSync(file)) {
    const current = fs.readFileSync(file);
    if (current.equals(buffer)) return false;
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, buffer);
  return true;
}

module.exports = {
  ROOT,
  OPENMOJI_VERSION,
  OPENMOJI_TARBALL_URL,
  OPENMOJI_TARBALL_SHA256,
  OPENMOJI_SOURCE,
  OPENMOJI_LICENSE_URL,
  OPENMOJI_DIR,
  OPENMOJI_SVG_DIR,
  splitGraphemes,
  stripVariationSelectors,
  isEmojiLike,
  sha256,
  collectEmojiGraphemes,
  writeIfChanged
};
