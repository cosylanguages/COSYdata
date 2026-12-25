'use strict';
/**
 * Shared definition of the daily calendar slots (used by build-daily-calendar.cjs and validate.cjs),
 * so the generator and the validator can never disagree about what a card is or who is eligible.
 */
const fs = require('fs');
const path = require('path');
const { viewDefinitions, viewExamples } = require('./cefr-views.cjs');

const root = path.resolve(__dirname, '..', '..');

function readJson(p, dflt) { return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : dflt; }

const norm = (s) => String(s || '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const first = (arr) => (Array.isArray(arr) && arr.length ? String(arr[0] || '').trim() : '');
const definitionsOf = (entry, level) => viewDefinitions(entry, level || entry.level);
const examplesOf = (entry, level) => viewExamples(entry, level || entry.level);
const firstDefinition = (entry, level) => first(definitionsOf(entry, level));
const firstExample = (entry, level) => first(examplesOf(entry, level));

// An entry whose definition only names an inflected form ("the past tense of drink") is not a headword.
const INFLECTED_FORM = /\b(?:past tense|past participle|present participle|plural of|comparative of|superlative of|third[- ]person singular|gerund of|inflected form)\b/i;
// The headword must appear as a word (a simple inflection is fine) and not inside a compound:
// "bound" must not be satisfied by "northbound".
function usesHeadword(text, word) {
  const w = String(word || '').toLowerCase();
  if (!w) return false;
  const stem = w.length < 4 ? w : w.slice(0, Math.max(4, w.length - 2));
  return new RegExp('(?:^|[^\\p{L}])' + stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'iu').test(String(text || ''));
}
// Proper names (capitalised headwords outside German) are not word-of-the-day material. German
// capitalises every noun, so its country names are listed in daily/de/calendar/exclude.json.
function isProperNoun(entry) {
  const w = String(entry.word || '').trim();
  return Boolean(w) && /^\p{Lu}/u.test(w) && String(entry.language || '').toLowerCase() !== 'de';
}

// City names are not dictionary entries (countries are). Used by the validator to keep them out.
const CITY_WORDS = /(?:capital(?:\s+city)?|city|town|village|municipality|metropolis|metropole|métropole|commune|ville|capitale|città|comune|metropoli|ciudad|capital|cidade|município|metrópole|Hauptstadt|Bundeshauptstadt|Landeshauptstadt|Stadt|Großstadt|Kleinstadt|Metropole|город|столица|мегаполис|πόλη|πρωτεύουσα|δήμος|քաղաք|մայրաքաղաք|ქალაქი|დედაქალაქი|ҡала|баш ҡала|хула|тӗп хули|шәһәр|башкала|kêr|gêr|kêrbenn|gêrbenn|penngêr|benngêr)/i;
const COUNTRY_WORDS = /(?:country|state|nation|sovereign|republic|land|staat|bundesstaat|bundesrepublik|binnenland|landesteil|pays|état|république|paese|stato|nazione|repubblica|país|estado|nación|república|государство|страна|держава|республика|χώρα|κράτος|δημοκρατία|երկիր|պետություն|հանրապետություն|ქვეყანა|სახელმწიფო|რესპუბლიკა|ил|дәүләт|республика|патшалӑх|ҫӗршыв|bro|vro|stad|republik)/i;
const OTHER_PLACE_WORDS = /(?:region|région|regione|región|регион|область|bundesland|province|provincia|província|περιφέρεια|մարզ|მხარე|өлкә|rannvro|river|fleuve|rivière|fiume|río|река|continent|partie du monde|часть света|материк|island|île|isla|isola|insel|νησί|կղզի|კუნძული|утрау|арал|enez)/i;
function firstIndex(rx, text) {
  const m = rx.exec(text);
  return m ? m.index : Infinity;
}
function isCityName(entry) {
  if (!entry || !['noun', 'phrase'].includes(entry.form)) return false;
  const w = String(entry.word || '').trim();
  if (!w) return false;
  const lang = String(entry.language || '').toLowerCase();
  const defs = definitionsOf(entry).join(' ');
  if (lang === 'de') {
    if (CITY_WORDS.test(w)) return false; // the common nouns Stadt, Metropole, Hauptstadt are not names
    const head = String(definitionsOf(entry)[0] || '').trim();
    return /^(?:Die|Der|Das|Ein|Eine)\s+(?:\S+\s+){0,2}(?:Hauptstadt|Bundeshauptstadt|Landeshauptstadt|Stadt|Großstadt|Kleinstadt|Metropole)\b/i.test(head);
  }
  if (lang === 'ka') {
    if (/^(დედაქალაქი|ქალაქი|მეტროპოლია|პორტი|დასახლება)$/u.test(w)) return false;
    const head = String(definitionsOf(entry)[0] || '').split(/[.;,]/)[0];
    if (/(?<![\p{L}])ქვეყანა(?![\p{L}])/u.test(head)) return false; // a country whose definition names its capital
    return /(?<![\p{L}])(?:დედაქალაქი|ქალაქი|მეტროპოლია|პორტი)(?![\p{L}])/u.test(head);
  }
  if (!/^\p{Lu}/u.test(w)) return false;
  const clause = defs.split(/[.;:,]/)[0].trim();
  const tokens = clause.split(/\s+/).filter(Boolean);
  if (!tokens.length) return false;
  // English phrases are capitalised too ("I live in"), so only a definition that opens like a place
  // description counts; a gerund fragment ("stating the city ...") does not.
  if (lang === 'en' && !/^(?:a|an|the)$/i.test(tokens[0]) && !CITY_WORDS.test(tokens[0])) return false;
  const city = firstIndex(CITY_WORDS, clause);
  if (city === Infinity) return false;
  return city < firstIndex(COUNTRY_WORDS, clause) && city < firstIndex(OTHER_PLACE_WORDS, clause);
}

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

function cleanPronunciation(e) {
  const ipa = cleanTranscription(e);
  if (ipa) return ipa;
  if (e.language === 'el') {
    const tl = String(e.transliteration || '').trim();
    if (tl && !/[\u0370-\u03FF\u1F00-\u1FFF]/.test(tl)) return tl;
  }
  return null;
}

const WORD_POS = ['noun', 'adjective', 'adverb'];

// Template stubs ("Terme désignant X." / "Nous utilisons X tous les jours.") are identical across many words once
// the headword is masked. Flags (meta.template) any definition or example shared by 3+ headwords.
function markTemplates(items) {
  const mask = (text, w) => String(text || '').toLowerCase().split(String(w || '').toLowerCase()).join('\u00a7');
  const count = {};
  const keys = items.map(({ entry: e, level }) => [mask(firstDefinition(e, level), e.word), mask(firstExample(e, level), e.word)]);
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
function wordDefinition(e, level) {
  const raw = firstDefinition(e, level);
  const d = raw.replace(LABEL, '');
  return d === raw ? raw : d.charAt(0).toUpperCase() + d.slice(1);
}
const LEVELS_ALL = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const RELATED_LEVELS = new Set(['B1', 'B2', 'C1', 'C2']);
const RELATION_PLACEHOLDERS = new Set(['no_antonym', 'no_synonym', 'no_antonyms', 'no_synonyms']);

let relationWords = null;
function relationWord(id) {
  if (!relationWords) {
    relationWords = new Map();
    const base = path.join(root, 'vocabulary');
    for (const lang of fs.readdirSync(base)) {
      const dir = path.join(base, lang);
      if (!fs.statSync(dir).isDirectory() || lang.startsWith('_')) continue;
      for (const file of vocabFiles(lang)) {
        for (const entry of entriesOf(file.file)) relationWords.set(entry.id, entry.word);
      }
    }
  }
  return relationWords.get(id) || '';
}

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
  const relationValues = (ids, unresolved) => [
    ...(Array.isArray(ids) ? ids.map(relationWord).filter(Boolean) : []),
    ...(Array.isArray(unresolved) ? unresolved : [])
  ];
  const antonyms = clean(relationValues(e.antonym_ids, e.unresolved_antonyms));
  if (antonyms.length) out.antonyms = antonyms;
  if (RELATED_LEVELS.has(String(level || e.level || '').toUpperCase())) {
    const synonyms = clean(relationValues(e.synonym_ids, e.unresolved_synonyms));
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
// mixed pool; `noun` and `adjective` are the split slots the COSYdictionary homepage mounts.
function collectWordEntries(lang, forms) {
  const out = [];
  for (const f of vocabFiles(lang)) {
    for (const e of entriesOf(f.file)) {
      const level = String(e.level || '').toUpperCase();
      if (forms.includes(e.form || e.pos) && LEVELS_ALL.includes(level)) out.push({ entry: e, level, meta: {} });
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
    eligible(e, level) {
      const w = String(e.word || '').trim().toLowerCase();
      const d = firstDefinition(e, level);
      const x = firstExample(e, level);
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
      const c = { id: e.id, word: e.word, definition: firstDefinition(e, level), example: firstExample(e, level) };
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
      const d = wordDefinition(e, level);
      const x = firstExample(e, level);
      if (!w || /\s/.test(w)) return false;                       // single lexeme only
      if (d.length < 12) return false;                            // empty / one-word definitions
      if (FRAGMENT.test(firstDefinition(e, level))) return false;      // fragment of a longer phrase
      if (/\bas in\b/i.test(d)) return false;                    // fragment of a longer phrase ("as in caveat emptor")
      if (norm(d) === norm(w) || norm(d) === norm(x)) return false; // circular, or the example pasted in
      if (x.length < 15) return false;
      if (INFLECTED_FORM.test(d)) return false;                   // "the past tense of drink" is not a headword
      if (isProperNoun(e)) return false;                          // countries, cities and other names
      if (!usesHeadword(x, w)) return false;                      // example must use the word, not a compound
      if (new RegExp('["«“„]\\s*' + w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(x.toLowerCase())) return false; // meta example
      if (['A1', 'A2'].includes(level) && !e.emoji) return false; // beginners need the visual anchor
      return true;
    },
    card(e, level) {
      const c = { id: e.id, word: e.word, pos: e.form || e.pos, definition: wordDefinition(e, level), example: firstExample(e, level) };
      const pron = cleanPronunciation(e);
      if (pron) c.transcription = pron;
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
    const d = firstDefinition(e, level);
    const x = firstExample(e, level);
    if (d.length < 12 || norm(d) === norm(e.word) || norm(d) === norm(x)) return false;
    if (x.length < 15) return false;
    if (!new RegExp('\\b' + toks[idx] + '\\b', 'i').test(x)) return false; // the example must use the particle
    if (['A1', 'A2'].includes(level) && !e.emoji) return false;
    return true;
  },
  card(e, level) {
    const word = stripTo(e.word);
    const c = { id: e.id, word, definition: firstDefinition(e, level), example: firstExample(e, level) };
    // "to stand out" has an IPA that may include the infinitive marker; only keep IPA that matches the cleaned headword
    const pron = word === String(e.word).trim() ? cleanPronunciation(e) : null;
    if (pron) c.transcription = pron;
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
// per-level: each band only features verbs introduced at that band, so advanced bands are not filled with beginner
// review cards. A band with fewer than minPool own-level verbs is omitted.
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
    lemmaUnique: true,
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
      const d = firstDefinition(e, level);
      const x = firstExample(e, level);
      if (d.length < 12 || norm(d) === norm(e.word) || norm(d) === norm(x)) return false;
      if (x.length < 15) return false;
      if (['A1', 'A2'].includes(level) && !e.emoji) return false;
      return true;
    },
    card(e, slotLevel, lang) {
      const c = { id: e.id, word: e.word.trim().replace(/^to\s+/i, ''), level: String(e.level).toUpperCase(), definition: firstDefinition(e, slotLevel), example: firstExample(e, slotLevel) };
      const pron = cleanPronunciation(e);
      if (pron) c.transcription = pron;
      if (e.emoji) c.emoji = e.emoji;
      if (kind === 'governance') {
        const g = governanceFor(lang, e.word);
        if (g) {
          c.preposition = g.preposition || 'none';
          if (Array.isArray(g.prepositions) && g.prepositions.length) c.prepositions = g.prepositions;
          if (g.case) c.case = g.case;
          if (g.pattern) c.pattern = g.pattern;
          if (g.common_mistake) c.common_mistake = g.common_mistake;
          const governedExamples = Array.isArray(g.examples)
            ? g.examples.filter((x) => typeof x === 'string' && x.trim())
            : [];
          // Prefer an example that actually shows the governed preposition; the first one often does not.
          const preposition = String(g.preposition || '').trim();
          const showsPreposition = (text) => {
            if (!preposition || preposition === 'none') return true;
            const p = preposition.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            return new RegExp('(?:^|[^\\p{L}])' + p, 'iu').test(text);
          };
          const governedExample = governedExamples.find(showsPreposition) || governedExamples[0] || null;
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
  if (!spec.lemmaUnique) {
    for (const level of Object.keys(pools)) {
      if (pools[level].length < (minPool || 1)) { skipped.push(`${level}(${pools[level].length})`); delete pools[level]; continue; }
      pools[level].sort((a, b) => (a.id < b.id ? -1 : 1));
    }
  }
  if (spec.lemmaUnique) {
    // one verb per lemma (the lowest level wins), and each band publishes only its own entries
    const own = {};
    const taken = new Set();
    for (const level of spec.levels) {
      own[level] = (pools[level] || []).filter((e) => !taken.has(verbLemma(e.word)));
      own[level].forEach((e) => taken.add(verbLemma(e.word)));
    }
    for (const level of Object.keys(pools)) delete pools[level];
    Object.assign(pools, own);
    for (const level of Object.keys(pools)) {
      if (pools[level].length < (minPool || 1)) { skipped.push(`${level}(${pools[level].length})`); delete pools[level]; continue; }
      pools[level].sort((a, b) => (a.id < b.id ? -1 : 1));
    }
  }
  const levels = spec.levels.filter((l) => pools[l]);
  return { pools, byId, levels, skipped };
}

// ---- daily manifest ----------------------------------------------------------------------------------------
// Machine-readable link between each calendar and the repository that owns and renders it. The ecosystem
// registry (COSYtools/shared/js/daily-manifest.json) is hand-maintained; this file is the COSYdictionary fragment
// it should carry, generated from the calendars so the URL, languages and levels can never drift.
const ELEMENT_META = {
  word: { title: 'Word of the Day', icon: '📖', render: { host: 'COSYdictionary', route: '/' }, notes: 'nouns, adjectives, adverbs' },
  noun: { title: 'Noun of the Day', icon: '📖', render: { host: 'COSYdictionary', route: '/' }, notes: 'nouns only; homepage tab' },
  adjective: { title: 'Adjective of the Day', icon: '🎨', render: { host: 'COSYdictionary', route: '/' }, notes: 'adjectives only; homepage tab' },
  verb: { title: 'Verb of the Day', icon: '🔤', render: { host: 'COSYtools', route: '/#daily' }, notes: 'drilled in COSYtools' },
  'verb-prep': { title: 'Verb + Preposition', icon: '🧩', render: { host: 'COSYtools', route: '/#daily' }, notes: 'drilled in COSYtools' },
  'phrasal-verb': { title: 'Phrasal Verb of the Day', icon: '🔗', render: { host: 'COSYtools', route: '/#daily' }, notes: 'English only; drilled in COSYtools' },
  idiom: { title: 'Idiom of the Day', icon: '💬', render: { host: 'COSYdictionary', route: '/' }, notes: 'en, fr, it, ru calendars; legacy lists for the other 10 languages' }
};
const ELEMENT_ORDER = ['word', 'noun', 'adjective', 'verb', 'verb-prep', 'phrasal-verb', 'idiom'];

function buildManifest(config) {
  const elements = [];
  for (const slot of ELEMENT_ORDER) {
    const cfg = config[slot];
    const meta = ELEMENT_META[slot];
    if (!cfg || !meta) continue;
    const languages = [];
    const levels = new Set();
    let from = null;
    let to = null;
    for (const lang of cfg.languages || []) {
      const dir = path.join(root, 'daily', lang, 'calendar', slot);
      const months = fs.existsSync(dir)
        ? fs.readdirSync(dir).filter((f) => /^\d{4}-\d{2}\.json$/.test(f)).map((f) => f.slice(0, 7)).sort()
        : [];
      if (!months.length) continue;
      languages.push(lang);
      if (!from || months[0] < from) from = months[0];
      if (!to || months[months.length - 1] > to) to = months[months.length - 1];
      const latest = readJson(path.join(dir, `${months[months.length - 1]}.json`), null);
      for (const day of Object.values((latest && latest.days) || {})) for (const level of Object.keys(day)) levels.add(level);
    }
    if (!languages.length) continue;
    elements.push({
      id: slot,
      title: meta.title,
      icon: meta.icon,
      owner: 'COSYdictionary',
      mode: 'calendar',
      status: 'live',
      url: `https://cosylanguages.github.io/COSYdictionary/daily/{lang}/calendar/${slot}/{month}.json`,
      languages,
      bands: ['a1', 'a2', 'b1-b2', 'c1-c2'],
      levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].filter((l) => levels.has(l)),
      months: { from, to },
      task: { prep_seconds: 0, work_seconds: 60, output: 'read' },
      rules: { research_allowed: true, ai_allowed: false },
      render: meta.render,
      notes: meta.notes
    });
  }
  return {
    version: 1,
    owner: 'COSYdictionary',
    repository: 'https://github.com/cosylanguages/COSYdictionary',
    site: 'https://cosylanguages.github.io/COSYdictionary/',
    elements
  };
}

module.exports = { root, SLOTS, loadExclude, readJson, buildPools, cardFor, governanceFor, buildManifest, isCityName };
