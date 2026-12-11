'use strict';

const CEFR_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function cefrLevels(entry) {
  if (!entry || !entry.cefr_views || typeof entry.cefr_views !== 'object' || Array.isArray(entry.cefr_views)) return [];
  return Object.keys(entry.cefr_views)
    .filter((level) => CEFR_ORDER.includes(level))
    .sort((a, b) => CEFR_ORDER.indexOf(a) - CEFR_ORDER.indexOf(b));
}

function cefrView(entry, level) {
  if (!entry || !entry.cefr_views || typeof entry.cefr_views !== 'object' || Array.isArray(entry.cefr_views)) return null;
  if (level && entry.cefr_views[level]) return entry.cefr_views[level];
  if (entry.introduced_at && entry.cefr_views[entry.introduced_at]) return entry.cefr_views[entry.introduced_at];
  const levels = cefrLevels(entry);
  return levels.length ? entry.cefr_views[levels[0]] : null;
}

function viewDefinitions(entry, level) {
  const view = cefrView(entry, level);
  return Array.isArray(view && view.definitions) ? view.definitions : [];
}

function viewExamples(entry, level) {
  const view = cefrView(entry, level);
  return Array.isArray(view && view.examples) ? view.examples : [];
}

function viewUsageNote(entry, level) {
  const view = cefrView(entry, level);
  return view && typeof view.usage_note === 'string' ? view.usage_note : '';
}

function eachCefrView(entry, fn) {
  for (const level of cefrLevels(entry)) fn(entry.cefr_views[level], level);
}

module.exports = {
  CEFR_ORDER,
  cefrLevels,
  cefrView,
  viewDefinitions,
  viewExamples,
  viewUsageNote,
  eachCefrView
};
