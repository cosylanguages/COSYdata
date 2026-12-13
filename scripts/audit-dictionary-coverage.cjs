#!/usr/bin/env node
/**
 * Dictionary coverage audit.
 *
 * Answers three questions per language and CEFR level:
 *   1. How many entries exist, and how far is that from the minimum editorial target?
 *   2. Which core themes are missing at that level?
 *   3. Which entries carry objective data defects (no IPA, foreign script, wrong level folder)?
 *
 * The targets are editorial floors, not official CEFR word counts. They are deliberately
 * conservative: a level below its floor is under-built, not necessarily incomplete.
 *
 *   node scripts/audit-dictionary-coverage.cjs
 *   node scripts/audit-dictionary-coverage.cjs --check   # exit 1 on objective defects
 */
const fs = require('fs');
const path = require('path');

const { canonicalTheme } = require('./lib/metadata-aliases.cjs');
const rootDir = path.join(__dirname, '..');
const vocabDir = path.join(rootDir, 'vocabulary');

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const LANGUAGES = ['ba', 'br', 'cv', 'de', 'el', 'en', 'es', 'fr', 'hy', 'it', 'ka', 'pt', 'ru', 'tt'];

// Editorial floors. A level with fewer entries than its floor is under-built.
// A1 follows the repository's own parity target; A2+ are conservative
// minimums informed by common CEFR vocabulary-size estimates (Milton & Alexiou 2009,
// Nation 2006, English Profile). They are not official counts.
const FLOORS = { A1: 900, A2: 1200, B1: 1500, B2: 1500, C1: 1000, C2: 800 };

// Declared product scope. Levels outside the scope are reported as extra, never as a deficit.
// Ceilings: A2 for ba/br/cv/hy/ka/tt, B2 for de/es/pt, C2 for el/en/fr/it/ru.
const SCOPE = {
  en: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  fr: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  ru: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  it: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  el: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  de: ['A1', 'A2', 'B1', 'B2'],
  es: ['A1', 'A2', 'B1', 'B2'],
  pt: ['A1', 'A2', 'B1', 'B2'],
  ba: ['A1', 'A2'],
  br: ['A1', 'A2'],
  cv: ['A1', 'A2'],
  hy: ['A1', 'A2'],
  ka: ['A1', 'A2'],
  tt: ['A1', 'A2'],
};

const SKIP_FILES = new Set(['index.json', 'flat-index.json', 'search-index.json', 'themes-index.json']);
const LATIN_LANGS = new Set(['en', 'fr', 'it', 'de', 'es', 'pt', 'br']);

function walkJson(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) walkJson(full, out);
    else if (item.name.endsWith('.json')) out.push(full);
  }
  return out;
}

function levelDir(relPath) {
  const parts = relPath.split(path.sep);
  return parts[1] || '';
}

function loadEntries() {
  const entries = [];
  for (const file of walkJson(vocabDir)) {
    const rel = path.relative(vocabDir, file);
    const parts = rel.split(path.sep);
    if (parts[0] === '_canonical') continue;
    if (SKIP_FILES.has(path.basename(file)) || path.basename(file).endsWith('-tracks.json')) continue;
    let data;
    try {
      data = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (error) {
      entries.push({ file, rel, invalidJson: true, error: error.message });
      continue;
    }
    if (!Array.isArray(data)) continue;
    for (const entry of data) {
      if (entry && typeof entry === 'object' && entry.id) {
        entries.push({ file, rel, entry });
      }
    }
  }
  return entries;
}

function expectedScripts(lang) {
  if (LATIN_LANGS.has(lang)) return ['LATIN'];
  if (lang === 'el') return ['GREEK'];
  if (lang === 'hy') return ['ARMENIAN'];
  if (lang === 'ka') return ['GEORGIAN'];
  if (lang === 'cv') return ['CYRILLIC', 'LATIN']; // Chuvash uses ă ĕ ç ų alongside Cyrillic
  return ['CYRILLIC'];
}

function scriptOf(ch) {
  const code = ch.codePointAt(0);
  if ((code >= 0x0041 && code <= 0x024f)) return 'LATIN';
  if ((code >= 0x0370 && code <= 0x03ff) || (code >= 0x1f00 && code <= 0x1fff)) return 'GREEK';
  if (code >= 0x0400 && code <= 0x052f) return 'CYRILLIC';
  if (code >= 0x0530 && code <= 0x058f) return 'ARMENIAN';
  if (code >= 0x10a0 && code <= 0x10ff) return 'GEORGIAN';
  if (code >= 0x0600 && code <= 0x06ff) return 'ARABIC';
  if (code >= 0x0590 && code <= 0x05ff) return 'HEBREW';
  if ((code >= 0x4e00 && code <= 0x9fff) || (code >= 0x3040 && code <= 0x30ff)) return 'CJK';
  return 'OTHER';
}

// Latin runs are legitimate everywhere: English glosses, loanwords, Roman numerals and the
// literal letter i in Russian idioms. Only non-Latin scripts can be objectively foreign.
function foreignScripts(text, lang) {
  if (typeof text !== 'string' || !text) return [];
  const allowed = expectedScripts(lang);
  const found = new Set();
  for (const ch of text) {
    if (!/\p{L}/u.test(ch)) continue;
    const script = scriptOf(ch);
    if (script === 'OTHER' || script === 'LATIN' || allowed.includes(script)) continue;
    found.add(script);
  }
  return [...found];
}

function main() {
  const args = process.argv.slice(2);
  const check = args.includes('--check');

  const items = loadEntries();
  const matrix = {};
  const themes = {};
  const defects = {
    duplicateIds: [],
    duplicateWordFormSense: [],
    missingTranscription: [],
    foreignScript: [],
    levelFolderMismatch: [],
    invalidJson: [],
  };

  for (const lang of LANGUAGES) {
    matrix[lang] = Object.fromEntries(LEVELS.map((l) => [l, 0]));
    themes[lang] = Object.fromEntries(LEVELS.map((l) => [l, new Set()]));
  }

  const idCount = new Map();
  const wordFormSense = new Map();

  for (const item of items) {
    if (item.invalidJson) {
      defects.invalidJson.push(item.rel);
      continue;
    }
    const { entry, rel } = item;
    const lang = entry.language;
    if (!LANGUAGES.includes(lang)) continue;
    const level = String(entry.level || '').toUpperCase();
    if (LEVELS.includes(level)) {
      matrix[lang][level] += 1;
      if (entry.theme) themes[lang][level].add(canonicalTheme(entry.theme, lang));
    }

    idCount.set(entry.id, (idCount.get(entry.id) || 0) + 1);

    const key = [lang, String(entry.word || '').toLowerCase().trim(), entry.form || entry.pos, entry.sense || ''].join('|');
    if (!wordFormSense.has(key)) wordFormSense.set(key, []);
    wordFormSense.get(key).push(entry.id);

    const transcription = String(entry.transcription || '').trim();
    const transliteration = String(entry.transliteration || '').trim();
    const pronunciationOptional = entry.form === 'idiom' || entry.form === 'proverb';
    if (!pronunciationOptional && !transcription && !transliteration) defects.missingTranscription.push(entry.id);

    const checkText = (field, text) => {
      const foreign = foreignScripts(text, lang);
      if (foreign.length) defects.foreignScript.push({ id: entry.id, field, text, scripts: foreign });
    };
    checkText('word', entry.word);
    for (const [viewLevel, view] of Object.entries(entry.cefr_views || {})) {
      for (const field of ['definitions', 'examples']) {
        for (const text of view[field] || []) checkText(`${field}:${viewLevel}`, text);
      }
    }

    const dir = levelDir(rel);
    if (['a1', 'a2', 'b1', 'b2', 'c1', 'c2'].includes(dir) && level && level !== dir.toUpperCase()) {
      defects.levelFolderMismatch.push({ id: entry.id, folder: dir, level, file: rel });
    }
  }

  for (const [id, count] of idCount) if (count > 1) defects.duplicateIds.push({ id, count });
  for (const [key, ids] of wordFormSense) if (ids.length > 1) defects.duplicateWordFormSense.push({ key, ids });

  // English is the theme reference: a theme taught in English at a level is expected elsewhere too.
  const themeReference = {};
  for (const level of LEVELS) themeReference[level] = [...themes.en[level]].sort();

  const languages = LANGUAGES.map((lang) => {
    const counts = matrix[lang];
    const scope = SCOPE[lang];
    const levelRows = LEVELS.map((level) => {
      const inScope = scope.includes(level);
      const count = counts[level];
      const floor = FLOORS[level];
      const deficit = inScope ? Math.max(0, floor - count) : 0;
      const missingThemes = inScope
        ? themeReference[level].filter((theme) => !themes[lang][level].has(theme))
        : [];
      return { level, inScope, count, floor, deficit, missingThemes };
    });
    const required = levelRows.filter((row) => row.inScope);
    return {
      language: lang,
      scope,
      counts,
      total: Object.values(counts).reduce((sum, value) => sum + value, 0),
      totalInScope: required.reduce((sum, row) => sum + row.count, 0),
      totalDeficit: required.reduce((sum, row) => sum + row.deficit, 0),
      missingThemeCount: required.reduce((sum, row) => sum + row.missingThemes.length, 0),
      levels: levelRows,
    };
  });

  const defectSummary = Object.fromEntries(
    Object.entries(defects).map(([key, value]) => [key, Array.isArray(value) ? value.length : 0])
  );

  const report = {
    schema_version: 1,
    source: 'scripts/audit-dictionary-coverage.cjs',
    counting_rule:
      'One entry is one object with an id under vocabulary/<lang>/**/*.json, excluding index.json, flat-index.json, search-index.json, themes-index.json, *-tracks.json and vocabulary/_canonical.',
    methodology: {
      floors: FLOORS,
      scope: SCOPE,
      note:
        'Floors are minimum editorial targets, not official CEFR word counts. Levels outside a language scope are extra and are not counted as deficits.',
    },
    totals: {
      languages: LANGUAGES.length,
      entries: items.filter((item) => !item.invalidJson).length,
      inScopeEntries: languages.reduce((sum, row) => sum + row.totalInScope, 0),
      inScopeDeficit: languages.reduce((sum, row) => sum + row.totalDeficit, 0),
    },
    defects: defectSummary,
    languages,
  };

  fs.mkdirSync(path.join(rootDir, 'reports'), { recursive: true });
  fs.writeFileSync(path.join(rootDir, 'reports', 'dictionary-coverage.json'), `${JSON.stringify(report, null, 2)}\n`);

  const lines = [];
  lines.push('# Dictionary Coverage Audit');
  lines.push('');
  lines.push('This report is generated by `npm run audit:coverage`. It measures how much vocabulary exists in each language at each CEFR level, how far each level is from its minimum editorial target, and which core themes are missing.');
  lines.push('');
  lines.push('The targets are **editorial floors**, not official CEFR word counts. A level below its floor is under-built, not automatically wrong. Levels outside a language\'s declared scope are reported as extra and are not counted as deficits.');
  lines.push('');
  lines.push('## Headline');
  lines.push('');
  lines.push(`- Entries audited: **${report.totals.entries.toLocaleString('en-US')}**`);
  lines.push(`- Entries inside declared scope: **${report.totals.inScopeEntries.toLocaleString('en-US')}**`);
  lines.push(`- Missing against in-scope floors: **${report.totals.inScopeDeficit.toLocaleString('en-US')}** entries`);
  lines.push(`- Missing pronunciation (IPA or transliteration, excluding idioms and proverbs): **${defectSummary.missingTranscription.toLocaleString('en-US')}**`);
  lines.push(`- Foreign-script contamination: **${defectSummary.foreignScript}** field(s)`);
  lines.push(`- Duplicate IDs: **${defectSummary.duplicateIds}**`);
  lines.push(`- Duplicate word+form+sense groups: **${defectSummary.duplicateWordFormSense}**`);
  lines.push(`- Level/folder mismatches: **${defectSummary.levelFolderMismatch}**`);
  lines.push('');
  lines.push('## Coverage matrix');
  lines.push('');
  lines.push('`-` = level outside the declared scope. `!` = in scope and below its floor.');
  lines.push('');
  lines.push('Missing themes are measured against the English theme set at the same level: they show what English covers there and this language does not. They are a warning about breadth, not a rule that every language must teach every theme at every level.');
  lines.push('');
  lines.push(`| Language | ${LEVELS.join(' | ')} | Total | In-scope deficit |`);
  lines.push(`| --- | ${LEVELS.map(() => '---:').join(' | ')} | ---: | ---: |`);
  for (const row of languages) {
    const cells = row.levels.map((level) => {
      if (!level.inScope) return `- (${level.count})`;
      return level.deficit > 0 ? `**${level.count}** !` : String(level.count);
    });
    lines.push(`| \`${row.language}\` | ${cells.join(' | ')} | ${row.total} | ${row.totalDeficit} |`);
  }
  lines.push('');
  lines.push('## Priority ranking');
  lines.push('');
  lines.push('Languages sorted by the number of entries missing inside their declared scope. Start at the top.');
  lines.push('');
  lines.push('| Rank | Language | In-scope entries | Missing | Missing core themes |');
  lines.push('| ---: | --- | ---: | ---: | ---: |');
  const ranked = [...languages].sort((a, b) => b.totalDeficit - a.totalDeficit);
  ranked.forEach((row, index) => {
    lines.push(`| ${index + 1} | \`${row.language}\` | ${row.totalInScope} | ${row.totalDeficit} | ${row.missingThemeCount} |`);
  });
  lines.push('');
  lines.push('## Per-language detail');
  lines.push('');
  for (const row of languages) {
    lines.push(`### \`${row.language}\``);
    lines.push('');
    lines.push(`Declared scope: ${row.scope.join(' → ')}. In-scope entries: ${row.totalInScope}. Missing against floors: **${row.totalDeficit}**. Missing core themes: **${row.missingThemeCount}**.`);
    lines.push('');
    lines.push('| Level | Entries | Floor | Deficit | Missing themes |');
    lines.push('| --- | ---: | ---: | ---: | --- |');
    for (const level of row.levels) {
      if (!level.inScope) continue;
      const missing = level.missingThemes.length ? level.missingThemes.join(', ') : '—';
      lines.push(`| ${level.level} | ${level.count} | ${level.floor} | ${level.deficit} | ${missing} |`);
    }
    lines.push('');
  }
  lines.push('## Objective defects');
  lines.push('');
  lines.push('These are not editorial judgements; each one is checkable against the data.');
  lines.push('');
  lines.push(`### Foreign-script contamination (${defectSummary.foreignScript})`);
  lines.push('');
  if (!defects.foreignScript.length) lines.push('None.');
  for (const item of defects.foreignScript.slice(0, 100)) {
    lines.push(`- \`${item.id}\` (${item.field}, ${item.scripts.join('/')}): ${JSON.stringify(item.text)}`);
  }
  if (defects.foreignScript.length > 100) lines.push(`- …and ${defects.foreignScript.length - 100} more.`);
  lines.push('');
  lines.push(`### Level/folder mismatches (${defectSummary.levelFolderMismatch})`);
  lines.push('');
  if (!defects.levelFolderMismatch.length) lines.push('None.');
  for (const item of defects.levelFolderMismatch.slice(0, 100)) {
    lines.push(`- \`${item.id}\` is in \`${item.folder}/\` but carries level ${item.level} (${item.file}).`);
  }
  if (defects.levelFolderMismatch.length > 100) lines.push(`- …and ${defects.levelFolderMismatch.length - 100} more.`);
  lines.push('');
  lines.push(`### Duplicate word+form+sense groups (${defectSummary.duplicateWordFormSense})`);
  lines.push('');
  if (!defects.duplicateWordFormSense.length) lines.push('None.');
  for (const group of defects.duplicateWordFormSense.slice(0, 100)) {
    lines.push(`- ${group.ids.map((id) => `\`${id}\``).join(', ')}`);
  }
  if (defects.duplicateWordFormSense.length > 100) lines.push(`- …and ${defects.duplicateWordFormSense.length - 100} more.`);
  lines.push('');
  lines.push('## How to use this report');
  lines.push('');
  lines.push('1. Work level by level inside the declared scope. A language at A2 with 17 entries is not an A2 dictionary.');
  lines.push('2. Fill missing themes before adding more words to themes that are already covered.');
  lines.push('3. Treat the floors as a floor, not a finish line. The long-term benchmark is the English dictionary at the same level.');
  lines.push('4. Never invent forms to close a gap. If a native or authoritative source is unavailable, record the item in `reports/needs-review/`.');
  lines.push('');

  fs.writeFileSync(path.join(rootDir, 'reports', 'dictionary-coverage.md'), `${lines.join('\n')}`);

  console.log(`Audited ${report.totals.entries} entries.`);
  console.log(`In-scope deficit: ${report.totals.inScopeDeficit}.`);
  console.log(`Defects: ${JSON.stringify(defectSummary)}`);
  console.log('Wrote reports/dictionary-coverage.json and reports/dictionary-coverage.md');

  if (check) {
    const blocking = defectSummary.duplicateIds + defectSummary.duplicateWordFormSense + defectSummary.levelFolderMismatch + defectSummary.foreignScript;
    if (blocking > 0) {
      console.error(`Coverage check failed: ${blocking} objective defect(s).`);
      process.exit(1);
    }
  }
}

main();
