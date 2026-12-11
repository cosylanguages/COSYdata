#!/usr/bin/env node
/**
 * Move dictionary entries between CEFR levels.
 *
 * The level of an entry is a fact about the file it lives in as much as about the field it carries:
 * `vocabulary/<lang>/<level>/<theme>.json`. Moving one means editing both, and the two can drift if either is done by
 * hand. This script applies a reviewed plan (`scripts/data/relevel-plan.json`) to both, and `--check` reports drift
 * without touching anything.
 *
 * A plan row is `{ "id", "to", "reason" }`, optionally with `"newId"` and `"patch"` for the rows where the move comes
 * with a correction (a verb filed as an adjective, say). The row is applied only if the entry is not already at `to`,
 * so the plan is idempotent.
 *
 *   node scripts/relevel-entries.cjs --check
 *   node scripts/relevel-entries.cjs --apply
 */
const fs = require('fs');
const path = require('path');
const { CEFR_ORDER } = require('./lib/cefr-views.cjs');

const rootDir = path.join(__dirname, '..');
const vocabDir = path.join(rootDir, 'vocabulary');
const planPath = path.join(rootDir, 'scripts', 'data', 'relevel-plan.json');
const LEVELS = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'];

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    return fallback;
  }
}

function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function vocabularyFiles() {
  const out = [];
  const walk = (dir) => {
    for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, item.name);
      if (item.isDirectory()) walk(full);
      else if (item.name.endsWith('.json') && !item.name.endsWith('index.json')) out.push(full);
    }
  };
  walk(vocabDir);
  return out.sort();
}

function indexEntries() {
  const index = new Map();
  for (const file of vocabularyFiles()) {
    const data = readJson(file, null);
    if (!Array.isArray(data)) continue;
    data.forEach((entry, position) => {
      if (entry && entry.id) index.set(entry.id, { file, position, entry });
    });
  }
  return index;
}

function levelOf(entry, file) {
  const relative = path.relative(vocabDir, file).split(path.sep);
  return String(relative[1] || entry.level || '').toLowerCase();
}

function targetFile(sourceFile, to) {
  const relative = path.relative(vocabDir, sourceFile).split(path.sep);
  relative[1] = to.toLowerCase();
  return path.join(vocabDir, ...relative);
}

function withLevel(entry, to) {
  const level = to.toUpperCase();
  const previous = String(entry.level || '').toUpperCase();
  const views = { ...(entry.cefr_views || {}) };
  const view = views[previous] || views[entry.introduced_at] || Object.values(views)[0];
  if (!view) throw new Error(`Entry ${entry.id} has no cefr_views to move`);
  delete views[previous];
  views[level] = view;
  const ordered = {};
  for (const candidate of CEFR_ORDER) if (views[candidate]) ordered[candidate] = views[candidate];
  return {
    ...entry,
    level,
    cefr_views: ordered,
    introduced_at: Object.keys(ordered)[0] || level
  };
}

function main() {
  const apply = process.argv.includes('--apply');
  const plan = readJson(planPath, null);
  if (!plan || !Array.isArray(plan.moves)) {
    console.error(`No plan at ${planPath}`);
    return 2;
  }

  const index = indexEntries();
  // a row may carry `newId`: the move came with a rename, so the old id no longer resolves
  const locate = (move) => index.get(move.id) || (move.newId ? index.get(move.newId) : undefined);
  const missing = plan.moves.filter((move) => !locate(move));
  const stale = plan.moves.filter((move) => {
    const found = locate(move);
    return found && levelOf(found.entry, found.file) !== move.to.toLowerCase();
  });

  if (!apply) {
    console.log(`${plan.moves.length} moves in the plan; ${plan.moves.length - stale.length} already applied, ` +
      `${stale.length} pending, ${missing.length} entries not found`);
    for (const move of stale) {
      const found = locate(move);
      console.log(`  ${move.id}: ${levelOf(found.entry, found.file).toUpperCase()} -> ${move.to.toUpperCase()}`);
    }
    return stale.length ? 1 : 0;
  }

  if (missing.length) {
    console.error(`Entries not found: ${missing.map((move) => move.id).join(', ')}`);
    return 2;
  }

  let moved = 0;
  const touched = new Set();
  for (const move of plan.moves) {
    const found = locate(move);
    if (!found) continue;
    if (levelOf(found.entry, found.file) === move.to.toLowerCase()) continue;

    const source = readJson(found.file, []);
    const position = source.findIndex((entry) => entry && entry.id === move.id);
    if (position < 0) continue;
    const [removed] = source.splice(position, 1);

    let entry = withLevel({ ...removed, ...(move.patch || {}) }, move.to);
    if (move.newId) entry = { ...entry, id: move.newId };

    const destination = targetFile(found.file, move.to);
    const target = readJson(destination, []);
    if (!Array.isArray(target)) {
      console.error(`${destination} is not an array of entries`);
      return 2;
    }
    if (target.some((other) => other && other.id === entry.id)) {
      console.error(`${entry.id} already exists in ${path.relative(rootDir, destination)}`);
      return 2;
    }
    target.push(entry);

    writeJson(found.file, source);
    writeJson(destination, target);
    touched.add(path.relative(rootDir, found.file));
    touched.add(path.relative(rootDir, destination));
    moved += 1;
    console.log(`  ${removed.id} -> ${entry.id}: ${path.relative(rootDir, found.file)} => ` +
      `${path.relative(rootDir, destination)}`);
  }

  console.log(`moved ${moved} entries across ${touched.size} files`);
  return 0;
}

process.exitCode = main();
