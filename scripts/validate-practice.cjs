#!/usr/bin/env node
/**
 * Validates the practice contract in this repository.
 *
 *   node scripts/validate-practice.cjs
 *
 * Checks the facet registry against its schema, every generated feed against the
 * item schema, and the links between items, feeds, indexes and the vocabulary
 * entries they came from. It does not validate feeds owned by COSYtools or
 * COSYpractice: those repositories run the same check against their own data.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const Ajv2020 = require('ajv/dist/2020');
const addFormats = require('ajv-formats');
const { readEntries } = require('./lib/vocabulary-scan.cjs');

const ROOT = path.resolve(__dirname, '..');
const PRACTICE = path.join(ROOT, 'practice');

const errors = [];

function fail(message) {
  errors.push(message);
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function relative(file) {
  return path.relative(ROOT, file).split(path.sep).join('/');
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) out.push(...walk(full));
    else if (name.endsWith('.json')) out.push(full);
  }
  return out;
}

function vocabularyIds(lang) {
  const { entries } = readEntries(path.join(ROOT, 'vocabulary', lang));
  return new Set(entries.map(({ entry }) => entry.id));
}

function main() {
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  addFormats(ajv);

  const itemSchema = readJson(path.join(ROOT, 'schemas', 'practice-item.schema.json'));
  const feedSchema = readJson(path.join(ROOT, 'schemas', 'practice-feed.schema.json'));
  const registrySchema = readJson(path.join(ROOT, 'schemas', 'taxonomy-practice-facets.schema.json'));
  ajv.addSchema(itemSchema);
  const validateItem = ajv.compile(itemSchema);
  const validateFeed = ajv.compile(feedSchema);
  const validateRegistry = ajv.compile(registrySchema);

  const registry = readJson(path.join(ROOT, 'taxonomy', 'practice-facets.json'));
  if (!validateRegistry(registry)) {
    for (const error of validateRegistry.errors) fail(`registry ${error.instancePath}: ${error.message}`);
    report();
    return;
  }

  const facetById = new Map(registry.facets.map((facet) => [facet.id, facet]));
  const seenIds = new Set();
  const indexByPath = new Map();

  for (const file of walk(PRACTICE)) {
    const body = readJson(file);
    const rel = relative(file);

    if (rel.endsWith('/manifest.json') || rel === 'practice/manifest.json') continue;
    if (rel.endsWith('/index.json')) {
      validateIndex(body, rel, facetById, indexByPath);
      continue;
    }
    validateFeedFile(body, rel, facetById, validateFeed, validateItem, seenIds);
  }

  checkManifest(indexByPath);
  checkOwnedFacets(registry, indexByPath);

  report();
}

function validateIndex(body, rel, facetById, indexByPath) {
  if (body.schema !== 'cosy.practice.index/1') return fail(`${rel}: schema must be cosy.practice.index/1`);
  const facet = facetById.get(body.facet);
  if (!facet) return fail(`${rel}: unknown facet ${body.facet}`);
  if (facet.owner !== body.owner) return fail(`${rel}: owner ${body.owner} does not own ${body.facet}`);
  if (!facet.languages.includes(body.lang)) return fail(`${rel}: ${body.facet} does not list ${body.lang}`);

  let total = 0;
  for (const [level, info] of Object.entries(body.levels || {})) {
    total += info.count;
    const target = path.join(path.dirname(path.resolve(ROOT, rel)), info.file);
    if (!fs.existsSync(target)) fail(`${rel}: level ${level} points at missing ${relative(target)}`);
  }
  if (total !== body.total) fail(`${rel}: total ${body.total} but levels sum to ${total}`);
  indexByPath.set(rel, body);
}

// The item id suffix follows the registry facet id: drop the domain prefix and turn dots into
// colons ("word.article.definite" -> "article:definite"). A facet may add a detail after it
// ("agreement:fs"). docs/practice.md ("Item identity") states the rule.
function facetPathFor(facetId) {
  return facetId.replace(/^(word|form|skill)\./, '').replace(/\./g, ':');
}

function validateFeedFile(body, rel, facetById, validateFeed, validateItem, seenIds) {
  if (!validateFeed(body)) {
    for (const error of validateFeed.errors) fail(`${rel}${error.instancePath}: ${error.message}`);
    return;
  }
  const facet = facetById.get(body.facet);
  if (!facet) return fail(`${rel}: unknown facet ${body.facet}`);
  if (facet.owner !== body.owner) return fail(`${rel}: owner ${body.owner} does not own ${body.facet}`);
  if (body.count !== body.items.length) fail(`${rel}: count ${body.count} but ${body.items.length} items`);

  const ids = vocabularyIds(body.lang);
  for (const item of body.items) {
    if (!validateItem(item)) {
      for (const error of validateItem.errors) fail(`${rel} ${item.id || '?'}${error.instancePath}: ${error.message}`);
      continue;
    }
    if (item.owner !== body.owner) fail(`${rel} ${item.id}: owner ${item.owner} but feed owner ${body.owner}`);
    if (item.lang !== body.lang) fail(`${rel} ${item.id}: lang ${item.lang} but feed lang ${body.lang}`);
    if (item.facet !== body.facet) fail(`${rel} ${item.id}: facet ${item.facet} but feed facet ${body.facet}`);
    if (item.level !== body.level) fail(`${rel} ${item.id}: level ${item.level} but feed level ${body.level}`);
    const [idEntry, idFacetPath = ''] = item.id.split('#');
    const expectedPath = facetPathFor(body.facet);
    if (idFacetPath !== expectedPath && !idFacetPath.startsWith(`${expectedPath}:`)) {
      fail(`${rel} ${item.id}: id facet path "${idFacetPath}" does not follow registry facet ${body.facet} (expected "${expectedPath}", optionally followed by ":detail")`);
    }
    if (idEntry !== item.source.entry) fail(`${rel} ${item.id}: id entry ${idEntry} but source entry ${item.source.entry}`);
    if (seenIds.has(item.id)) fail(`${rel} ${item.id}: duplicate item id`);
    seenIds.add(item.id);

    if (!ids.has(item.source.entry)) fail(`${rel} ${item.id}: source entry ${item.source.entry} not found`);
    if (item.source.path && !fs.existsSync(path.join(ROOT, item.source.path))) {
      fail(`${rel} ${item.id}: source path ${item.source.path} not found`);
    }
    if (item.links && item.links.entry) {
      const target = item.links.entry.split('?')[0];
      if (!fs.existsSync(path.join(ROOT, target))) fail(`${rel} ${item.id}: link ${item.links.entry} not found`);
    }
    if (Array.isArray(item.options) && !item.options.some((option) => option.value === item.answer)) {
      fail(`${rel} ${item.id}: answer ${item.answer} is not one of the options`);
    }
  }
}

function checkManifest(indexByPath) {
  const file = path.join(PRACTICE, 'manifest.json');
  if (!fs.existsSync(file)) return fail('practice/manifest.json is missing');
  const manifest = readJson(file);
  if (manifest.schema !== 'cosy.practice.manifest/1') fail('practice/manifest.json: wrong schema');
  if (manifest.owner !== 'COSYdictionary') fail('practice/manifest.json: owner must be COSYdictionary');
  for (const facet of manifest.facets || []) {
    for (const [lang, info] of Object.entries(facet.languages || {})) {
      if (!indexByPath.has(info.index)) fail(`practice/manifest.json: ${facet.id}/${lang} points at missing ${info.index}`);
    }
  }
}

function checkOwnedFacets(registry, indexByPath) {
  for (const facet of registry.facets) {
    if (facet.owner !== 'COSYdictionary') continue;
    if (facet.status === 'planned') continue;
    if (!facet.languages.length) fail(`registry ${facet.id}: a live facet must list at least one language`);
    for (const lang of facet.languages) {
      const expected = `practice/items/${lang}/${facet.id.replace(/^word\./, '')}/index.json`;
      if (!indexByPath.has(expected)) fail(`registry ${facet.id}: missing feed index ${expected}`);
    }
  }
}

function report() {
  if (!errors.length) {
    console.log('practice contract is valid');
    return;
  }
  for (const error of errors) console.error(`ERROR ${error}`);
  console.error(`\n${errors.length} practice contract error(s).`);
  process.exit(1);
}

main();
