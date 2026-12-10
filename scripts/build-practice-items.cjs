#!/usr/bin/env node
/**
 * Builds the practice item feeds COSYdata owns.
 *
 *   node scripts/build-practice-items.cjs           # write practice/items/**
 *   node scripts/build-practice-items.cjs --check   # fail when a feed is stale
 *
 * The generator reads the canonical vocabulary entries and writes deterministic
 * shards. It never invents a fact: an entry without a gender produces no gender
 * item. The item id is the entry id plus the facet, so the same word keeps one
 * identity in every practice surface and in the shared progress store.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { readEntries, LEVELS } = require('./lib/vocabulary-scan.cjs');

const ROOT = path.resolve(__dirname, '..');
const PRACTICE = path.join(ROOT, 'practice');
const FACETS = path.join(ROOT, 'taxonomy', 'practice-facets.json');

const DEFINING_ARTICLES = new Set(['le', 'la', 'les', "l'", 'l’']);
const INDEFINITE_ARTICLES = new Set(['un', 'une']);
const VOCAB_LEVELS = new Set(['A1', 'A2']);

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function relative(file) {
  return path.relative(ROOT, file).split(path.sep).join('/');
}

function articleFor(entry) {
  const article = String(entry.article || '').trim();
  if (DEFINING_ARTICLES.has(article) || INDEFINITE_ARTICLES.has(article)) return article;
  return '';
}

const VOWEL = /^[aeiouyéèêàâîïôûùœæ]/i;

function definiteArticle(entry) {
  const article = String(entry.article || '').trim();
  const word = String(entry.word || '').trim();
  if (article === "l'" || article === 'l’') return VOWEL.test(word) ? "l'" : '';
  if (VOWEL.test(word)) return "l'";
  if (article === 'le' || article === 'la') return article;
  return '';
}

function unique(values) {
  const seen = new Set();
  const out = [];
  for (const value of values) {
    const text = String(value || '').trim();
    if (!text) continue;
    const key = text.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(text);
  }
  return out;
}

function hash(value) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick(list, seed) {
  return list[hash(seed) % list.length];
}

function shuffle(list, seed) {
  const out = list.slice();
  let h = hash(seed);
  for (let i = out.length - 1; i > 0; i -= 1) {
    h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
    const j = h % (i + 1);
    const swap = out[i];
    out[i] = out[j];
    out[j] = swap;
  }
  return out;
}

function genderItem(entry, file) {
  const word = String(entry.word || '').trim();
  const gender = String(entry.gender || '').trim();
  if (!word || (gender !== 'masculine' && gender !== 'feminine')) return null;
  if (/^\p{Lu}/u.test(word)) return null;

  const definition = Array.isArray(entry.definitions) ? String(entry.definitions[0] || '').trim() : '';
  const example = Array.isArray(entry.examples) ? String(entry.examples[0] || '').trim() : '';
  const article = articleFor(entry);
  const elision = article.endsWith("'") || article.endsWith('’');
  const phrase = article ? ` (${article}${elision ? '' : ' '}${word})` : '';
  const exampleLine = example ? ` Example: ${example}` : '';

  const stimulus = { text: word };
  if (entry.emoji) stimulus.emoji = entry.emoji;
  if (entry.transcription) stimulus.transcription = entry.transcription;
  if (definition) stimulus.definition = definition;
  if (example) stimulus.example = example;

  return {
    schema: 'cosy.practice.item/1',
    id: `${entry.id}#gender`,
    owner: 'COSYdata',
    lang: entry.language || 'fr',
    level: entry.level,
    facet: 'word.gender',
    format: 'classify',
    prompt: 'Masculine or feminine?',
    stimulus,
    options: [
      { value: 'masculine', label: 'Masculine' },
      { value: 'feminine', label: 'Feminine' }
    ],
    answer: gender,
    explain: `« ${word} » is ${gender}${phrase}.${exampleLine}`.trim(),
    source: { entry: entry.id, repo: 'COSYdata', path: relative(file) },
    links: {
      entry: `vocabulary/${entry.language || 'fr'}/index.html?word=${encodeURIComponent(word)}`,
      tool: `https://cosylanguages.github.io/COSYtools/tools/${entry.language || 'fr'}/genre/`
    },
    tags: [entry.theme, entry.sub_theme].filter(Boolean)
  };
}

function agreementItems(entry, file, nounPools) {
  const word = String(entry.word || '').trim();
  const feminine = String(entry.feminine || '').trim();
  const masculinePlural = String(entry.masculine_plural || '').trim();
  const femininePlural = String(entry.feminine_plural || '').trim();
  if (entry.form !== 'adjective' || !word || !feminine || !masculinePlural || !femininePlural) return [];
  if (/^\p{Lu}/u.test(word) || word === feminine) return [];

  const forms = unique([word, feminine, masculinePlural, femininePlural]);
  if (forms.length < 3) return [];

  const definition = Array.isArray(entry.definitions) ? String(entry.definitions[0] || '').trim() : '';
  const options = forms.map((form) => ({ value: form, label: form }));
  const items = [];

  for (const [gender, suffix] of [['feminine', 'fs'], ['masculine', 'ms']]) {
    const pool = nounPools && nounPools[gender];
    if (!pool || !pool.length) continue;

    const noun = pick(pool, `${entry.id}#agreement:${suffix}`);
    const article = definiteArticle(noun);
    if (!article) continue;

    const nounWord = String(noun.word || '').trim();
    const elision = article === "l'";
    const phrase = `${article}${elision ? '' : ' '}${nounWord}`;
    const answer = gender === 'feminine' ? feminine : word;
    const explanation = gender === 'feminine'
      ? `« ${phrase} » is feminine singular, so « ${word} » becomes « ${feminine} ».`
      : `« ${phrase} » is masculine singular, so « ${word} » stays « ${word} ».`;

    const stimulus = { text: `${phrase} ___` };
    if (entry.emoji) stimulus.emoji = entry.emoji;
    if (entry.transcription) stimulus.transcription = entry.transcription;
    if (definition) stimulus.definition = definition;

    items.push({
      schema: 'cosy.practice.item/1',
      id: `${entry.id}#agreement:${suffix}`,
      owner: 'COSYdata',
      lang: entry.language || 'fr',
      level: entry.level,
      facet: 'word.agreement',
      format: 'choice',
      prompt: 'Choose the form that agrees.',
      stimulus,
      options,
      answer,
      explain: explanation,
      source: { entry: entry.id, repo: 'COSYdata', path: relative(file) },
      links: {
        entry: `vocabulary/${entry.language || 'fr'}/index.html?word=${encodeURIComponent(word)}`
      },
      tags: [entry.theme, entry.sub_theme].filter(Boolean)
    });
  }

  return items;
}

function vocabularyItem(entry, file, pool) {
  const word = String(entry.word || '').trim();
  const definition = Array.isArray(entry.definitions) ? String(entry.definitions[0] || '').trim() : '';
  if (!word || definition.length < 12 || /^\p{Lu}/u.test(word)) return null;

  const lowerWord = word.toLowerCase();
  const synonyms = new Set(
    (Array.isArray(entry.synonyms) ? entry.synonyms : []).map((value) => String(value).toLowerCase())
  );
  const candidates = pool.filter(function (other) {
    if (other.entry.id === entry.id) return false;
    if (other.definition === definition) return false;
    const otherWord = String(other.entry.word || '').trim().toLowerCase();
    if (otherWord === lowerWord || synonyms.has(otherWord)) return false;
    if (Array.isArray(other.entry.synonyms)) {
      for (const value of other.entry.synonyms) {
        if (String(value).toLowerCase() === lowerWord) return false;
      }
    }
    return !other.definition.toLowerCase().includes(lowerWord);
  });
  const similar = candidates.filter(function (other) {
    return other.definition.length >= definition.length * 0.5 && other.definition.length <= definition.length * 2;
  });
  const source = similar.length >= 2 ? similar : candidates;
  if (source.length < 2) return null;

  const picked = shuffle(source, `${entry.id}#vocab:recognize`).slice(0, 2);
  const options = shuffle(
    [{ value: definition, label: definition }].concat(
      picked.map(function (other) {
        return { value: other.definition, label: other.definition };
      })
    ),
    `${entry.id}#vocab:recognize:options`
  );

  const example = Array.isArray(entry.examples) ? String(entry.examples[0] || '').trim() : '';
  const exampleLine = example ? ` Example: ${example}` : '';
  const stimulus = { text: word };
  if (entry.emoji) stimulus.emoji = entry.emoji;
  if (entry.transcription) stimulus.transcription = entry.transcription;

  return {
    schema: 'cosy.practice.item/1',
    id: `${entry.id}#vocab:recognize`,
    owner: 'COSYdata',
    lang: entry.language || 'fr',
    level: entry.level,
    facet: 'word.vocab.recognize',
    format: 'choice',
    prompt: 'What does this mean?',
    stimulus,
    options,
    answer: definition,
    explain: `« ${word} » means: ${definition}${exampleLine}`,
    source: { entry: entry.id, repo: 'COSYdata', path: relative(file) },
    links: {
      entry: `vocabulary/${entry.language || 'fr'}/index.html?word=${encodeURIComponent(word)}`
    },
    tags: [entry.theme, entry.sub_theme].filter(Boolean)
  };
}

function feedFor(lang, facet, byLevel) {
  const levels = {};
  let total = 0;
  for (const level of LEVELS) {
    const items = byLevel[level];
    if (!items.length) continue;
    const file = `${level.toLowerCase()}.json`;
    levels[level] = { file, count: items.length };
    total += items.length;
  }

  return {
    lang,
    facet,
    levels,
    total,
    feeds: Object.fromEntries(
      Object.entries(levels).map(([level, info]) => [
        `${level.toLowerCase()}.json`,
        {
          schema: 'cosy.practice.feed/1',
          owner: 'COSYdata',
          lang,
          facet,
          level,
          count: info.count,
          items: byLevel[level]
        }
      ])
    )
  };
}

function buildGender(lang) {
  const { entries } = readEntries(path.join(ROOT, 'vocabulary', lang));
  const byLevel = Object.fromEntries(LEVELS.map((level) => [level, []]));

  for (const { entry, file } of entries) {
    if (entry.form !== 'noun') continue;
    const item = genderItem(entry, file);
    if (!item || !byLevel[item.level]) continue;
    byLevel[item.level].push(item);
  }

  for (const level of LEVELS) byLevel[level].sort((a, b) => a.id.localeCompare(b.id));
  return feedFor(lang, 'word.gender', byLevel);
}

function buildAgreement(lang) {
  const { entries } = readEntries(path.join(ROOT, 'vocabulary', lang));
  const nouns = new Map();
  const adjectives = [];

  for (const { entry, file } of entries) {
    if (entry.form === 'noun') {
      const word = String(entry.word || '').trim();
      if (!word || /^\p{Lu}/u.test(word) || /[\s\-/()]/.test(word)) continue;
      if (/^h/i.test(word)) continue; // mute vs aspirated h is not marked in the entry
      if (entry.gender !== 'masculine' && entry.gender !== 'feminine') continue;
      if (!definiteArticle(entry)) continue;
      if (!nouns.has(entry.level)) nouns.set(entry.level, { masculine: [], feminine: [] });
      nouns.get(entry.level)[entry.gender].push(entry);
    } else if (entry.form === 'adjective') {
      adjectives.push({ entry, file });
    }
  }

  for (const pools of nouns.values()) {
    pools.masculine.sort((a, b) => a.id.localeCompare(b.id));
    pools.feminine.sort((a, b) => a.id.localeCompare(b.id));
  }

  const byLevel = Object.fromEntries(LEVELS.map((level) => [level, []]));
  for (const { entry, file } of adjectives) {
    for (const item of agreementItems(entry, file, nouns.get(entry.level))) {
      if (item && byLevel[item.level]) byLevel[item.level].push(item);
    }
  }

  for (const level of LEVELS) byLevel[level].sort((a, b) => a.id.localeCompare(b.id));
  return feedFor(lang, 'word.agreement', byLevel);
}

function buildVocabulary(lang) {
  const { entries } = readEntries(path.join(ROOT, 'vocabulary', lang));
  const pools = new Map();

  for (const { entry, file } of entries) {
    if (!VOCAB_LEVELS.has(entry.level)) continue;
    const definition = Array.isArray(entry.definitions) ? String(entry.definitions[0] || '').trim() : '';
    if (definition.length < 12) continue;
    if (!pools.has(entry.level)) pools.set(entry.level, []);
    pools.get(entry.level).push({ entry, file, definition });
  }
  for (const pool of pools.values()) pool.sort((a, b) => a.entry.id.localeCompare(b.entry.id));

  const byLevel = Object.fromEntries(LEVELS.map((level) => [level, []]));
  for (const { entry, file } of entries) {
    if (!VOCAB_LEVELS.has(entry.level)) continue;
    const item = vocabularyItem(entry, file, pools.get(entry.level) || []);
    if (item && byLevel[item.level]) byLevel[item.level].push(item);
  }

  for (const level of LEVELS) byLevel[level].sort((a, b) => a.id.localeCompare(b.id));
  return feedFor(lang, 'word.vocab.recognize', byLevel);
}

function buildAll() {
  const registry = readJson(FACETS);
  const builds = [];
  for (const facet of registry.facets) {
    if (facet.status === 'planned') continue;
    for (const lang of facet.languages) {
      if (facet.id === 'word.gender') builds.push(buildGender(lang));
      else if (facet.id === 'word.agreement') builds.push(buildAgreement(lang));
      else if (facet.id === 'word.vocab.recognize') builds.push(buildVocabulary(lang));
    }
  }
  return builds;
}

function manifestFor(builds) {
  const facets = new Map();
  for (const build of builds) {
    if (!facets.has(build.facet)) facets.set(build.facet, { id: build.facet, languages: {} });
    facets.get(build.facet).languages[build.lang] = {
      index: `practice/items/${build.lang}/${build.facet.replace(/^word\./, '')}/index.json`,
      total: build.total,
      levels: build.levels
    };
  }
  return {
    schema: 'cosy.practice.manifest/1',
    owner: 'COSYdata',
    surface: 'word-lab',
    entry: 'products/word-lab/index.html',
    facets: [...facets.values()]
  };
}

function plannedFiles(builds) {
  const files = new Map();
  for (const build of builds) {
    const base = path.join(PRACTICE, 'items', build.lang, build.facet.replace(/^word\./, ''));
    files.set(
      path.join(base, 'index.json'),
      {
        schema: 'cosy.practice.index/1',
        owner: 'COSYdata',
        lang: build.lang,
        facet: build.facet,
        total: build.total,
        levels: build.levels
      }
    );
    for (const [file, feed] of Object.entries(build.feeds)) files.set(path.join(base, file), feed);
  }
  files.set(path.join(PRACTICE, 'manifest.json'), manifestFor(builds));
  return files;
}

function serialise(value) {
  return JSON.stringify(value, null, 2) + '\n';
}

function main() {
  const check = process.argv.includes('--check');
  const files = plannedFiles(buildAll());
  let stale = 0;

  for (const [file, value] of [...files.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    const body = serialise(value);
    const exists = fs.existsSync(file);
    if (check) {
      if (!exists || fs.readFileSync(file, 'utf8') !== body) {
        console.error(`STALE    ${relative(file)}`);
        stale += 1;
      }
      continue;
    }
    if (!exists || fs.readFileSync(file, 'utf8') !== body) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, body);
      console.log(`wrote    ${relative(file)}`);
    }
  }

  if (check) {
    if (stale) {
      console.error(`\n${stale} practice file(s) are stale. Run npm run build:practice.`);
      process.exit(1);
    }
    console.log(`practice feeds are fresh (${files.size} files)`);
    return;
  }
  console.log(`\nWrote ${files.size} practice files.`);
}

main();
