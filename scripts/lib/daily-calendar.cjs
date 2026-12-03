'use strict';
/**
 * Shared definition of the daily calendar slots (used by build-daily-calendar.cjs and validate.cjs),
 * so the generator and the validator can never disagree about what a card is or who is eligible.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..', '..');

function readJson(p, dflt) { return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : dflt; }

const norm = (s) => String(s || '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const first = (arr) => (Array.isArray(arr) && arr.length ? String(arr[0] || '').trim() : '');

function vocabFiles(lang) {
  const base = path.join(root, 'vocabulary', lang);
  if (!fs.existsSync(base)) return [];
  const out = [];
  for (const dir of fs.readdirSync(base, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    for (const f of fs.readdirSync(path.join(base, dir.name))) {
      if (f.endsWith('.json') && !/index|search/.test(f)) out.push({ dir: dir.name, file: path.join(base, dir.name, f), name: f });
    }
  }
  return out.sort((a, b) => (a.file < b.file ? -1 : 1));
}

function entriesOf(file) {
  try {
    const d = JSON.parse(fs.readFileSync(file, 'utf8'));
    return Array.isArray(d) ? d.filter((e) => e && typeof e === 'object' && e.id) : [];
  } catch (e) { return []; }
}

function cleanTranscription(e) {
  const t = String(e.transcription || '').trim();
  if (!/^\/.+\/$/.test(t) || /^\/\.+\/$/.test(t)) return null;
  if (norm(t) === norm(e.word)) return null; // spelling repeated between slashes, not IPA
  return t;
}

const WORD_POS = ['noun', 'adjective', 'adverb'];

// Template stubs ("Terme désignant X." / "Nous utilisons X tous les jours.") are identical across many words once
// the headword is masked. Flags (meta.template) any definition or example shared by 3+ headwords.
function markTemplates(items) {
  const mask = (text, w) => String(text || '').toLowerCase().split(String(w || '').toLowerCase()).join('\u00a7');
  const count = {};
  const keys = items.map(({ entry: e }) => [mask(first(e.definitions), e.word), mask(first(e.examples), e.word)]);
  keys.forEach(([d, x]) => { count['d' + d] = (count['d' + d] || 0) + 1; count['x' + x] = (count['x' + x] || 0) + 1; });
  items.forEach((item, i) => {
    const [d, x] = keys[i];
    item.meta.template = (d.includes('\u00a7') && count['d' + d] >= 3) || (x.includes('\u00a7') && count['x' + x] >= 3);
  });
}

// Advanced English entries often open with a register/part-of-speech label, e.g. "Formal / Literary noun: <definition>".
// Learners should see the definition itself.
const TAG = '(?:Formal|Informal|Literary|Technical|Academic|Legal|Medical|Slang)';
const LABEL = new RegExp('^' + TAG + '(?:\\s*/\\s*[^:]{2,60})?(?:\\s+(?:noun|verb|adjective|adverb))?\\s*:\\s*', 'i');
// A label that names a phrase or a foreign-language element marks a fragment of a longer expression
// (fait ACCOMPLI, "ad" in ad infinitum), not a word worth featuring.
const FRAGMENT = new RegExp('^' + TAG + '\\s*/\\s*[^:]{0,60}\\b(?:phrase|expression|Latin|French|Italian|German|Greek)\\b[^:]{0,40}:', 'i');
function wordDefinition(e) {
  const raw = first(e.definitions);
  const d = raw.replace(LABEL, '');
  return d === raw ? raw : d.charAt(0).toUpperCase() + d.slice(1);
}
const LEVELS_ALL = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const RELATED_LEVELS = new Set(['B1', 'B2', 'C1', 'C2']);
const RELATION_PLACEHOLDERS = new Set(['no_antonym', 'no_synonym', 'no_antonyms', 'no_synonyms']);

// Dictionary relations shown under the card. Antonyms are useful at every level; derivatives and
// synonyms only once the learner is at B1 or above, where the curriculum starts word families.
function relatedCardFields(e, level, maxRelations = 4) {
  const out = {};
  const label = (x) => {
    if (typeof x === 'string') return x.trim();
    return x && typeof x === 'object' && typeof x.term === 'string' ? x.term.trim() : '';
  };
  const clean = (values) => (Array.isArray(values) ? values : [])
    .map(label)
    .filter((x) => x && !RELATION_PLACEHOLDERS.has(x.toLowerCase()))
    .filter((x, i, all) => all.findIndex((y) => y.toLowerCase() === x.toLowerCase()) === i)
    .slice(0, maxRelations);
  const antonyms = clean(e.antonyms);
  if (antonyms.length) out.antonyms = antonyms;
  if (RELATED_LEVELS.has(String(level || e.level || '').toUpperCase())) {
    const synonyms = clean(e.synonyms);
    if (synonyms.length) out.synonyms = synonyms;
    const derivatives = (Array.isArray(e.derivatives) ? e.derivatives : [])
      .map((d) => {
        if (typeof d === 'string') return d.trim();
        if (!d || typeof d !== 'object' || !d.term) return '';
        const term = String(d.term).trim();
        return d.form ? `${term} (${String(d.form).trim()})` : term;
      })
      .filter(Boolean)
      .slice(0, maxRelations);
    if (derivatives.length) out.derivatives = derivatives;
  }
  return out;
}

// Nouns, adjectives and adverbs share one card shape and one set of quality rules. `word` keeps the
// mixed pool; `noun` and `adjective` are the split slots the COSYdata homepage mounts.
function collectWordEntries(lang, forms) {
  const out = [];
  for (const f of vocabFiles(lang)) {
    for (const e of entriesOf(f.file)) {
      const level = String(e.level || '').toUpperCase();
      if (forms.includes(e.form) && LEVELS_ALL.includes(level)) out.push({ entry: e, level, meta: {} });
    }
  }
  markTemplates(out);
  return out;
}

const SLOTS = {
  idiom: {
    levels: ['A2', 'B1', 'B2', 'C1', 'C2'],
    // idioms live in one file per level; the directory decides the level.
    // The source set is inconsistent: most levels use idioms.json, while the
    // advanced fr/it/ru levels only have idiom.json. Prefer the plural file
    // where it is populated so the existing A2/B1 selections stay stable.
    collect(lang) {
      const out = [];
      for (const f of vocabFiles(lang)) {
        for (const e of entriesOf(f.file)) {
          const level = String(e.level || '').toUpperCase();
          if (e.form === 'idiom' && this.levels.includes(level)) out.push({ entry: e, level, meta: {} });
        }
      }
      return out;
    },
    eligible(e) {
      const w = String(e.word || '').trim().toLowerCase();
      const d = first(e.definitions);
      const x = first(e.examples);
      if (!w || !d || !x) return false;
      if (d.length < 12 || x.length < 15) return false;
      if (norm(d) === norm(w) || norm(d) === norm(x)) return false;
      // Meta examples ("He uses the expression "..." in conversation") teach nothing about usage.
      if (new RegExp('["«“„]\\s*' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(x.toLowerCase())) return false;
      if (/\b(?:uses?|used|using|says?|said)\b[^.!?]{0,30}\b(?:expression|phrase|idiom|word)\b/i.test(x)) return false;
      if (/\b(?:expression|phrase|idiom)\b[^.!?]{0,20}\b(?:means?|is used)\b/i.test(x)) return false;
      return true;
    },
    card(e, level) {
      const c = { id: e.id, word: e.word, definition: first(e.definitions), example: first(e.examples) };
      if (e.literal_meaning) c.literal_meaning = e.literal_meaning;
      if (e.emoji) c.emoji = e.emoji;
      if (e.audio) c.audio = e.audio;
      Object.assign(c, relatedCardFields(e, level));
      return c;
    }
  },

  // Word of the day: one lexeme (noun, adjective or adverb). Verbs are reserved for the verb-of-the-day slot.
  word: {
    levels: LEVELS_ALL,
    collect(lang) {
      return collectWordEntries(lang, WORD_POS);
    },
    // Automatic quality rules; editorial exclusions live in daily/<lang>/calendar/exclude.json
    eligible(e, level, meta) {
      if (meta && meta.template) return false;                    // template-generated stub
      const w = String(e.word || '').trim();
      const d = wordDefinition(e);
      const x = first(e.examples);
      if (!w || /\s/.test(w)) return false;                       // single lexeme only
      if (d.length < 12) return false;                            // empty / one-word definitions
      if (FRAGMENT.test(first(e.definitions))) return false;      // fragment of a longer phrase
      if (/\bas in\b/i.test(d)) return false;                    // fragment of a longer phrase ("as in caveat emptor")
      if (norm(d) === norm(w) || norm(d) === norm(x)) return false; // circular, or the example pasted in
      if (x.length < 15) return false;
      const wl = w.toLowerCase();
      const stem = wl.length < 4 ? wl : wl.slice(0, Math.max(4, wl.length - 2));
      if (!x.toLowerCase().includes(stem)) return false;          // example must actually use the word
      if (new RegExp('["«“„]\\s*' + wl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(x.toLowerCase())) return false; // meta example
      if (['A0', 'A1', 'A2'].includes(level) && !e.emoji) return false; // beginners need the visual anchor
      return true;
    },
    card(e, level) {
      const c = { id: e.id, word: e.word, pos: e.form, definition: wordDefinition(e), example: first(e.examples) };
      const ipa = cleanTranscription(e);
      if (ipa) c.transcription = ipa;
      if (e.article) c.article = e.article;
      if (e.gender) c.gender = e.gender;
      if (e.emoji) c.emoji = e.emoji;
      if (e.audio) c.audio = e.audio;
      Object.assign(c, relatedCardFields(e, level));
      return c;
    }
  }
};

// The homepage's Daily vocabulary shows the four parts separately. They reuse the word card and rules.
SLOTS.noun = {
  levels: LEVELS_ALL,
  collect(lang) { return collectWordEntries(lang, ['noun']); },
  eligible: SLOTS.word.eligible,
  card: SLOTS.word.card
};
SLOTS.adjective = {
  levels: LEVELS_ALL,
  collect(lang) { return collectWordEntries(lang, ['adjective']); },
  eligible: SLOTS.word.eligible,
  card: SLOTS.word.card
};

// ---- phrasal-verb slot -------------------------------------------------------------------------------------
const PARTICLES = new Set(['up', 'down', 'out', 'off', 'on', 'in', 'into', 'over', 'away', 'back', 'through', 'across', 'along',
  'around', 'apart', 'together', 'after', 'by', 'for', 'with', 'from', 'about', 'at', 'to', 'of', 'ahead', 'forward', 'behind',
  'without', 'upon', 'against', 'onto', 'round', 'aside', 'beyond', 'under', 'towards', 'toward', 'past']);
// Phrasal-verb entries also hold modals, polite formulas and bare particles; a leading modal/pronoun/"be" is never a phrasal verb
const NOT_A_VERB_START = new Set(['can', 'could', 'may', 'might', 'must', 'shall', 'should', "shouldn't", "mustn't", "don't", 'would',
  'will', 'i', "i'd", 'you', 'we', 'he', 'she', 'it', "it's", 'be']);
const stripTo = (w) => String(w || '').trim().replace(/^to\s+/i, '');

SLOTS['phrasal-verb'] = {
  levels: LEVELS_ALL,
  collect(lang) {
    const out = [];
    for (const f of vocabFiles(lang)) {
      for (const e of entriesOf(f.file)) {
        const level = String(e.level || '').toUpperCase();
        if (['verb', 'phrasal_verb'].includes(e.form) && LEVELS_ALL.includes(level)) out.push({ entry: e, level, meta: {} });
      }
    }
    markTemplates(out);
    return out;
  },
  eligible(e, level, meta) {
    if (meta && meta.template) return false;
    const toks = stripTo(e.word).toLowerCase().split(/\s+/);
    if (toks.length < 2 || toks.length > 4) return false;           // verb + particle(s), no bare particles
    if (NOT_A_VERB_START.has(toks[0])) return false;
    const idx = toks.findIndex((t, i) => i > 0 && PARTICLES.has(t));
    if (idx < 0 || !PARTICLES.has(toks[toks.length - 1])) return false; // must be verb ... particle
    const d = first(e.definitions);
    const x = first(e.examples);
    if (d.length < 12 || norm(d) === norm(e.word) || norm(d) === norm(x)) return false;
    if (x.length < 15) return false;
    if (!new RegExp('\\b' + toks[idx] + '\\b', 'i').test(x)) return false; // the example must use the particle
    if (['A0', 'A1', 'A2'].includes(level) && !e.emoji) return false;
    return true;
  },
  card(e, level) {
    const word = stripTo(e.word);
    const c = { id: e.id, word, definition: first(e.definitions), example: first(e.examples) };
    // "to stand out" has an IPA that may include the infinitive marker; only keep IPA that matches the cleaned headword
    const ipa = word === String(e.word).trim() ? cleanTranscription(e) : null;
    if (ipa) c.transcription = ipa;
    if (e.emoji) c.emoji = e.emoji;
    Object.assign(c, relatedCardFields(e, level, 2));
    const tool = (Array.isArray(e.related_forms) ? e.related_forms : []).find((r) => typeof r === 'string' && r.startsWith('COSYtools:'));
    if (tool) c.tool = tool.slice('COSYtools:'.length);
    return c;
  }
};

// ---- verb and verb-prep slots ---------------------------------------------------------------------------------
// Verb of the day (to conjugate) and verb + preposition of the day (to guess). Only verbs the COSYtools drills can
// handle are featured, taken from shared/cosytools-verbs.json (see scripts/sync-cosytools-verbs.cjs). Pools are
// cumulative: the B1 pool holds every eligible verb up to B1, because verbs are drilled, not read once.
const verbLemma = (w) => String(w || '').normalize('NFC').toLowerCase().replace(/\u0301/g, '').replace(/^to\s+/, '').trim();
let toolsVerbs = null;
function loadToolsVerbs() {
  if (!toolsVerbs) toolsVerbs = readJson(path.join(root, 'shared', 'cosytools-verbs.json'), { conjugation: {}, governance: {}, governanceData: {} });
  return toolsVerbs;
}
function toolsVerbSet(kind, lang) {
  return new Set((loadToolsVerbs()[kind] && loadToolsVerbs()[kind][lang]) || []);
}
function governanceFor(lang, word) {
  const data = loadToolsVerbs().governanceData && loadToolsVerbs().governanceData[lang];
  return data ? data[verbLemma(word)] || null : null;
}

function verbSlot(kind) {
  return {
    levels: LEVELS_ALL,
    cumulative: true,
    reviewable: true,
    collect(lang) {
      const out = [];
      for (const f of vocabFiles(lang)) {
        for (const e of entriesOf(f.file)) {
          const level = String(e.level || '').toUpperCase();
          if (e.form === 'verb' && LEVELS_ALL.includes(level)) out.push({ entry: e, level, meta: { lang } });
        }
      }
      markTemplates(out);
      return out;
    },
    eligible(e, level, meta) {
      if (meta && meta.template) return false;
      const lang = (meta && meta.lang) || String(e.language || '');
      if (!toolsVerbSet(kind, lang).has(verbLemma(e.word))) return false;   // the tool must be able to drill it
      if (kind === 'governance') {
        const g = governanceFor(lang, e.word);
        if (!g || !g.pattern) return false;                                  // the card must carry a real pattern
        // Skip entries whose own pattern does not demonstrate the preposition (e.g. an instrumental "con").
        if (g.preposition && g.preposition !== 'none' && !String(g.pattern).toLowerCase().includes(String(g.preposition).toLowerCase())) return false;
      }
      const d = first(e.definitions);
      const x = first(e.examples);
      if (d.length < 12 || norm(d) === norm(e.word) || norm(d) === norm(x)) return false;
      if (x.length < 15) return false;
      if (['A0', 'A1', 'A2'].includes(level) && !e.emoji) return false;
      return true;
    },
    card(e, slotLevel, lang) {
      const c = { id: e.id, word: e.word.trim().replace(/^to\s+/i, ''), level: String(e.level).toUpperCase(), definition: first(e.definitions), example: first(e.examples) };
      const ipa = cleanTranscription(e);
      if (ipa) c.transcription = ipa;
      if (e.emoji) c.emoji = e.emoji;
      if (kind === 'governance') {
        const g = governanceFor(lang, e.word);
        if (g) {
          c.preposition = g.preposition || 'none';
          if (Array.isArray(g.prepositions) && g.prepositions.length) c.prepositions = g.prepositions;
          if (g.case) c.case = g.case;
          if (g.pattern) c.pattern = g.pattern;
          if (g.common_mistake) c.common_mistake = g.common_mistake;
          const governedExample = Array.isArray(g.examples)
            ? g.examples.find((e) => typeof e === 'string' && e.trim())
            : null;
          if (governedExample) c.example = governedExample;
        }
      }
      Object.assign(c, relatedCardFields(e, slotLevel));
      return c;
    }
  };
}
SLOTS.verb = verbSlot('conjugation');
SLOTS['verb-prep'] = verbSlot('governance');

// Build the published card and record whether it is at the slot's level or a review card drawn from a lower level.
// Clients use `review` to say so instead of silently presenting an A1 verb as C1 material.
function cardFor(spec, entry, level, lang) {
  const card = spec.card(entry, level, lang);
  if (spec.reviewable && entry && entry.level) {
    card.slot_level = level;
    card.review = String(entry.level).toUpperCase() !== level;
  }
  return card;
}

function loadExclude(lang, slot) {
  return (readJson(path.join(root, 'daily', lang, 'calendar', 'exclude.json'), {})[slot]) || {};
}

/** Eligible entries per level for a slot/language, plus every entry by id. Pools smaller than minPool are dropped. */
function buildPools(slotName, lang, minPool) {
  const spec = SLOTS[slotName];
  const excluded = loadExclude(lang, slotName);
  const byId = {};
  const pools = {};
  const seen = {};
  for (const { entry, level, meta } of spec.collect(lang)) {
    byId[entry.id] = entry;
    if (excluded[entry.id] || !spec.eligible(entry, level, meta)) continue;
    const key = String(entry.word).toLowerCase();
    seen[level] = seen[level] || new Set();
    if (seen[level].has(key)) continue;
    seen[level].add(key);
    (pools[level] = pools[level] || []).push(entry);
  }
  const skipped = [];
  if (!spec.cumulative) {
    for (const level of Object.keys(pools)) {
      if (pools[level].length < (minPool || 1)) { skipped.push(`${level}(${pools[level].length})`); delete pools[level]; continue; }
      pools[level].sort((a, b) => (a.id < b.id ? -1 : 1));
    }
  }
  if (spec.cumulative) {
    // one verb per lemma (the lowest level wins), and each level's pool is every verb up to that level
    const own = {};
    const taken = new Set();
    for (const level of spec.levels) {
      own[level] = (pools[level] || []).filter((e) => !taken.has(verbLemma(e.word)));
      own[level].forEach((e) => taken.add(verbLemma(e.word)));
    }
    const merged = {};
    let running = [];
    for (const level of spec.levels) {
      running = running.concat(own[level]);
      if (running.length) merged[level] = running.slice();
    }
    for (const level of Object.keys(pools)) delete pools[level];
    Object.assign(pools, merged);
    for (const level of Object.keys(pools)) {
      if (pools[level].length < (minPool || 1)) { skipped.push(`${level}(${pools[level].length})`); delete pools[level]; continue; }
      pools[level].sort((a, b) => (a.id < b.id ? -1 : 1));
    }
  }
  const levels = spec.levels.filter((l) => pools[l]);
  return { pools, byId, levels, skipped };
}

module.exports = { root, SLOTS, loadExclude, readJson, buildPools, cardFor, governanceFor };
