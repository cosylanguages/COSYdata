import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.join(__dirname, '..');
const VOCAB_DIR = path.join(ROOT, 'vocabulary');
const OUT_DIR = path.join(ROOT, 'shared', 'data', 'definition-index');
const SKIP_FILES = new Set(['index.json', 'flat-index.json', 'search-index.json', 'themes-index.json', 'definition-index.json']);
const RELATION_PLACEHOLDERS = new Set(['no_antonym', 'no_synonym', 'no_antonyms', 'no_synonyms']);

function getJsonFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const item of fs.readdirSync(dir)) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      results.push(...getJsonFiles(fullPath));
    } else if (item.endsWith('.json') && !item.endsWith('-tracks.json') && !SKIP_FILES.has(item)) {
      results.push(fullPath);
    }
  }
  return results;
}

function readEntries(langDir) {
  const entries = [];
  const seen = new Set();
  for (const filePath of getJsonFiles(langDir)) {
    let content;
    try {
      content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (err) {
      console.error(`Error reading ${filePath}: ${err.message}`);
      process.exit(1);
    }
    const list = Array.isArray(content)
      ? content
      : content && typeof content === 'object' && content.id
      ? [content]
      : content && typeof content === 'object'
      ? Object.values(content)
      : [];
    for (const entry of list) {
      if (!entry || !entry.id || seen.has(entry.id)) continue;
      seen.add(entry.id);
      entries.push(entry);
    }
  }
  return entries;
}

function relationValues(list, byId) {
  if (!Array.isArray(list)) return [];
  const values = [];
  for (const item of list) {
    if (typeof item !== 'string') continue;
    const value = item.trim();
    if (!value || RELATION_PLACEHOLDERS.has(value.toLowerCase())) continue;
    const resolved = byId.get(value);
    values.push(resolved && resolved.word ? resolved.word : value);
  }
  return Array.from(new Set(values));
}

function entriesForLanguage(langDir) {
  const source = readEntries(langDir);
  const byId = new Map(source.map((entry) => [entry.id, entry]));
  const entries = [];
  for (const entry of source) {
    const definitions = [];
    for (const view of Object.values(entry.cefr_views || {})) {
      for (const value of Array.isArray(view.definitions) ? view.definitions : []) {
        if (typeof value !== 'string') continue;
        const text = value.trim();
        if (text && !definitions.includes(text)) definitions.push(text);
      }
    }
    const synonyms = relationValues([...(entry.synonym_ids || []), ...(entry.unresolved_synonyms || [])], byId);
    const antonyms = relationValues([...(entry.antonym_ids || []), ...(entry.unresolved_antonyms || [])], byId);
    if (definitions.length || synonyms.length || antonyms.length) {
      entries.push({ id: entry.id, word: entry.word, definitions, synonyms, antonyms });
    }
  }
  return entries.sort((a, b) => a.id.localeCompare(b.id));
}

function main() {
  const check = process.argv.includes('--check');
  if (!fs.existsSync(VOCAB_DIR)) return;
  fs.mkdirSync(OUT_DIR, { recursive: true });
  let stale = 0;
  for (const lang of fs.readdirSync(VOCAB_DIR).sort()) {
    const langDir = path.join(VOCAB_DIR, lang);
    if (!fs.statSync(langDir).isDirectory() || lang.startsWith('_')) continue;
    const output = `${JSON.stringify(entriesForLanguage(langDir))}\n`;
    const outputPath = path.join(OUT_DIR, `${lang}.json`);
    if (check) {
      const current = fs.existsSync(outputPath) ? fs.readFileSync(outputPath, 'utf8') : '';
      if (current !== output) {
        console.error(`shared/data/definition-index/${lang}.json is out of date. Run npm run build:definition-index.`);
        stale += 1;
      }
    } else {
      fs.writeFileSync(outputPath, output, 'utf8');
      console.log(`Updated shared/data/definition-index/${lang}.json with ${JSON.parse(output).length} definition record(s).`);
    }
  }
  if (stale) process.exit(1);
}

main();
