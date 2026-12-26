#!/usr/bin/env node
/**
 * Builds the practice item feeds COSYdictionary owns.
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
const { viewDefinitions, viewExamples } = require('./lib/cefr-views.cjs');

const ROOT = path.resolve(__dirname, '..');
const PRACTICE = path.join(ROOT, 'practice');
const FACETS = path.join(ROOT, 'taxonomy', 'practice-facets.json');

const DEFINING_ARTICLES = new Set(['le', 'la', 'les', "l'", 'l’']);
const INDEFINITE_ARTICLES = new Set(['un', 'une']);
const VOCAB_LEVELS = new Set(['A1', 'A2']);

function firstDefinition(entry, level) {
  const defs = viewDefinitions(entry, level || entry.level);
  return defs.length ? String(defs[0] || '').trim() : '';
}

function firstExample(entry, level) {
  const exs = viewExamples(entry, level || entry.level);
  return exs.length ? String(exs[0] || '').trim() : '';
}
const NUMBER_LABELS = {
  singular: 'Singular only',
  both: 'Singular and plural',
  plural: 'Plural only',
  invariable: 'Same form in both'
};
const INITIAL_VOWEL_OR_H = /^[aeiouyéèêàâîïôûùœæh]/i;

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

function capitalized(word) {
  return /^\p{Lu}/u.test(word);
}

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

const GENDER_LABELS = {
  masculine: 'Masculine',
  feminine: 'Feminine',
  neuter: 'Neuter',
  common: 'Common'
};

function genderItem(entry, file, genders) {
  const word = String(entry.word || '').trim();
  const gender = String(entry.gender || '').trim();
  if (!word || !GENDER_LABELS[gender] || !genders.includes(gender)) return null;
  if (capitalized(word) && entry.language !== 'de') return null;

  const definition = firstDefinition(entry, entry.level);
  const example = firstExample(entry, entry.level);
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
    owner: 'COSYdictionary',
    lang: entry.language || 'fr',
    level: entry.level,
    facet: 'word.gender',
    format: 'classify',
    prompt: genders.length === 2 ? 'Masculine or feminine?' : 'Choose the gender.',
    stimulus,
    options: genders.map((value) => ({ value, label: GENDER_LABELS[value] })),
    answer: gender,
    explain: `« ${word} » is ${GENDER_LABELS[gender].toLowerCase()}${phrase}.${exampleLine}`.trim(),
    source: { entry: entry.id, repo: 'COSYdictionary', path: relative(file) },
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
  if ((entry.form || entry.pos) !== 'adjective' || !word || !feminine || !masculinePlural || !femininePlural) return [];
  if (/^\p{Lu}/u.test(word) || word === feminine) return [];

  const forms = unique([word, feminine, masculinePlural, femininePlural]);
  if (forms.length < 3) return [];

  const definition = firstDefinition(entry, entry.level);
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
      owner: 'COSYdictionary',
      lang: entry.language || 'fr',
      level: entry.level,
      facet: 'word.agreement',
      format: 'choice',
      prompt: 'Choose the form that agrees.',
      stimulus,
      options,
      answer,
      explain: explanation,
      source: { entry: entry.id, repo: 'COSYdictionary', path: relative(file) },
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
  const definition = firstDefinition(entry, entry.level);
  if (!word || definition.length < 12 || (capitalized(word) && entry.language !== 'de')) return null;

  const lowerWord = word.toLowerCase();
  const synonyms = new Set(
    [
      ...(Array.isArray(entry.synonym_ids) ? entry.synonym_ids : []),
      ...(Array.isArray(entry.unresolved_synonyms) ? entry.unresolved_synonyms : [])
    ].map((value) => String(value).toLowerCase())
  );
  const candidates = pool.filter(function (other) {
    if (other.entry.id === entry.id) return false;
    if (other.definition === definition) return false;
    const otherWord = String(other.entry.word || '').trim().toLowerCase();
    if (otherWord === lowerWord || synonyms.has(otherWord)) return false;
    if (Array.isArray(other.entry.synonym_ids) || Array.isArray(other.entry.unresolved_synonyms)) {
      for (const value of [
        ...(other.entry.synonym_ids || []),
        ...(other.entry.unresolved_synonyms || [])
      ]) {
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

  const picked = [];
  for (const other of shuffle(source, `${entry.id}#vocab:recognize`)) {
    if (picked.some((item) => item.definition === other.definition)) continue;
    picked.push(other);
    if (picked.length === 2) break;
  }
  if (picked.length < 2) return null;
  const options = shuffle(
    [{ value: definition, label: definition }].concat(
      picked.map(function (other) {
        return { value: other.definition, label: other.definition };
      })
    ),
    `${entry.id}#vocab:recognize:options`
  );

  const example = firstExample(entry, entry.level);
  const exampleLine = example ? ` Example: ${example}` : '';
  const stimulus = { text: word };
  if (entry.emoji) stimulus.emoji = entry.emoji;
  if (entry.transcription) stimulus.transcription = entry.transcription;

  return {
    schema: 'cosy.practice.item/1',
    id: `${entry.id}#vocab:recognize`,
    owner: 'COSYdictionary',
    lang: entry.language || 'fr',
    level: entry.level,
    facet: 'word.vocab.recognize',
    format: 'choice',
    prompt: 'What does this mean?',
    stimulus,
    options,
    answer: definition,
    explain: `« ${word} » means: ${definition}${exampleLine}`,
    source: { entry: entry.id, repo: 'COSYdictionary', path: relative(file) },
    links: {
      entry: `vocabulary/${entry.language || 'fr'}/index.html?word=${encodeURIComponent(word)}`
    },
    tags: [entry.theme, entry.sub_theme].filter(Boolean)
  };
}

function nounNumber(entry) {
  const word = String(entry.word || '').trim();
  const countability = String(entry.countability || '').trim();
  const plural = String(entry.plural_form || '').trim();
  if (!word) return '';
  if (countability === 'pluralia_tantum') return 'plural';
  if (countability === 'invariable') return 'invariable';
  if (countability === 'uncountable') return 'singular';
  if (countability === 'countable') {
    if (!plural) return '';
    return plural.toLowerCase() === word.toLowerCase() ? 'invariable' : 'both';
  }
  return '';
}

function numberItem(entry, file) {
  const word = String(entry.word || '').trim();
  const number = nounNumber(entry);
  if (!word || !number || !NUMBER_LABELS[number]) return null;
  if (capitalized(word) && entry.language !== 'de') return null;

  const definition = firstDefinition(entry, entry.level);
  const example = firstExample(entry, entry.level);
  const workaround = String(entry.singular_workaround || '').trim();
  const options = ['singular', 'both', 'plural', 'invariable'].map(function (value) {
    return { value, label: NUMBER_LABELS[value] };
  });

  let explain;
  if (number === 'plural') {
    explain = `« ${word} » is plural only (pluralia tantum).`;
    if (workaround) explain += ` For one item, say « ${workaround} ».`;
  } else if (number === 'singular') {
    explain = `« ${word} » is uncountable, so it is used in the singular only.`;
  } else if (number === 'invariable') {
    explain = `« ${word} » has the same form in the singular and the plural.`;
  } else {
    explain = `« ${word} » has a singular and a plural: « ${entry.plural_form} ».`;
  }
  if (example) explain += ` Example: ${example}`;

  const stimulus = { text: word };
  if (entry.emoji) stimulus.emoji = entry.emoji;
  if (entry.transcription) stimulus.transcription = entry.transcription;
  if (definition) stimulus.definition = definition;

  return {
    schema: 'cosy.practice.item/1',
    id: `${entry.id}#number`,
    owner: 'COSYdictionary',
    lang: entry.language || 'fr',
    level: entry.level,
    facet: 'word.number',
    format: 'choice',
    prompt: 'Which number does this noun have?',
    stimulus,
    options,
    answer: number,
    explain,
    source: { entry: entry.id, repo: 'COSYdictionary', path: relative(file) },
    links: {
      entry: `vocabulary/${entry.language || 'fr'}/index.html?word=${encodeURIComponent(word)}`
    },
    tags: [entry.theme, entry.sub_theme].filter(Boolean)
  };
}

function pluralItem(entry, file, pool) {
  const word = String(entry.word || '').trim();
  const plural = String(entry.plural_form || '').trim();
  if (nounNumber(entry) !== 'both' || !plural) return null;
  if (capitalized(word) && entry.language !== 'de') return null;

  const lowerPlural = plural.toLowerCase();
  const seen = new Set([lowerPlural, word.toLowerCase()]);
  const candidates = pool.filter(function (other) {
    if (other.entry.id === entry.id) return false;
    const value = other.plural.toLowerCase();
    if (seen.has(value)) return false;
    seen.add(value);
    return true;
  });
  if (candidates.length < 3) return null;

  const picked = shuffle(candidates, `${entry.id}#plural`).slice(0, 3);
  const options = shuffle(
    [{ value: plural, label: plural }].concat(
      picked.map(function (other) {
        return { value: other.plural, label: other.plural };
      })
    ),
    `${entry.id}#plural:options`
  );

  const definition = firstDefinition(entry, entry.level);
  const example = firstExample(entry, entry.level);
  const exampleLine = example ? ` Example: ${example}` : '';
  const stimulus = { text: word };
  if (entry.emoji) stimulus.emoji = entry.emoji;
  if (entry.transcription) stimulus.transcription = entry.transcription;
  if (definition) stimulus.definition = definition;

  return {
    schema: 'cosy.practice.item/1',
    id: `${entry.id}#plural`,
    owner: 'COSYdictionary',
    lang: entry.language || 'fr',
    level: entry.level,
    facet: 'word.plural',
    format: 'choice',
    prompt: 'Choose the plural form.',
    stimulus,
    options,
    answer: plural,
    explain: `The plural of « ${word} » is « ${plural} ».${exampleLine}`,
    source: { entry: entry.id, repo: 'COSYdictionary', path: relative(file) },
    links: {
      entry: `vocabulary/${entry.language || 'fr'}/index.html?word=${encodeURIComponent(word)}`
    },
    tags: [entry.theme, entry.sub_theme].filter(Boolean)
  };
}

function articleItem(entry, file, kind) {
  const word = String(entry.word || '').trim();
  const gender = String(entry.gender || '').trim();
  if ((entry.form || entry.pos) !== 'noun' || !word) return null;
  if (gender !== 'masculine' && gender !== 'feminine') return null;
  if (capitalized(word) && entry.language !== 'de') return null;

  const countability = String(entry.countability || '').trim();
  let answer;
  let options;
  let prompt;
  let explain;

  if (kind === 'definite') {
    if (countability === 'pluralia_tantum' || INITIAL_VOWEL_OR_H.test(word)) return null;
    answer = gender === 'masculine' ? 'le' : 'la';
    options = [{ value: 'le', label: 'le' }, { value: 'la', label: 'la' }];
    prompt = 'Choose the definite article.';
    explain = `« ${word} » is ${gender}, so « ${answer} ${word} ».`;
  } else if (kind === 'indefinite') {
    if (countability !== 'countable' && countability !== 'invariable') return null;
    answer = gender === 'masculine' ? 'un' : 'une';
    options = [{ value: 'un', label: 'un' }, { value: 'une', label: 'une' }];
    prompt = 'Choose the indefinite article.';
    explain = `« ${word} » is ${gender}, so « ${answer} ${word} ».`;
  } else if (kind === 'partitive') {
    if (countability === 'pluralia_tantum' || INITIAL_VOWEL_OR_H.test(word)) return null;
    const explicit = String(entry.partitive || '').trim();
    answer = gender === 'masculine' ? 'du' : 'de la';
    if (explicit && explicit !== answer) return null;
    if (countability !== 'uncountable' && explicit !== answer) return null;
    options = [{ value: 'du', label: 'du' }, { value: 'de la', label: 'de la' }];
    prompt = 'Choose the partitive article.';
    explain = `« ${word} » is ${gender} and uncountable, so « ${answer} ${word} ».`;
  } else {
    return null;
  }

  const definition = firstDefinition(entry, entry.level);
  const example = firstExample(entry, entry.level);
  const exampleLine = example ? ` Example: ${example}` : '';
  const stimulus = { text: `___ ${word}` };
  if (entry.emoji) stimulus.emoji = entry.emoji;
  if (entry.transcription) stimulus.transcription = entry.transcription;
  if (definition) stimulus.definition = definition;

  return {
    schema: 'cosy.practice.item/1',
    id: `${entry.id}#article:${kind}`,
    owner: 'COSYdictionary',
    lang: entry.language || 'fr',
    level: entry.level,
    facet: `word.article.${kind}`,
    format: 'choice',
    prompt,
    stimulus,
    options,
    answer,
    explain: `${explain}${exampleLine}`,
    source: { entry: entry.id, repo: 'COSYdictionary', path: relative(file) },
    links: {
      entry: `vocabulary/${entry.language || 'fr'}/index.html?word=${encodeURIComponent(word)}`
    },
    tags: [entry.theme, entry.sub_theme].filter(Boolean)
  };
}

function recallItem(entry, file) {
  const word = String(entry.word || '').trim();
  const definition = firstDefinition(entry, entry.level);
  if (!word || definition.length < 12 || (capitalized(word) && entry.language !== 'de')) return null;

  const example = firstExample(entry, entry.level);
  const exampleLine = example ? ` Example: ${example}` : '';

  return {
    schema: 'cosy.practice.item/1',
    id: `${entry.id}#vocab:recall`,
    owner: 'COSYdictionary',
    lang: entry.language || 'fr',
    level: entry.level,
    facet: 'word.vocab.recall',
    format: 'type',
    prompt: 'Type the word that means this.',
    stimulus: { text: definition },
    answer: word,
    explain: `« ${word} » means: ${definition}${exampleLine}`,
    source: { entry: entry.id, repo: 'COSYdictionary', path: relative(file) },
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
          owner: 'COSYdictionary',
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
  const present = new Set(entries.filter(({ entry }) => (entry.form || entry.pos) === 'noun').map(({ entry }) => entry.gender));
  const genders = ['masculine', 'feminine', 'neuter', 'common'].filter((gender) => present.has(gender));

  for (const { entry, file } of entries) {
    if ((entry.form || entry.pos) !== 'noun') continue;
    const item = genderItem(entry, file, genders);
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
    if ((entry.form || entry.pos) === 'noun') {
      const word = String(entry.word || '').trim();
      if (!word || /^\p{Lu}/u.test(word) || /[\s\-/()]/.test(word)) continue;
      if (/^h/i.test(word)) continue; // mute vs aspirated h is not marked in the entry
      if (entry.gender !== 'masculine' && entry.gender !== 'feminine') continue;
      if (!definiteArticle(entry)) continue;
      if (!nouns.has(entry.level)) nouns.set(entry.level, { masculine: [], feminine: [] });
      nouns.get(entry.level)[entry.gender].push(entry);
    } else if ((entry.form || entry.pos) === 'adjective') {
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
    const definition = firstDefinition(entry, entry.level);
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

function buildRecall(lang) {
  const { entries } = readEntries(path.join(ROOT, 'vocabulary', lang));
  const byLevel = Object.fromEntries(LEVELS.map((level) => [level, []]));

  for (const { entry, file } of entries) {
    if (!VOCAB_LEVELS.has(entry.level)) continue;
    const item = recallItem(entry, file);
    if (!item || !byLevel[item.level]) continue;
    byLevel[item.level].push(item);
  }

  for (const level of LEVELS) byLevel[level].sort((a, b) => a.id.localeCompare(b.id));
  return feedFor(lang, 'word.vocab.recall', byLevel);
}

function buildNumber(lang) {
  const { entries } = readEntries(path.join(ROOT, 'vocabulary', lang));
  const byLevel = Object.fromEntries(LEVELS.map((level) => [level, []]));

  for (const { entry, file } of entries) {
    if ((entry.form || entry.pos) !== 'noun') continue;
    const item = numberItem(entry, file);
    if (!item || !byLevel[item.level]) continue;
    byLevel[item.level].push(item);
  }

  for (const level of LEVELS) byLevel[level].sort((a, b) => a.id.localeCompare(b.id));
  return feedFor(lang, 'word.number', byLevel);
}

function buildPlural(lang) {
  const { entries } = readEntries(path.join(ROOT, 'vocabulary', lang));
  const pools = new Map();

  for (const { entry, file } of entries) {
    if ((entry.form || entry.pos) !== 'noun' || nounNumber(entry) !== 'both') continue;
    const plural = String(entry.plural_form || '').trim();
    if (!plural) continue;
    if (!pools.has(entry.level)) pools.set(entry.level, []);
    pools.get(entry.level).push({ entry, file, plural });
  }
  for (const pool of pools.values()) pool.sort((a, b) => a.entry.id.localeCompare(b.entry.id));

  const byLevel = Object.fromEntries(LEVELS.map((level) => [level, []]));
  for (const { entry, file } of entries) {
    if ((entry.form || entry.pos) !== 'noun') continue;
    const item = pluralItem(entry, file, pools.get(entry.level) || []);
    if (!item || !byLevel[item.level]) continue;
    byLevel[item.level].push(item);
  }

  for (const level of LEVELS) byLevel[level].sort((a, b) => a.id.localeCompare(b.id));
  return feedFor(lang, 'word.plural', byLevel);
}

function buildArticles(lang, kind) {
  const { entries } = readEntries(path.join(ROOT, 'vocabulary', lang));
  const byLevel = Object.fromEntries(LEVELS.map((level) => [level, []]));

  for (const { entry, file } of entries) {
    if ((entry.form || entry.pos) !== 'noun') continue;
    const item = articleItem(entry, file, kind);
    if (!item || !byLevel[item.level]) continue;
    byLevel[item.level].push(item);
  }

  for (const level of LEVELS) byLevel[level].sort((a, b) => a.id.localeCompare(b.id));
  return feedFor(lang, `word.article.${kind}`, byLevel);
}

function buildAll() {
  const registry = readJson(FACETS);
  const builds = [];
  for (const facet of registry.facets) {
    if (facet.status === 'planned') continue;
    for (const lang of facet.languages) {
      if (facet.id === 'word.gender') builds.push(buildGender(lang));
      else if (facet.id === 'word.number') builds.push(buildNumber(lang));
      else if (facet.id === 'word.plural') builds.push(buildPlural(lang));
      else if (facet.id === 'word.agreement') builds.push(buildAgreement(lang));
      else if (facet.id === 'word.article.definite') builds.push(buildArticles(lang, 'definite'));
      else if (facet.id === 'word.article.indefinite') builds.push(buildArticles(lang, 'indefinite'));
      else if (facet.id === 'word.article.partitive') builds.push(buildArticles(lang, 'partitive'));
      else if (facet.id === 'word.vocab.recognize') builds.push(buildVocabulary(lang));
      else if (facet.id === 'word.vocab.recall') builds.push(buildRecall(lang));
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
    owner: 'COSYdictionary',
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
        owner: 'COSYdictionary',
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
