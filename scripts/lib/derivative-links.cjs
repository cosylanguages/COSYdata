'use strict';

/**
 * Validate every `derivatives[].entry` link against the entry index.
 * Returns { relPath, id, message } objects so callers choose how to print.
 */
function checkDerivativeLinks(vocabEntriesList, vocabIdMap) {
  const errors = [];
  for (const { entry, relPath } of vocabEntriesList) {
    if (!Array.isArray(entry.derivatives)) continue;
    for (const derivative of entry.derivatives) {
      if (!derivative || typeof derivative !== 'object' || derivative.entry === undefined) continue;

      if (derivative.entry === entry.id) {
        errors.push({ relPath, id: entry.id, message: `'${derivative.entry}' links to the headword itself` });
        continue;
      }
      const target = vocabIdMap.get(derivative.entry);
      if (!target) {
        errors.push({ relPath, id: entry.id, message: `referenced entry '${derivative.entry}' does not exist` });
        continue;
      }
      const targetForm = target.entry.form || target.entry.pos;
      if (targetForm !== derivative.form) {
        errors.push({ relPath, id: entry.id, message: `'${derivative.entry}' has form '${targetForm}', expected '${derivative.form}'` });
      }
      if (String(target.entry.word).toLowerCase() !== String(derivative.term).toLowerCase()) {
        errors.push({ relPath, id: entry.id, message: `'${derivative.entry}' is '${target.entry.word}', expected '${derivative.term}'` });
      }
      if (target.entry.language !== entry.language) {
        errors.push({ relPath, id: entry.id, message: `'${derivative.entry}' belongs to language '${target.entry.language}', expected '${entry.language}'` });
      }
    }
  }
  return errors;
}

module.exports = { checkDerivativeLinks };
