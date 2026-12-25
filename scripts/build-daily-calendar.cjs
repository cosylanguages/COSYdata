#!/usr/bin/env node
/**
 * Builds the dictionary-backed daily calendars for the COSY daily strip.
 *
 *   daily/<lang>/calendar/<slot>/YYYY-MM.json      slots: see scripts/lib/daily-calendar.cjs
 *
 * One entry per CEFR level per day. Each day carries a small card payload (word, definition, example, ...)
 * so clients make one tiny request instead of loading a vocabulary file.
 *
 * Rules
 *  - Deterministic: the pick depends only on slot, lang, level, date and what was already used.
 *  - No repeats within min(90, pool/2) days at the same level.
 *  - Existing month files are not re-picked (published days stay stable). Their cards are refreshed from the
 *    dictionary on every run; a retired ID is re-pointed via shared/id-aliases.json. A pick that is no longer
 *    eligible (entry removed, newly excluded, failing the quality rules) is replaced.
 *  - Hand edits:       daily/<lang>/calendar/overrides.json  {"<slot>": {"2026-12-25": {"B1": "<entry id>"}}}
 *  - Editorial filter: daily/<lang>/calendar/exclude.json    {"<slot>": {"<entry id>": "<word>"}}
 *  - Only slots/languages listed in daily/calendar-config.json are built:
 *      {"word": {"languages": ["en"], "minPool": 90}}
 *    A level whose eligible pool is smaller than minPool is skipped (it would repeat too often); clients fall
 *    back to the nearest published level. Add a language after reviewing its pools.
 *
 * Usage: node scripts/build-daily-calendar.cjs [--from YYYY-MM-DD] [--months N] [--lang xx] [--slot <name>]
 *        Defaults: first day of the current month, 14 months, every configured slot and language.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { root, SLOTS, readJson, buildPools, cardFor, buildManifest } = require('./lib/daily-calendar.cjs');

function arg(name, dflt) {
  const i = process.argv.indexOf('--' + name);
  return i > -1 ? process.argv[i + 1] : dflt;
}
function pad(n) { return String(n).padStart(2, '0'); }
function fnv1a(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h >>> 0;
}
function writeJson(p, data) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n');
}
function monthsFrom(startStr, n) {
  const [y, m] = startStr.split('-').map(Number);
  return Array.from({ length: n }, (_, i) => `${y + Math.floor((m - 1 + i) / 12)}-${pad(((m - 1 + i) % 12) + 1)}`);
}
function daysOf(month) {
  const [y, m] = month.split('-').map(Number);
  const n = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return Array.from({ length: n }, (_, i) => `${month}-${pad(i + 1)}`);
}

const aliases = readJson(path.join(root, 'shared', 'id-aliases.json'), {});
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function addDays(dateStr, days) {
  const d = new Date(dateStr + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function buildLang(slotName, lang, months, minPool, repairFrom) {
  const spec = SLOTS[slotName];
  const { pools, byId, levels, skipped } = buildPools(slotName, lang, minPool);
  if (!levels.length) return { lang, skipped, none: true };
  const inPool = {};
  levels.forEach((l) => (inPool[l] = new Set(pools[l].map((e) => e.id))));
  const overrides = (readJson(path.join(root, 'daily', lang, 'calendar', 'overrides.json'), {})[slotName]) || {};
  // Refresh every month that already exists, not only the generated horizon. A vocabulary change must
  // reach the older files too, otherwise validation fails on stale cards.
  const dir = path.join(root, 'daily', lang, 'calendar', slotName);
  const existingMonths = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => /^\d{4}-\d{2}\.json$/.test(f)).map((f) => f.slice(0, 7))
    : [];
  const allMonths = Array.from(new Set([...existingMonths, ...months])).sort();
  const lastUsed = {}; // level -> entry id -> most recent date it was shown at that level
  levels.forEach((l) => (lastUsed[l] = {}));
  const stats = { created: 0, repointed: 0, repicked: 0, rewritten: 0, dupRepairs: 0 };

  const windowDays = (level) => Math.min(90, Math.floor((pools[level] || []).length / 2));
  // Spacing is per level (a cumulative verb pool cannot give six levels a shared cooldown), while
  // usedToday keeps one day from showing the same card at two levels.
  function recentIds(level, date) {
    const cutoff = addDays(date, -windowDays(level));
    const ids = new Set();
    for (const [id, d] of Object.entries(lastUsed[level])) if (d > cutoff) ids.add(id);
    return ids;
  }
  function pick(level, date, usedToday, recent) {
    const pool = pools[level];
    let cands = pool.filter((e) => !recent.has(e.id) && !usedToday.has(e.id));
    if (!cands.length) cands = pool.filter((e) => !usedToday.has(e.id));
    if (!cands.length) cands = pool;
    if (spec.reviewable) {
      // Prefer a verb at the slot's own level, but never restrict the pool to it: a handful of C1
      // verbs would otherwise repeat every few days.
      const own = cands.filter((e) => String(e.level || '').toUpperCase() === level);
      if (own.length) cands = own;
    }
    const stamp = `${lang}|${slotName}|${level}|${date}`;
    // Least recently used first; the hash only breaks ties, so spacing stays even.
    return cands.slice().sort((a, b) => {
      const la = lastUsed[level][a.id] || '';
      const lb = lastUsed[level][b.id] || '';
      if (la !== lb) return la < lb ? -1 : 1;
      return fnv1a(stamp + '|' + a.id) < fnv1a(stamp + '|' + b.id) ? -1 : 1;
    })[0];
  }

  for (const month of allMonths) {
    const file = path.join(root, 'daily', lang, 'calendar', slotName, `${month}.json`);
    const existing = readJson(file, null);
    const days = {};
    for (const date of daysOf(month)) {
      const day = {};
      const usedToday = new Set();
      const isPublished = date < repairFrom;
      for (const level of levels) {
        let entry = null;
        const old = existing && existing.days && existing.days[date] && existing.days[date][level];
        // Published days keep their pick. Future days are recomputed every run: keeping a valid pick
        // would starve entries that the old schedule never reached, and the LRU state makes the
        // recomputed sequence stable from one day to the next.
        if (old && isPublished) {
          const id = !byId[old.id] && aliases[old.id] ? aliases[old.id] : old.id;
          if (inPool[level].has(id)) { entry = byId[id]; if (id !== old.id) stats.repointed++; }
          else stats.repicked++;
        }
        if (overrides[date] && overrides[date][level] && byId[overrides[date][level]]) entry = byId[overrides[date][level]];
        const overridden = Boolean(entry && overrides[date] && overrides[date][level] === entry.id);
        // A published day that shows the same card at two levels is always wrong.
        if (entry && !overridden && usedToday.has(entry.id)) { entry = null; stats.dupRepairs++; }
        if (!entry) {
          const picked = pick(level, date, usedToday, recentIds(level, date));
          if (!old) stats.created++;
          else if (old.id !== picked.id) stats.repicked++;
          entry = picked;
        }
        lastUsed[level][entry.id] = date;
        usedToday.add(entry.id);
        day[level] = cardFor(spec, entry, level, lang);
      }
      days[date] = day;
    }
    const next = { lang, slot: slotName, month, days };
    if (!existing || JSON.stringify(existing) !== JSON.stringify(next)) {
      if (existing) stats.rewritten++;
      writeJson(file, next);
    }
  }
  return { lang, levels, skipped, ...stats };
}

function main() {
  const now = new Date();
  const from = arg('from', `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-01`);
  const months = monthsFrom(from.slice(0, 7), parseInt(arg('months', '14'), 10));
  const repairFrom = arg('repair-from', new Date().toISOString().slice(0, 10));
  if (!ISO_DATE.test(repairFrom)) { console.error(`--repair-from must be YYYY-MM-DD, got '${repairFrom}'`); process.exit(1); }
  const onlyLang = arg('lang', null);
  const onlySlot = arg('slot', null);
  const config = readJson(path.join(root, 'daily', 'calendar-config.json'), {});
  for (const slotName of Object.keys(config)) {
    if (!SLOTS[slotName] || (onlySlot && onlySlot !== slotName)) continue;
    const minPool = config[slotName].minPool || 1;
    for (const lang of (config[slotName].languages || []).filter((l) => !onlyLang || l === onlyLang)) {
      const r = buildLang(slotName, lang, months, minPool, repairFrom);
      const skip = r.skipped.length ? `; skipped (pool < ${minPool}): ${r.skipped.join(' ')}` : '';
      if (r.none) { console.log(`daily calendar [${slotName}/${lang}]: no level has a large enough pool${skip}`); continue; }
      console.log(`daily calendar [${slotName}/${lang}] levels ${r.levels.join(',')}: ${r.created} picked, ${r.repointed} re-pointed, ${r.repicked} replaced, ${r.dupRepairs} same-day repair(s), ${r.rewritten} month file(s) rewritten${skip}`);
    }
  }
  // The COSYdictionary fragment of the ecosystem daily registry: owner, URL template, languages and render host
  // for every calendar slot. Generated from the files so a new slot/language is linked automatically.
  const manifestPath = path.join(root, 'daily', 'manifest.json');
  const manifest = buildManifest(config);
  if (!fs.existsSync(manifestPath) || JSON.stringify(readJson(manifestPath, null)) !== JSON.stringify(manifest)) {
    writeJson(manifestPath, manifest);
    console.log(`daily manifest: ${manifest.elements.length} element(s) written`);
  } else {
    console.log(`daily manifest: ${manifest.elements.length} element(s) up to date`);
  }
}

main();
