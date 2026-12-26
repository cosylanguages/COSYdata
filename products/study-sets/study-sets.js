/*
 * Study Sets
 * ----------
 * A study set is a list of dictionary entry ids. The catalogue filters help a
 * reader reach the words; the set itself is the list they ticked or pasted, so
 * it survives dictionary edits and travels in a link.
 *
 * Everything is read from vocabulary/<lang>/search-index.json, the same file the
 * dictionary page searches. Flashcard grades go to COSYpractice's study store
 * under <entry id>#vocab:recognize; produced forms use #vocab:recall.
 */
(function () {
  'use strict';

  var LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var SETS_KEY = 'cosy_sets_v1';
  var MATCH_PAIRS = 6;
  var RECOGNIZE = '#vocab:recognize';
  var RECALL = '#vocab:recall';
  var SESSION_LIMIT = 20;
  var SESSION_NEW = 5;
  var LISTEN_ICON = '<svg class="ss-listen-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var LIST_LIMIT = 300;
  var SHARE_LIMIT = 60;
  var LANG_NAMES = {
    ba: 'Bashkir', br: 'Breton', cv: 'Chuvash', de: 'German', el: 'Greek', en: 'English',
    es: 'Spanish', fr: 'French', hy: 'Armenian', it: 'Italian', ka: 'Georgian', pt: 'Portuguese',
    ru: 'Russian', tt: 'Tatar'
  };

  var state = {
    lang: '',
    languages: [],
    entries: [],
    filtered: [],
    levels: new Set(),
    theme: '',
    sub: '',
    pos: '',
    query: '',
    chosen: [],
    statusIds: [],
    sets: [],
    loadedSet: null,
    store: null,
    flash: null,
    match: null,
    spell: null,
    unscramble: null,
    relations: null,
    relationsPromise: null,
    openmoji: null,
    openmojiPromise: null,
    catalogIndex: null,
    catalogPromise: null,
    loadToken: 0
  };

  function $(id) { return document.getElementById(id); }
  function show(node) { node.hidden = false; }
  function hide(node) { node.hidden = true; }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function repoUrl(path) { return '../../' + String(path).replace(/^\//, ''); }

  function getJson(url) {
    return fetch(url, { credentials: 'same-origin' }).then(function (response) {
      if (!response.ok) throw new Error(url + ' answered ' + response.status);
      return response.json();
    });
  }

  /* ---------- speech ----------
     The browser ships several voices per language and the default is often the
     robotic "compact" one. We rank the installed voices so a "Natural"/"Neural"/
     "Enhanced" voice wins when the device has one, and let the learner override
     the pick. A cloud/neural engine can be swapped in behind speak() later
     without touching the modes. */
  var SPEECH_LOCALE = {
    en: 'en-GB', de: 'de-DE', fr: 'fr-FR', es: 'es-ES', it: 'it-IT', pt: 'pt-PT',
    ru: 'ru-RU', el: 'el-GR', ka: 'ka-GE', hy: 'hy-AM', ba: 'ba-RU', cv: 'cv-RU', tt: 'tt-RU', br: 'br-FR'
  };
  var VOICE_KEY = 'cosy_voice_v1';
  var speech = { supported: typeof window !== 'undefined' && 'speechSynthesis' in window, voices: [], chosen: {} };

  function loadVoiceChoice() {
    try { var raw = window.localStorage.getItem(VOICE_KEY); if (raw) speech.chosen = JSON.parse(raw) || {}; } catch (error) { /* first run */ }
  }
  function saveVoiceChoice() {
    try { window.localStorage.setItem(VOICE_KEY, JSON.stringify(speech.chosen)); } catch (error) { /* private mode */ }
  }
  function localeFor(code) { return SPEECH_LOCALE[code] || code; }

  function voiceScore(voice, locale) {
    var lang = String(voice.lang || '').replace('_', '-').toLowerCase();
    var base = locale.split('-')[0].toLowerCase();
    var score;
    if (lang === locale.toLowerCase()) score = 100;
    else if (lang.indexOf(base) === 0) score = 60;
    else return -1;
    var name = String(voice.name || '').toLowerCase();
    if (/natural|neural|premium|enhanced|siri/.test(name)) score += 50;
    if (/google/.test(name)) score += 30;
    if (/microsoft/.test(name)) score += 22;
    if (/compact|espeak|pico|robot/.test(name)) score -= 60;
    score += voice.localService ? 4 : 12;
    return score;
  }

  function voicesFor(code) {
    var locale = localeFor(code);
    return speech.voices.map(function (voice) { return { voice: voice, score: voiceScore(voice, locale) }; })
      .filter(function (row) { return row.score >= 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .map(function (row) { return row.voice; });
  }

  function pickVoice(code) {
    var list = voicesFor(code);
    var chosen = speech.chosen[code];
    if (chosen) {
      var hit = list.find(function (voice) { return voice.name === chosen; });
      if (hit) return hit;
    }
    return list[0] || null;
  }

  function loadVoices() {
    if (!speech.supported) return;
    var list = window.speechSynthesis.getVoices() || [];
    if (list.length) {
      speech.voices = list;
      refreshVoicePicker();
    }
  }

  function speak(text) {
    if (!speech.supported || !text) return false;
    try {
      window.speechSynthesis.cancel();
      var utterance = new SpeechSynthesisUtterance(String(text));
      var voice = pickVoice(state.lang);
      if (voice) { utterance.voice = voice; utterance.lang = voice.lang; }
      else { utterance.lang = localeFor(state.lang); }
      utterance.rate = 0.92;
      utterance.pitch = 1;
      utterance.volume = 1;
      window.speechSynthesis.speak(utterance);
      return true;
    } catch (error) { return false; }
  }

  /* ---------- visuals ----------
     Emoji and drawn images are treated as one kind of cue: whichever the entry
     carries, the engines show and match it the same way. Emoji are drawn with
     the repository's pinned OpenMoji set, the same renderer the dictionary pages
     use, so they do not depend on the device's emoji font. Swapping emoji for a
     drawn image later does not change any mode. */
  /* An entry's drawing is repo-relative; visualHtml adds the page prefix. */
  function visualOf(entry) {
    if (!entry) return null;
    if (entry.image) return { type: 'img', value: entry.image };
    if (entry.emoji) return { type: 'emoji', value: entry.emoji };
    return null;
  }

  function loadOpenMoji() {
    if (state.openmoji) return Promise.resolve(state.openmoji);
    if (state.openmojiPromise) return state.openmojiPromise;
    state.openmojiPromise = getJson(repoUrl('shared/emoji/openmoji/map.json')).then(function (data) {
      state.openmoji = (data && data.map) || {};
      return state.openmoji;
    }).catch(function () {
      state.openmoji = {};
      return state.openmoji;
    });
    return state.openmojiPromise;
  }

  function splitEmoji(value) {
    if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
      return Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(value), function (part) { return part.segment; });
    }
    return Array.from(value);
  }

  function emojiHtml(value, className) {
    var map = state.openmoji || {};
    var parts = splitEmoji(value).map(function (grapheme) {
      var hexcode = map[grapheme] || map[grapheme.replace(/\uFE0F/g, '')];
      if (hexcode) {
        var img = document.createElement('img');
        img.className = 'ss-emoji';
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        img.loading = 'lazy';
        img.decoding = 'async';
        img.src = repoUrl('shared/emoji/openmoji/color/svg/' + encodeURIComponent(hexcode) + '.svg');
        return img.outerHTML;
      }
      return '<span class="ss-emoji ss-emoji-native" aria-hidden="true">' + escapeHtml(grapheme) + '</span>';
    });
    return '<span class="ss-emoji-group' + (className ? ' ' + className : '') + '">' + parts.join('') + '</span>';
  }

  function visualHtml(entry, className) {
    var visual = visualOf(entry);
    if (!visual) return '';
    if (visual.type === 'img') {
      var img = document.createElement('img');
      img.className = className;
      img.alt = '';
      img.src = /^(?:https?:)?\/\//.test(visual.value) ? visual.value : repoUrl(visual.value);
      return img.outerHTML;
    }
    return emojiHtml(visual.value, className);
  }

  /* ---------- antonyms (loaded only when needed) ---------- */
  function loadRelations() {
    if (state.relations) return Promise.resolve(state.relations);
    if (state.relationsPromise) return state.relationsPromise;
    state.relationsPromise = getJson(repoUrl('shared/data/vocabulary-relations.json')).then(function (data) {
      state.relations = (data.langs && data.langs[state.lang]) || {};
      return state.relations;
    });
    return state.relationsPromise;
  }

  function fail(message) {
    var node = $('ss-error');
    node.textContent = message;
    show(node);
    hide($('ss-builder'));
    hide($('ss-stage'));
    $('ss-status').textContent = '';
  }

  /* Two keys per string: `plain` folds case and accents, `loose` also folds the
     digraph spellings that stand in for an umlaut (fuenf = fünf, Strass = Straße). */
  function plainKey(value) {
    return String(value == null ? '' : value)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function looseKey(value) {
    return plainKey(value)
      .replace(/ae/g, 'a')
      .replace(/oe/g, 'o')
      .replace(/ue/g, 'u')
      .replace(/ss/g, 's');
  }

  function uniqueSorted(values) {
    var seen = {};
    values.forEach(function (value) {
      if (value) seen[value] = true;
    });
    return Object.keys(seen).sort(function (a, b) { return a.localeCompare(b); });
  }

  function levelRank(level) {
    var index = LEVEL_ORDER.indexOf(level);
    return index < 0 ? LEVEL_ORDER.length : index;
  }

  function pickView(entry) {
    var views = entry.cefr_views || {};
    var view = views[entry.level];
    if (!view) {
      var keys = Object.keys(views);
      view = keys.length ? views[keys[0]] : {};
    }
    return view || {};
  }

  function toRecord(entry) {
    var view = pickView(entry);
    return {
      id: entry.id,
      word: entry.word,
      level: entry.level,
      pos: entry.pos || entry.form || '',
      theme: entry.theme || '',
      sub: entry.sub_theme || '',
      emoji: entry.emoji || '',
      image: entry.image || '',
      tr: entry.transcription || entry.transliteration || '',
      def: (view.definitions && view.definitions[0]) || '',
      ex: (view.examples && view.examples[0]) || '',
      gender: entry.gender || '',
      article: entry.article || '',
      plural: entry.plural_form || '',
      sense: entry.sense_label || '',
      unit: entry.unit_type || ''
    };
  }

  function grammarLine(entry) {
    var parts = [];
    if (entry.pos) parts.push(entry.pos.replace(/_/g, ' '));
    if (entry.article) parts.push(entry.article);
    if (entry.gender) parts.push(entry.gender);
    if (entry.plural) parts.push('plural: ' + entry.plural);
    if (entry.level) parts.push(entry.level);
    return parts.join(' · ');
  }

  /* ---------- saved sets ---------- */

  function readSets() {
    try {
      var raw = window.localStorage.getItem(SETS_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.sets)) return [];
      return parsed.sets.filter(function (set) {
        return set && typeof set.lang === 'string' && Array.isArray(set.ids);
      });
    } catch (error) {
      return [];
    }
  }

  function writeSets(sets) {
    try {
      window.localStorage.setItem(SETS_KEY, JSON.stringify({ v: 1, sets: sets }));
      return true;
    } catch (error) {
      return false;
    }
  }

  function saveCurrentSet() {
    var name = $('ss-name').value.trim();
    if (!name) {
      note('Give the set a name before saving it.');
      return;
    }
    if (!state.chosen.length) {
      note('Choose at least one word.');
      return;
    }
    var now = new Date().toISOString();
    var existing = state.sets.find(function (set) {
      return set.lang === state.lang && set.name === name;
    });
    if (existing) {
      existing.ids = state.chosen.slice();
      existing.updated = now;
      state.loadedSet = existing.id;
    } else {
      var set = {
        id: 'set-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7),
        name: name,
        lang: state.lang,
        ids: state.chosen.slice(),
        created: now,
        updated: now
      };
      state.sets.push(set);
      state.loadedSet = set.id;
    }
    if (!writeSets(state.sets)) {
      note('This browser refused to store the set. It still works until you reload.');
      return;
    }
    renderSets();
    note('Saved “' + name + '” on this device.');
  }

  function forgetSet(id) {
    state.sets = state.sets.filter(function (set) { return set.id !== id; });
    if (state.loadedSet === id) state.loadedSet = null;
    writeSets(state.sets);
    renderSets();
  }

  function openSet(id) {
    var set = state.sets.find(function (candidate) { return candidate.id === id; });
    if (!set) return;
    state.loadedSet = set.id;
    $('ss-name').value = set.name;
    if (set.lang !== state.lang) {
      state.chosen = set.ids.slice();
      loadLanguage(set.lang, function () {
        state.chosen = state.chosen.filter(function (entryId) { return byId(entryId); });
        state.statusIds = state.chosen.slice();
        render();
        renderQuickStatus();
      });
      return;
    }
    state.chosen = set.ids.filter(function (entryId) { return byId(entryId); });
    state.statusIds = state.chosen.slice();
    render();
    renderQuickStatus();
  }

  function note(message) {
    $('ss-set-note').textContent = message;
  }

  /* ---------- data ---------- */

  function byId(id) {
    return state.entries.find(function (entry) { return entry.id === id; });
  }

  function loadLanguage(code, done) {
    var token = ++state.loadToken;
    state.lang = code;
    rememberLanguage(code);
    state.entries = [];
    state.levels = new Set();
    state.theme = '';
    state.sub = '';
    state.pos = '';
    state.query = '';
    $('ss-search').value = '';
    $('ss-status').textContent = 'Loading ' + (LANG_NAMES[code] || code) + '…';
    show($('ss-status'));

    return getJson(repoUrl('vocabulary/' + code + '/search-index.json'))
      .then(function (rows) {
        if (token !== state.loadToken) return;
        state.entries = rows.map(toRecord).filter(function (entry) { return entry.word && entry.id; });
        var levels = uniqueSorted(state.entries.map(function (entry) { return entry.level; }));
        levels.sort(function (a, b) { return levelRank(a) - levelRank(b); });
        state.levelChoices = levels;
        state.levels = new Set(levels.length ? [levels[0]] : []);
        hide($('ss-status'));
        show($('ss-builder'));
        state.decks = null;
        state.relations = null;
        state.relationsPromise = null;
        quick.theme = '';
        quick.deck = 'all';
        quick.search = '';
        quick.autoTheme = true;
        hide($('ss-stage'));
        show($('ss-quick'));
        render();
        renderQuick();
        loadCatalogSets(code);
        if (typeof done === 'function') done();
      })
      .catch(function (error) {
        if (token !== state.loadToken) return;
        fail('The ' + (LANG_NAMES[code] || code) + ' catalogue could not be loaded. ' + error.message);
      });
  }

  function applyFilters() {
    var query = plainKey(state.query);
    return state.entries.filter(function (entry) {
      if (!state.levels.has(entry.level)) return false;
      if (state.theme && entry.theme !== state.theme) return false;
      if (state.sub && entry.sub !== state.sub) return false;
      if (state.pos && entry.pos !== state.pos) return false;
      if (query) {
        var hit = plainKey(entry.word).indexOf(query) >= 0 || plainKey(entry.def).indexOf(query) >= 0;
        if (!hit) return false;
      }
      return true;
    });
  }

  /* ---------- rendering ---------- */

  function render() {
    var levels = state.levelChoices || [];
    $('ss-levels').innerHTML = levels.map(function (level) {
      var pressed = state.levels.has(level) ? 'true' : 'false';
      return '<button type="button" class="ss-level" data-level="' + escapeHtml(level) + '" aria-pressed="' + pressed + '">' +
        escapeHtml(level) + '</button>';
    }).join('');

    var levelsInUse = state.entries.filter(function (entry) { return state.levels.has(entry.level); });
    var themes = uniqueSorted(levelsInUse.map(function (entry) { return entry.theme; }));
    if (themes.indexOf(state.theme) < 0) state.theme = '';
    $('ss-theme').innerHTML = '<option value="">All themes</option>' + themes.map(function (theme) {
      var selected = theme === state.theme ? ' selected' : '';
      return '<option value="' + escapeHtml(theme) + '"' + selected + '>' + escapeHtml(themeName(theme)) + '</option>';
    }).join('');

    var subs = uniqueSorted(levelsInUse
      .filter(function (entry) { return !state.theme || entry.theme === state.theme; })
      .map(function (entry) { return entry.sub; }));
    if (subs.indexOf(state.sub) < 0) state.sub = '';
    $('ss-sub').innerHTML = '<option value="">All sub-themes</option>' + subs.map(function (sub) {
      var selected = sub === state.sub ? ' selected' : '';
      return '<option value="' + escapeHtml(sub) + '"' + selected + '>' + escapeHtml(subName(sub)) + '</option>';
    }).join('');

    var forms = uniqueSorted(levelsInUse.map(function (entry) { return entry.pos; }));
    if (forms.indexOf(state.pos) < 0) state.pos = '';
    $('ss-pos').innerHTML = '<option value="">All parts of speech</option>' + forms.map(function (form) {
      var selected = form === state.pos ? ' selected' : '';
      return '<option value="' + escapeHtml(form) + '"' + selected + '>' + escapeHtml(form.replace(/_/g, ' ')) + '</option>';
    }).join('');

    state.filtered = applyFilters();
    $('ss-count').textContent = state.filtered.length;
        $('ss-filter-note').textContent = [
      Array.from(state.levels).sort(function (a, b) { return levelRank(a) - levelRank(b); }).join(' ') || 'no level',
      state.theme ? themeName(state.theme) : 'all themes',
      state.sub ? subName(state.sub) : 'all sub-themes',
      state.pos ? state.pos.replace(/_/g, ' ') : 'all parts of speech'
    ].join(' · ');
    $('ss-words-note').textContent = state.filtered.length > LIST_LIMIT
      ? 'showing ' + LIST_LIMIT + ' of ' + state.filtered.length
      : '';
    renderList();
    renderChosen();
  }

  function renderList() {
    var rows = state.filtered.slice(0, LIST_LIMIT);
    if (!rows.length) {
      $('ss-list').innerHTML = '<p class="ss-empty">No word matches this filter. Widen the level or clear the search.</p>';
      return;
    }
    $('ss-list').innerHTML = rows.map(function (entry) {
      var checked = state.chosen.indexOf(entry.id) >= 0 ? ' checked' : '';
      return '<label class="ss-row">' +
        '<input type="checkbox" data-id="' + escapeHtml(entry.id) + '"' + checked + ' />' +
        '<span><span class="ss-word">' + escapeHtml(entry.word) +
        (entry.pos ? '<small>' + escapeHtml(entry.pos.replace(/_/g, ' ')) + '</small>' : '') +
        (entry.def ? '<span class="ss-def">' + escapeHtml(entry.def) + '</span>' : '') +
        '</span></span>' +
        '<span class="ss-level-tag">' + escapeHtml(entry.level) + '</span>' +
        '</label>';
    }).join('');
  }

  function renderChosen() {
    $('ss-set-count').textContent = state.chosen.length + (state.chosen.length === 1 ? ' word' : ' words');
    if (!state.chosen.length) {
      $('ss-chosen').innerHTML = '<li class="ss-empty" style="border:0">Nothing chosen yet.</li>';
      return;
    }
    $('ss-chosen').innerHTML = state.chosen.map(function (id) {
      var entry = byId(id);
      if (!entry) return '';
      return '<li><span>' + escapeHtml(entry.word) + '</span>' +
        '<button type="button" class="ss-drop" data-id="' + escapeHtml(id) + '" aria-label="Remove ' +
        escapeHtml(entry.word) + '">×</button></li>';
    }).join('');
  }

  function renderSets() {
    if (!state.sets.length) {
      $('ss-saved').innerHTML = '<li class="ss-empty" style="border:0">No saved sets yet.</li>';
      return;
    }
    $('ss-saved').innerHTML = state.sets.slice().reverse().map(function (set) {
      return '<li>' +
        '<button type="button" class="ss-open" data-set="' + escapeHtml(set.id) + '">' + escapeHtml(set.name) + '</button>' +
        '<span class="ss-saved-meta">' + escapeHtml(set.lang.toUpperCase()) + ' · ' + set.ids.length + '</span>' +
        '<button type="button" class="ss-forget" data-forget="' + escapeHtml(set.id) + '" aria-label="Delete ' +
        escapeHtml(set.name) + '">×</button>' +
        '</li>';
    }).join('');
  }

  function addIds(ids) {
    var added = 0;
    ids.forEach(function (id) {
      if (state.chosen.indexOf(id) < 0) {
        state.chosen.push(id);
        added += 1;
      }
    });
    render();
    return added;
  }

  /* ---------- curated sets ---------- */

  function catalogReady() {
    if (state.catalogIndex) return Promise.resolve(state.catalogIndex);
    if (!state.catalogPromise) {
      state.catalogPromise = getJson(repoUrl('shared/data/study-sets/index.json')).then(function (index) {
        state.catalogIndex = index;
        return index;
      });
    }
    return state.catalogPromise;
  }

  function loadCatalogSets(code) {
    var token = state.loadToken;
    catalogReady()
      .then(function (index) {
        if (token !== state.loadToken) return;
        var category = (index.categories || []).find(function (candidate) {
          return candidate.languages && candidate.languages[code];
        });
        if (!category) {
          state.decks = null;
          if (quick.autoTheme) quick.theme = '';
          renderQuick();
          return;
        }
        return getJson(repoUrl('shared/data/study-sets/' + category.languages[code].file)).then(function (data) {
          if (token !== state.loadToken) return;
          state.decks = data;
          if (quick.autoTheme) quick.theme = '';
          renderQuick();
        });
      })
      .catch(function () {
        if (token !== state.loadToken) return;
        state.decks = null;
        if (quick.autoTheme) quick.theme = '';
        renderQuick();
      });
  }

  /* ---------- stage ---------- */

  function openStage() {
    show($('ss-stage'));
    $('ss-stage').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function startList() {
    var entries = state.chosen.map(byId).filter(Boolean);
    if (!entries.length) return;
    $('ss-stage-mode').textContent = 'List';
    $('ss-stage-progress').textContent = entries.length + (entries.length === 1 ? ' word' : ' words');
    $('ss-stage-body').innerHTML =
      '<table class="ss-register"><thead><tr><th>Word</th><th>Definition</th><th>Example</th></tr></thead><tbody>' +
      entries.map(function (entry) {
        return '<tr><td class="ss-register-word">' + escapeHtml(entry.word) +
          (entry.tr ? '<br /><span class="ss-ipa">' + escapeHtml(entry.tr) + '</span>' : '') + '</td>' +
          '<td>' + escapeHtml(entry.def) +
          (entry.def && grammarLine(entry) ? '<br /><span class="ss-gram">' + escapeHtml(grammarLine(entry)) + '</span>' : '') + '</td>' +
          '<td>' + escapeHtml(entry.ex) + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<div class="ss-actions"><button type="button" class="ss-btn" id="ss-print">Print the set</button></div>';
    $('ss-print').addEventListener('click', function () { window.print(); });
    openStage();
  }

  function shuffle(list) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var swap = copy[i];
      copy[i] = copy[j];
      copy[j] = swap;
    }
    return copy;
  }

  function startFlash() {
    var entries = state.chosen.map(byId).filter(Boolean);
    if (!entries.length) return;
    state.flash = { queue: shuffle(entries), index: 0, flipped: false, correct: 0, missed: {}, startedAt: Date.now() };
    $('ss-stage-mode').textContent = t('flash');
    drawFlash();
    openStage();
  }

  function flashGradeButtons(entry) {
    var sched = window.COSYStudy.scheduler;
    var cardState = state.store ? state.store.getState(entry.id + RECOGNIZE) : null;
    var intervals = sched.previewIntervals(cardState, Date.now());
    return ['again', 'hard', 'good', 'easy'].map(function (grade) {
      return '<button type="button" class="ss-btn ss-grade' + (grade === 'good' ? ' is-primary' : '') +
        '" data-grade="' + grade + '">' + escapeHtml(t(grade)) +
        ' <small>' + sched.formatInterval(intervals[grade]) + '</small></button>';
    }).join('');
  }

  function drawFlash() {
    var flash = state.flash;
    var entry = flash.queue[flash.index];
    if (!entry) {
      finishFlash();
      return;
    }
    var total = flash.queue.length;
    $('ss-stage-progress').textContent = (flash.index + 1) + ' / ' + total;
    var face;
    if (flash.flipped) {
      face = (entry.def ? '<div class="ss-card-def">' + escapeHtml(entry.def) + '</div>' : '') +
        (entry.ex ? '<div class="ss-card-ex">' + escapeHtml(entry.ex) + '</div>' : '') +
        '<div class="ss-gram">' + escapeHtml(grammarLine(entry)) + '</div>';
    } else {
      face = (visualOf(entry) ? '<div class="ss-glyph">' + visualHtml(entry, 'ss-glyph-emoji') + '</div>' : '') +
        '<div class="ss-head">' + escapeHtml(entry.word) + '</div>' +
        (entry.tr ? '<div class="ss-ipa">' + escapeHtml(entry.tr) + '</div>' : '') +
        '<div class="ss-gram">' + escapeHtml(grammarLine(entry)) + '</div>';
    }
    $('ss-stage-body').innerHTML =
      '<div class="ss-card" id="ss-card" tabindex="0" role="button" aria-label="Turn the card over">' + face + '</div>' +
      '<div class="ss-actions">' +
      '<button type="button" class="ss-btn" id="ss-flip">' + t('turn') + '</button>' +
      '<button type="button" class="ss-btn" id="ss-flash-listen">' + LISTEN_ICON + 'Listen</button>' +
      '</div>' +
      (flash.flipped ? '<div class="ss-grade-row" id="ss-flash-grades">' + flashGradeButtons(entry) + '</div>' : '');

    var flip = function () {
      flash.flipped = !flash.flipped;
      drawFlash();
    };
    $('ss-card').addEventListener('click', flip);
    $('ss-card').addEventListener('keydown', function (event) {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        flip();
      }
    });
    $('ss-flip').addEventListener('click', flip);
    $('ss-flash-listen').addEventListener('click', function () { speak(entry.word); });
    if ($('ss-flash-grades')) $('ss-flash-grades').addEventListener('click', function (event) {
      var button = event.target.closest('[data-grade]');
      if (button) gradeFlash(button.dataset.grade);
    });
  }

  function gradeFlash(grade) {
    var flash = state.flash;
    var entry = flash.queue[flash.index];
    if (!entry) return;
    if (grade !== 'again') flash.correct += 1;
    if (grade === 'again' || grade === 'hard') flash.missed[entry.id] = true;
    if (state.store) {
      state.store.grade({
        id: entry.id + RECOGNIZE,
        lang: state.lang,
        level: entry.level,
        kind: 'vocabulary',
        theme: entry.theme
      }, grade);
    }
    flash.index += 1;
    flash.flipped = false;
    drawFlash();
  }

  function finishFlash() {
    var flash = state.flash;
    var total = flash.queue.length;
    var missed = Object.keys(flash.missed).map(byId).filter(Boolean);
    if (state.store) {
      state.store.recordSession({
        kind: 'flashcards',
        startedAt: flash.startedAt,
        durationMs: Date.now() - flash.startedAt,
        total: total,
        correct: flash.correct,
        meta: { lang: state.lang, mode: 'flashcards' }
      });
    }
    $('ss-stage-mode').textContent = 'Flashcards';
    $('ss-stage-progress').textContent = 'finished';
    $('ss-stage-body').innerHTML =
      '<p class="ss-eyebrow" style="text-align:center;margin-top:24px">Set finished</p>' +
      '<p class="ss-card-def" style="text-align:center">' + flash.correct + ' of ' + total + ' correct.</p>' +
      '<div class="ss-actions">' +
      '<button type="button" class="ss-btn is-primary" id="ss-restart">Study again</button>' +
      (missed.length ? '<button type="button" class="ss-btn" id="ss-review-mistakes">' +
        escapeHtml(t('reviewMistakes')) + ' (' + missed.length + ')</button>' : '') +
      '<button type="button" class="ss-btn" id="ss-to-list">Read the set</button>' +
      '</div>';
    $('ss-restart').addEventListener('click', startFlash);
    $('ss-to-list').addEventListener('click', startList);
    if (missed.length) $('ss-review-mistakes').addEventListener('click', function () {
      state.chosen = missed.map(function (entry) { return entry.id; });
      state.loadedSet = null;
      render();
      startFlash();
    });
    renderQuickStatus();
  }

  function matchTabs(active) {
    var tabs = [['def', 'Word ↔ Definition'], ['emoji', 'Word ↔ Emoji'], ['opp', 'Word ↔ Opposite']];
    return '<div class="ss-match-tabs" id="ss-match-tabs">' + tabs.map(function (tab) {
      return '<button type="button" class="ss-tab' + (tab[0] === active ? ' is-active' : '') + '" data-mt="' + tab[0] + '">' + tab[1] + '</button>';
    }).join('') + '</div>';
  }

  function bindMatchTabs() {
    var tabs = $('ss-match-tabs');
    if (!tabs) return;
    tabs.addEventListener('click', function (event) {
      var button = event.target.closest('.ss-tab');
      if (button) startMatch(button.dataset.mt);
    });
  }

  /* Each pair builder returns tiles; a match is two tiles with the same `group`
     and a different `side`. */
  function defTiles(entries) {
    var seen = {};
    var picked = [];
    entries.forEach(function (entry) {
      if (!entry.def || seen[entry.def]) return;
      seen[entry.def] = true;
      picked.push(entry);
    });
    var tiles = [];
    shuffle(picked).slice(0, MATCH_PAIRS).forEach(function (entry) {
      tiles.push({ group: entry.id, side: 'word', text: entry.word });
      tiles.push({ group: entry.id, side: 'def', text: entry.def });
    });
    return tiles;
  }

  function emojiTiles(entries) {
    var seen = {};
    var picked = [];
    entries.forEach(function (entry) {
      var visual = visualOf(entry);
      if (!visual) return;
      var key = visual.type + ':' + visual.value;
      if (seen[key]) return;
      seen[key] = true;
      picked.push(entry);
    });
    var tiles = [];
    shuffle(picked).slice(0, MATCH_PAIRS).forEach(function (entry) {
      tiles.push({ group: entry.id, side: 'word', text: entry.word });
      tiles.push({ group: entry.id, side: 'visual', entry: entry });
    });
    return tiles;
  }

  var FUNCTION_POS = { article: 1, determiner: 1, preposition: 1, conjunction: 1, pronoun: 1, particle: 1, auxiliary: 1, interjection: 1 };

  /* Opposite pairs only: both words must list each other (reciprocal), both must
     be in the set, neither may be a function word, and a word is used at most
     once so a tile is never ambiguous when a word has several valid opposites. */
  function oppositePairs(entries) {
    var rel = state.relations || {};
    var byWord = {};
    entries.forEach(function (entry) { byWord[answerKey(entry.word)] = entry; });
    var used = {};
    var pairs = [];
    entries.forEach(function (entry) {
      if (FUNCTION_POS[entry.pos] || used[entry.id]) return;
      var antonyms = (rel[entry.word] && rel[entry.word].antonyms) || [];
      for (var i = 0; i < antonyms.length; i += 1) {
        var other = byWord[answerKey(antonyms[i])];
        if (!other || other.id === entry.id || used[other.id]) continue;
        if (FUNCTION_POS[other.pos]) continue;
        var back = (rel[antonyms[i]] && rel[antonyms[i]].antonyms) || [];
        if (back.map(answerKey).indexOf(answerKey(entry.word)) < 0) continue;
        used[entry.id] = true;
        used[other.id] = true;
        pairs.push([entry, other]);
        break;
      }
    });
    return pairs;
  }

  function oppTiles(entries) {
    var tiles = [];
    shuffle(oppositePairs(entries)).slice(0, MATCH_PAIRS).forEach(function (pair, index) {
      var group = 'opp:' + index;
      tiles.push({ group: group, side: 'a', text: pair[0].word });
      tiles.push({ group: group, side: 'b', text: pair[1].word });
    });
    return tiles;
  }

  function matchEmptyMessage(type) {
    if (type === 'emoji') return 'This set has too few emoji to match. Try a theme with pictures, like animals or food.';
    if (type === 'opp') return 'This set has too few opposite pairs. Opposites are common in adjectives and verbs, rare in numbers.';
    return 'A matching game needs at least two words with different definitions.';
  }

  function startMatch(type) {
    type = type || (state.match && state.match.type) || 'def';
    var entries = state.chosen.map(byId).filter(Boolean);
    if (type === 'opp' && !state.relations) {
      $('ss-stage-mode').textContent = 'Match';
      $('ss-stage-progress').textContent = '';
      $('ss-stage-body').innerHTML = matchTabs(type) + '<p class="ss-empty">Loading opposites…</p>';
      bindMatchTabs();
      openStage();
      loadRelations().then(function () { beginMatch(entries, type); }).catch(function () { beginMatch(entries, type); });
      return;
    }
    beginMatch(entries, type);
  }

  function beginMatch(entries, type) {
    var tiles = type === 'emoji' ? emojiTiles(entries) : type === 'opp' ? oppTiles(entries) : defTiles(entries);
    var total = tiles.length / 2;
    $('ss-stage-mode').textContent = 'Match';
    if (total < 2) {
      $('ss-stage-progress').textContent = '';
      $('ss-stage-body').innerHTML = matchTabs(type) + '<p class="ss-empty">' + matchEmptyMessage(type) + '</p>';
      bindMatchTabs();
      openStage();
      return;
    }
    state.match = { type: type, tiles: shuffle(tiles), selected: null, matched: 0, total: total, startedAt: Date.now(), done: false };
    drawMatch();
    openStage();
  }

  function drawMatch() {
    var match = state.match;
    $('ss-stage-progress').textContent = match.matched + ' / ' + match.total + ' pairs';
    var note = match.type === 'emoji' ? 'Warm-up — tap a word, then its emoji.'
      : match.type === 'opp' ? 'Warm-up — tap a word, then its opposite.'
      : 'Warm-up — tap a word, then its meaning.';
    $('ss-stage-body').innerHTML = matchTabs(match.type) +
      '<div class="ss-match" id="ss-match">' + match.tiles.map(function (tile, index) {
        var classes = 'ss-tile';
        if (match.selected === index) classes += ' is-selected';
        if (tile.done) classes += ' is-done';
        var inner = tile.entry ? visualHtml(tile.entry, 'ss-tile-emoji') : escapeHtml(tile.text);
        return '<button type="button" class="' + classes + '" data-index="' + index + '" data-group="' + escapeHtml(String(tile.group)) + '">' + inner + '</button>';
      }).join('') + '</div>' +
      '<p class="ss-status" style="text-align:center" id="ss-match-note">' + note + '</p>';
    bindMatchTabs();

    $('ss-match').addEventListener('click', function (event) {
      var button = event.target.closest('.ss-tile');
      if (!button) return;
      pickTile(Number(button.dataset.index));
    });
  }

  function pickTile(index) {
    var match = state.match;
    if (!match || match.done) return;
    var tile = match.tiles[index];
    if (!tile || tile.done) return;

    if (match.selected === null) {
      match.selected = index;
      drawMatch();
      return;
    }
    if (match.selected === index) {
      match.selected = null;
      drawMatch();
      return;
    }

    var first = match.tiles[match.selected];
    var buttons = $('ss-match').querySelectorAll('.ss-tile');
    var previous = buttons[match.selected];
    if (first.group === tile.group && first.side !== tile.side) {
      first.done = true;
      tile.done = true;
      match.selected = null;
      match.matched += 1;
      drawMatch();
      if (match.matched === match.total) finishMatch();
      return;
    }

    if (previous) previous.classList.remove('is-selected');
    buttons[index].classList.add('is-wrong');
    match.selected = null;
    window.setTimeout(function () { if ($('ss-match')) drawMatch(); }, 420);
  }

  function finishMatch() {
    var match = state.match;
    match.done = true;
    if (state.store) {
      state.store.recordSession({
        kind: 'match',
        startedAt: match.startedAt,
        durationMs: Date.now() - match.startedAt,
        total: match.total,
        correct: match.total,
        meta: { lang: state.lang, mode: 'match' }
      });
    }
    $('ss-stage-progress').textContent = 'finished';
    $('ss-stage-body').innerHTML =
      '<p class="ss-eyebrow" style="text-align:center;margin-top:24px">All pairs matched</p>' +
      '<p class="ss-card-def" style="text-align:center">A warm-up, not a graded test. Use Write, In context or Study for recall.</p>' +
      '<div class="ss-actions"><button type="button" class="ss-btn is-primary" id="ss-rematch">Play again</button>' +
      '<button type="button" class="ss-btn" id="ss-to-flash">Use flashcards</button></div>';
    $('ss-rematch').addEventListener('click', startMatch);
    $('ss-to-flash').addEventListener('click', startFlash);
  }

  /* ---------- spell (hear the word, type it) ---------- */

  function startSpell() {
    var entries = state.chosen.map(byId).filter(Boolean);
    if (!entries.length) return;
    state.spell = { queue: shuffle(entries), correct: 0, total: entries.length, startedAt: Date.now() };
    $('ss-stage-mode').textContent = 'Spell';
    drawSpell();
    openStage();
  }

  function drawSpell() {
    var spell = state.spell;
    var entry = spell.queue[0];
    if (!entry) return finishSpell();
    $('ss-stage-progress').textContent = 'left: ' + spell.queue.length;
    $('ss-stage-body').innerHTML =
      '<div class="ss-spell">' +
      '<p class="ss-spell-prompt">Listen or reveal the meaning, then type the word.</p>' +
      '<div class="ss-actions"><button type="button" class="ss-btn is-primary" id="ss-listen">' + LISTEN_ICON + 'Listen</button>' +
      '<button type="button" class="ss-btn" id="ss-reveal">Show meaning</button></div>' +
      '<p class="ss-hint" id="ss-spell-hint"></p>' +
      '<div class="ss-write"><input id="ss-answer" type="text" lang="' + state.lang + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type the word" />' +
      '<button type="button" class="ss-btn is-primary" id="ss-check">Check</button></div>' +
      '<p class="ss-feedback" id="ss-feedback" role="status"></p>' +
      '<div class="ss-actions" id="ss-next"></div>' +
      '</div>';

    speak(entry.word);
    $('ss-listen').addEventListener('click', function () { speak(entry.word); });
    $('ss-reveal').addEventListener('click', function () {
      $('ss-spell-hint').textContent = entry.def + (entry.tr ? ' · ' + entry.tr : '');
    });

    var done = false;
    function judge(given) {
      if (done || !String(given).trim()) return;
      done = true;
      var right = answerKey(given) === answerKey(entry.word);
      var accent = !right && plainKey(given) === plainKey(entry.word);
      spell.queue.shift();
      if (right) spell.correct += 1;
      else spell.queue.push(entry);
      $('ss-feedback').textContent = right ? 'Correct: ' + entry.word
        : accent ? 'Check the accents: ' + entry.word
        : 'The answer is ' + entry.word;
      $('ss-check').disabled = true;
      $('ss-answer').disabled = true;
      $('ss-next').innerHTML = '<button type="button" class="ss-btn is-primary">' + (spell.queue.length ? 'Next' : 'See result') + '</button>';
      $('ss-next').firstChild.addEventListener('click', drawSpell);
      $('ss-next').firstChild.focus();
    }
    $('ss-check').addEventListener('click', function () { judge($('ss-answer').value); });
    $('ss-answer').addEventListener('keydown', function (event) {
      if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); judge($('ss-answer').value); }
    });
    $('ss-answer').focus();
  }

  function finishSpell() {
    var spell = state.spell;
    if (state.store) {
      state.store.recordSession({ kind: 'spell', startedAt: spell.startedAt, durationMs: Date.now() - spell.startedAt,
        total: spell.total, correct: spell.correct, meta: { lang: state.lang, mode: 'spell' } });
    }
    $('ss-stage-progress').textContent = 'finished';
    $('ss-stage-body').innerHTML = '<p class="ss-card-def ss-clue">Correct: ' + spell.correct + ' / ' + spell.total + '</p>' +
      '<div class="ss-actions"><button type="button" class="ss-btn is-primary" id="ss-redo">Play again</button></div>';
    $('ss-redo').addEventListener('click', startSpell);
  }

  /* ---------- unscramble (order the letters, with a listen hint) ---------- */

  function startUnscramble() {
    var entries = state.chosen.map(byId).filter(function (entry) {
      return entry && Array.from(entry.word).filter(function (c) { return /\p{L}/u.test(c); }).length >= 2;
    });
    if (!entries.length) return;
    state.unscramble = { queue: shuffle(entries), correct: 0, total: entries.length, startedAt: Date.now(), currentId: null, answer: [], tiles: [], letters: [] };
    $('ss-stage-mode').textContent = 'Unscramble';
    drawUnscramble();
    openStage();
  }

  function drawUnscramble() {
    var game = state.unscramble;
    var entry = game.queue[0];
    if (!entry) return finishUnscramble();
    if (game.currentId !== entry.id) {
      game.currentId = entry.id;
      game.letters = Array.from(entry.word).filter(function (c) { return /\p{L}/u.test(c); });
      game.tiles = shuffle(game.letters.map(function (c) { return { c: c }; }));
      game.answer = [];
      speak(entry.word);
    }
    $('ss-stage-progress').textContent = 'left: ' + game.queue.length;
    var answer = game.answer.map(function (i) { return game.tiles[i].c; }).join('');
    var blanks = '';
    for (var i = answer.length; i < game.letters.length; i += 1) blanks += '<span class="ss-blank"></span>';
    $('ss-stage-body').innerHTML =
      '<div class="ss-unscramble">' +
      '<p class="ss-card-def ss-clue">' + escapeHtml(defClue(entry)) + '</p>' +
      (visualOf(entry) ? '<div class="ss-glyph">' + visualHtml(entry, 'ss-glyph-emoji') + '</div>' : '') +
      (entry.tr ? '<p class="ss-ipa">' + escapeHtml(entry.tr) + '</p>' : '') +
      '<div class="ss-actions"><button type="button" class="ss-btn is-primary" id="ss-listen">' + LISTEN_ICON + 'Listen</button>' +
      '<button type="button" class="ss-btn" id="ss-back">Backspace</button>' +
      '<button type="button" class="ss-btn" id="ss-clear">Clear</button></div>' +
      '<p class="ss-slots" id="ss-slots"><span class="ss-slot-answer">' + escapeHtml(answer) + '</span>' + blanks + '</p>' +
      '<div class="ss-letter-tiles" id="ss-letter-tiles">' + game.tiles.map(function (tile, index) {
        var used = game.answer.indexOf(index) >= 0;
        return '<button type="button" class="ss-letter-tile' + (used ? ' is-used' : '') + '" data-tile="' + index + '"' + (used ? ' disabled' : '') + '>' + escapeHtml(tile.c) + '</button>';
      }).join('') + '</div>' +
      '<div class="ss-actions"><button type="button" class="ss-btn is-primary" id="ss-check">Check</button></div>' +
      '<p class="ss-feedback" id="ss-feedback" role="status"></p>' +
      '<div class="ss-actions" id="ss-next"></div>' +
      '</div>';

    $('ss-listen').addEventListener('click', function () { speak(entry.word); });
    $('ss-back').addEventListener('click', function () {
      if (game.answer.length) { game.answer.pop(); drawUnscramble(); }
    });
    $('ss-clear').addEventListener('click', function () { game.answer = []; drawUnscramble(); });
    $('ss-letter-tiles').addEventListener('click', function (event) {
      var button = event.target.closest('.ss-letter-tile');
      if (!button || button.disabled) return;
      game.answer.push(Number(button.dataset.tile));
      drawUnscramble();
    });

    var done = false;
    function judge() {
      if (done) return;
      done = true;
      var given = game.answer.map(function (i) { return game.tiles[i].c; }).join('');
      var right = answerKey(given) === answerKey(game.letters.join(''));
      game.queue.shift();
      if (right) game.correct += 1;
      else game.queue.push(entry);
      $('ss-feedback').textContent = (right ? 'Correct: ' : 'The answer is ') + entry.word;
      $('ss-check').disabled = true;
      Array.prototype.forEach.call(document.querySelectorAll('#ss-letter-tiles .ss-letter-tile, #ss-back, #ss-clear'), function (node) { node.disabled = true; });
      $('ss-next').innerHTML = '<button type="button" class="ss-btn is-primary">' + (game.queue.length ? 'Next' : 'See result') + '</button>';
      $('ss-next').firstChild.addEventListener('click', function () { game.currentId = null; drawUnscramble(); });
      $('ss-next').firstChild.focus();
    }
    $('ss-check').addEventListener('click', judge);
  }

  function finishUnscramble() {
    var game = state.unscramble;
    if (state.store) {
      state.store.recordSession({ kind: 'unscramble', startedAt: game.startedAt, durationMs: Date.now() - game.startedAt,
        total: game.total, correct: game.correct, meta: { lang: state.lang, mode: 'unscramble' } });
    }
    $('ss-stage-progress').textContent = 'finished';
    $('ss-stage-body').innerHTML = '<p class="ss-card-def ss-clue">Correct: ' + game.correct + ' / ' + game.total + '</p>' +
      '<div class="ss-actions"><button type="button" class="ss-btn is-primary" id="ss-redo">Play again</button></div>';
    $('ss-redo').addEventListener('click', startUnscramble);
  }

  /* ---------- quick practice: language → level → theme → deck ---------- */

  var quick = { level: '', theme: '', deck: '', search: '', autoTheme: true };

  /* Practice wording in the language being practised. Languages without a
     reviewed row fall back to English. */
  var SET_NAMES = { 'numbers:math': 'math', 'numbers:all': 'allNumbers', 'numbers:large': 'large',
    'numbers:ordinal': 'ordinals', 'numbers:quantities': 'quantities' };
  var UI_KEYS = 'title lang level theme deck flash learn write match browse all math allNumbers left finished check next correct accents answer first redo turn again good large ordinals quantities spell unscramble browseThemes'.split(' ');
  var UI = {
    en: 'Practise a deck|Language|Level|Theme|Deck|Flashcards|Learn|Write|Match|Word list|All words|Mathematics|All numbers|left|finished|Check|Next|Correct:|Check the accents:|The answer is|right first time:|Practise again|Turn over|Again|Good|Large numbers|Ordinal numbers|Quantities|Spell|Unscramble|Browse themes',
    fr: 'S’entraîner|Langue|Niveau|Thème|Série|Cartes|Apprendre|Écrire|Associer|Liste de mots|Tous les mots|Mathématiques|Tous les nombres|à faire|terminé|Vérifier|Suivant|Bravo :|Attention aux accents :|La réponse est|réussis du premier coup :|Recommencer|Retourner|À revoir|Je sais|Grands nombres|Nombres ordinaux|Quantités|Spell|Unscramble|Parcourir les thèmes',
    es: 'Practicar|Idioma|Nivel|Tema|Mazo|Tarjetas|Aprender|Escribir|Relacionar|Lista de palabras|Todas las palabras|Matemáticas|Todos los números|pendientes|terminado|Comprobar|Siguiente|Correcto:|Revisa las tildes:|La respuesta es|aciertos a la primera:|Practicar otra vez|Dar la vuelta|Repetir|Bien|Números grandes|Números ordinales|Cantidades|Spell|Unscramble|Explorar temas',
    it: 'Esercitati|Lingua|Livello|Tema|Mazzo|Schede|Impara|Scrivi|Abbina|Elenco di parole|Tutte le parole|Matematica|Tutti i numeri|da fare|finito|Controlla|Avanti|Giusto:|Controlla gli accenti:|La risposta è|giuste al primo tentativo:|Ricomincia|Gira|Ripeti|Bene|Numeri grandi|Numeri ordinali|Quantità|Spell|Unscramble|Esplora i temi',
    de: 'Üben|Sprache|Niveau|Thema|Kartenset|Karteikarten|Lernen|Schreiben|Zuordnen|Wortliste|Alle Wörter|Mathematik|Alle Zahlen|übrig|fertig|Prüfen|Weiter|Richtig:|Achte auf die Sonderzeichen:|Die Antwort ist|beim ersten Versuch richtig:|Noch einmal üben|Umdrehen|Nochmal|Gut|Große Zahlen|Ordnungszahlen|Mengenangaben|Spell|Unscramble|Themen durchsuchen',
    pt: 'Praticar|Língua|Nível|Tema|Baralho|Cartões|Aprender|Escrever|Associar|Lista de palavras|Todas as palavras|Matemática|Todos os números|por fazer|concluído|Verificar|Seguinte|Certo:|Atenção aos acentos:|A resposta é|certas à primeira:|Praticar outra vez|Virar|Repetir|Bom|Números grandes|Números ordinais|Quantidades|Spell|Unscramble|Explorar temas',
    ru: 'Тренировка|Язык|Уровень|Тема|Набор|Карточки|Учить|Писать|Пары|Список слов|Все слова|Математика|Все числа|осталось|готово|Проверить|Дальше|Верно:|Проверьте буквы:|Правильный ответ:|с первой попытки:|Ещё раз|Перевернуть|Повторить|Знаю|Большие числа|Порядковые числительные|Количество|Spell|Unscramble|Темы',
    el: 'Εξάσκηση|Γλώσσα|Επίπεδο|Θέμα|Σετ|Κάρτες|Μάθηση|Γραφή|Αντιστοίχιση|Λίστα λέξεων|Όλες οι λέξεις|Μαθηματικά|Όλοι οι αριθμοί|απομένουν|τέλος|Έλεγχος|Επόμενο|Σωστά:|Πρόσεξε τους τόνους:|Η απάντηση είναι|σωστά με την πρώτη:|Ξανά από την αρχή|Γύρισμα|Πάλι|Καλά|Μεγάλοι αριθμοί|Τακτικοί αριθμοί|Ποσότητες|Spell|Unscramble|Θέματα',
  };

  /* Labels added after the original wording table. Keeping them separate avoids
     reindexing every long row above. */
  var UI_EXTRA = {
    en: { hard: 'Hard', easy: 'Easy', cloze: 'In context', mixed: 'Mixed review', study: 'Study', newWords: 'new', due: 'due', learning: 'learning', mastered: 'learned', reviewDue: 'Review due', noDue: 'Nothing due', reviewMistakes: 'Review mistakes' },
    fr: { hard: 'Difficile', easy: 'Facile', cloze: 'En contexte', mixed: 'Révision mixte', study: 'Étudier', newWords: 'nouveaux', due: 'à revoir', learning: 'en cours', mastered: 'appris', reviewDue: 'Réviser', noDue: 'Rien à revoir', reviewMistakes: 'Revoir les erreurs' },
    es: { hard: 'Difícil', easy: 'Fácil', cloze: 'En contexto', mixed: 'Repaso mixto', study: 'Estudiar', newWords: 'nuevas', due: 'pendientes', learning: 'en aprendizaje', mastered: 'aprendidas', reviewDue: 'Repasar', noDue: 'Nada pendiente', reviewMistakes: 'Repasar errores' },
    it: { hard: 'Difficile', easy: 'Facile', cloze: 'Nel contesto', mixed: 'Ripasso misto', study: 'Studia', newWords: 'nuove', due: 'da rivedere', learning: 'in apprendimento', mastered: 'apprese', reviewDue: 'Ripassa', noDue: 'Niente da ripassare', reviewMistakes: 'Ripassa gli errori' },
    de: { hard: 'Schwer', easy: 'Leicht', cloze: 'Im Kontext', mixed: 'Gemischte Wiederholung', study: 'Üben', newWords: 'neu', due: 'fällig', learning: 'im Lernen', mastered: 'gelernt', reviewDue: 'Wiederholen', noDue: 'Nichts fällig', reviewMistakes: 'Fehler wiederholen' },
    pt: { hard: 'Difícil', easy: 'Fácil', cloze: 'Em contexto', mixed: 'Revisão mista', study: 'Estudar', newWords: 'novas', due: 'por rever', learning: 'em aprendizagem', mastered: 'aprendidas', reviewDue: 'Rever', noDue: 'Nada por rever', reviewMistakes: 'Rever erros' },
    ru: { hard: 'Сложно', easy: 'Легко', cloze: 'В контексте', mixed: 'Смешанное повторение', study: 'Занятие', newWords: 'новые', due: 'к повторению', learning: 'в процессе', mastered: 'выучено', reviewDue: 'Повторить', noDue: 'Нет повторений', reviewMistakes: 'Повторить ошибки' },
    el: { hard: 'Δύσκολο', easy: 'Εύκολο', cloze: 'Στο κείμενο', mixed: 'Μικτή επανάληψη', study: 'Μελέτη', newWords: 'νέα', due: 'προς επανάληψη', learning: 'σε μάθηση', mastered: 'μαθημένα', reviewDue: 'Επανάληψη', noDue: 'Τίποτα προς επανάληψη', reviewMistakes: 'Επανάληψη λαθών' },
  };

  function t(key) {
    var shown = UI[state.lang] ? state.lang : 'en';
    if (UI_EXTRA[shown] && UI_EXTRA[shown][key]) return UI_EXTRA[shown][key];
    if (UI_EXTRA.en[key]) return UI_EXTRA.en[key];
    var index = UI_KEYS.indexOf(key);
    var value = (UI[shown] || UI.en).split('|')[index];
    if (value == null || value === '') value = UI.en.split('|')[index];
    return value;
  }

  /* Theme names come from the dictionary pages' own translations. */
  var labels = null;
  import('../../shared/dictionary-ui.js').then(function (module) {
    labels = module;
    if (state.entries.length) { render(); renderQuick(); }
  }).catch(function () { /* raw theme keys still work */ });

  function themeName(value) {
    var label = labels ? labels.formatThemeLabel(value, state.lang) : '';
    return label || pretty(value);
  }

  function subName(value) {
    var label = labels ? labels.formatSubThemeLabel(value, state.lang) : '';
    return label || pretty(value);
  }

  function pretty(value) { return value.replace(/_/g, ' '); }

  function fillSelect(id, options, wanted) {
    var node = $(id);
    node.innerHTML = options.map(function (o) {
      return '<option value="' + escapeHtml(o.value) + '">' + escapeHtml(o.label) + '</option>';
    }).join('');
    var found = options.some(function (o) { return o.value === wanted; });
    node.value = found ? wanted : (options[0] ? options[0].value : '');
    return node.value;
  }

  function quickThemes(pool) {
    var groups = {};
    pool.forEach(function (entry) {
      (groups[entry.theme] = groups[entry.theme] || []).push(entry);
    });
    return Object.keys(groups)
      .filter(function (theme) { return groups[theme].length >= 2; })
      .map(function (theme) {
        return { key: theme, label: themeName(theme), count: groups[theme].length, entries: groups[theme] };
      })
      .sort(function (a, b) { return a.label.localeCompare(b.label, state.lang); });
  }

  function isNumbersTheme(themeKey) {
    if (themeKey === 'numbers') return true;
    var category = ((state.decks && state.decks.categories) || []).find(function (candidate) {
      return candidate.id === 'numbers';
    });
    var first = category && category.sets[0] && byId(category.sets[0].ids[0]);
    return Boolean(first && first.theme === themeKey);
  }

  function themeDecks(themeKey, pool) {
    var all = { value: 'all', label: t('all'), count: pool.length, ids: pool.map(function (entry) { return entry.id; }) };
    if (isNumbersTheme(themeKey) && !state.decks) return [all];

    var curated = [];
    ((state.decks && state.decks.categories) || []).forEach(function (category) {
      var first = category.sets[0] && byId(category.sets[0].ids[0]);
      if (!first || first.theme !== themeKey) return;
      category.sets.forEach(function (set) {
        if (set.id === 'numbers:all') return;
        /* a set with its own level keeps every word, whatever each entry's level */
        var ids = set.ids.filter(function (id) {
          var entry = byId(id);
          return entry && (set.level ? set.level === quick.level : entry.level === quick.level);
        });
        if (ids.length >= 2) {
          curated.push({
            value: set.id,
            label: SET_NAMES[set.id] ? t(SET_NAMES[set.id]) : set.label,
            count: ids.length,
            ids: ids
          });
        }
      });
    });
    if (curated.length) return [all].concat(curated);

    var subs = {};
    pool.forEach(function (entry) {
      (subs[entry.sub] = subs[entry.sub] || []).push(entry);
    });
    var keys = Object.keys(subs).filter(function (sub) { return subs[sub].length >= 2; });
    if (keys.length > 1) {
      keys.sort(function (a, b) { return subName(a).localeCompare(subName(b), state.lang); });
      return [all].concat(keys.map(function (sub) {
        return {
          value: 'sub:' + sub,
          label: subName(sub),
          count: subs[sub].length,
          ids: subs[sub].map(function (entry) { return entry.id; })
        };
      }));
    }
    return [all];
  }

  function renderThemeBrowser() {
    var atLevel = state.entries.filter(function (entry) { return entry.level === quick.level; });
    var themes = quickThemes(atLevel);
    var theme = themes.find(function (candidate) { return candidate.key === quick.theme; });
    if (!theme) {
      $('ss-theme-list').innerHTML = '<p class="ss-empty">No theme with at least two words at this level.</p>';
      $('ss-theme-panel').innerHTML = '';
      $('ss-q-note').textContent = '';
      quick.ids = [];
      renderQuickStatus();
      return;
    }

    var decks = themeDecks(theme.key, theme.entries);
    if (!decks.some(function (candidate) { return candidate.value === quick.deck; })) quick.deck = 'all';
    var deck = decks.find(function (candidate) { return candidate.value === quick.deck; }) || decks[0];
    quick.ids = deck ? deck.ids.slice() : [];

    var query = plainKey(quick.search);
    var visible = themes.filter(function (candidate) {
      return !query || plainKey(candidate.label).indexOf(query) >= 0;
    });
    $('ss-theme-list').innerHTML = visible.length ? visible.map(function (candidate) {
      var selected = candidate.key === theme.key;
      return '<button type="button" class="ss-theme' + (selected ? ' is-selected' : '') +
        '" data-theme="' + escapeHtml(candidate.key) + '" aria-pressed="' + selected + '">' +
        '<span>' + escapeHtml(candidate.label) + '</span><b>' + candidate.count + '</b></button>';
    }).join('') : '<p class="ss-empty">No theme matches.</p>';

    var list = $('ss-theme-list');
    var selectedNode = list.querySelector('.ss-theme.is-selected');
    if (selectedNode) {
      var listBox = list.getBoundingClientRect();
      var itemBox = selectedNode.getBoundingClientRect();
      if (itemBox.top < listBox.top || itemBox.bottom > listBox.bottom) {
        list.scrollTop += itemBox.top - listBox.top - (listBox.height - itemBox.height) / 2;
      }
    }

    $('ss-theme-panel').innerHTML =
      '<div class="ss-theme-head"><h3>' + escapeHtml(theme.label) + '</h3>' +
      '<p>' + theme.count + ' · ' + escapeHtml(quick.level) + '</p></div>' +
      '<div class="ss-decks">' + decks.map(function (candidate) {
        var selected = candidate.value === deck.value;
        return '<button type="button" class="ss-deck' + (selected ? ' is-selected' : '') +
          '" data-deck="' + escapeHtml(candidate.value) + '" aria-pressed="' + selected + '">' +
          escapeHtml(candidate.label) + ' <b>' + candidate.count + '</b></button>';
      }).join('') + '</div>';
    $('ss-q-note').textContent = theme.label + ' · ' + deck.label + ' · ' + deck.count;
    renderQuickStatus();
  }

  function wordStates(ids) {
    var cards = [];
    ids.forEach(function (id) {
      cards.push({ id: id + RECOGNIZE }, { id: id + RECALL });
    });
    return state.store.statesFor(cards);
  }

  function wordView(states, id, now) {
    var sched = window.COSYStudy.scheduler;
    var rec = states[id + RECOGNIZE];
    var recall = states[id + RECALL];
    var recNew = sched.isNew(rec);
    var recallNew = sched.isNew(recall);
    var newWord = recNew && recallNew;
    var needsWork = recNew || recallNew;
    var mastered = !needsWork && sched.bucket(rec) === 'mastered' && sched.bucket(recall) === 'mastered';
    var dueTimes = [];
    if (sched.isDue(rec, now)) dueTimes.push(rec.due);
    if (sched.isDue(recall, now)) dueTimes.push(recall.due);
    return {
      id: id,
      rec: rec,
      recall: recall,
      newWord: newWord,
      needsWork: needsWork,
      mastered: mastered,
      due: dueTimes.length > 0,
      dueAt: dueTimes.length ? Math.min.apply(null, dueTimes) : Infinity
    };
  }

  function wordViews(ids, now) {
    var states = wordStates(ids);
    return ids.map(function (id) { return wordView(states, id, now); });
  }

  function studyPlan(ids, now) {
    var views = wordViews(ids, now);
    var due = views.filter(function (view) { return view.due; })
      .sort(function (a, b) { return a.dueAt - b.dueAt; });
    var dueIds = {};
    due.forEach(function (view) { dueIds[view.id] = true; });
    var fresh = shuffle(views.filter(function (view) { return view.needsWork && !dueIds[view.id]; }));
    var dueTaken = due.slice(0, SESSION_LIMIT);
    var freshTaken = fresh.slice(0, Math.max(0, Math.min(SESSION_NEW, SESSION_LIMIT - dueTaken.length)));
    return { views: views, due: due, fresh: fresh, queue: dueTaken.concat(freshTaken) };
  }

  /* A mixed session introduces what is new, asks for written production next,
     and uses the example sentence once a word has both sides. */
  function drillModeFor(entry) {
    if (!state.store) return 'write';
    var sched = window.COSYStudy.scheduler;
    var now = Date.now();
    var rec = state.store.getState(entry.id + RECOGNIZE);
    var recall = state.store.getState(entry.id + RECALL);
    if (sched.isNew(rec)) return 'learn';
    if (sched.isDue(rec, now)) return 'learn';
    if (sched.isNew(recall)) return 'write';
    if (sched.isDue(recall, now)) return 'cloze';
    if (sched.bucket(rec) === 'learning') return 'learn';
    if (sched.bucket(recall) === 'learning') return 'write';
    return 'cloze';
  }

  function startStudySession() {
    var ids = state.statusIds && state.statusIds.length ? state.statusIds : quick.ids;
    if (!state.store || !ids.length) return;
    var plan = studyPlan(ids, Date.now());
    if (!plan.queue.length) return;
    state.chosen = plan.queue.map(function (view) { return view.id; });
    state.loadedSet = null;
    render();
    startDrill('mixed', plan.queue.map(function (view) { return byId(view.id); }).filter(Boolean));
  }

  function renderQuickStatus() {
    var node = $('ss-q-status');
    if (!node) return;
    var ids = state.statusIds && state.statusIds.length ? state.statusIds : quick.ids;
    if (!state.store || !ids.length) {
      node.hidden = true;
      node.innerHTML = '';
      return;
    }
    var now = Date.now();
    var views = wordViews(ids, now);
    var stats = { new: 0, due: 0, learning: 0, mastered: 0 };
    views.forEach(function (view) {
      if (view.newWord) stats.new += 1;
      else if (view.mastered) stats.mastered += 1;
      else stats.learning += 1;
      if (view.due) stats.due += 1;
    });
    var plan = studyPlan(ids, now);
    node.hidden = false;
    node.innerHTML = '<div class="ss-q-counts">' +
      '<span><b>' + stats.new + '</b> ' + escapeHtml(t('newWords')) + '</span>' +
      '<span><b>' + stats.due + '</b> ' + escapeHtml(t('due')) + '</span>' +
      '<span><b>' + stats.learning + '</b> ' + escapeHtml(t('learning')) + '</span>' +
      '<span><b>' + stats.mastered + '</b> ' + escapeHtml(t('mastered')) + '</span>' +
      '</div>' +
      (plan.queue.length
        ? '<button type="button" class="ss-btn is-primary ss-review-due" id="ss-study">' +
          escapeHtml(t('study')) + ' (' + plan.queue.length + ')</button>'
        : '<span class="ss-q-clear">' + escapeHtml(t('noDue')) + '</span>');
    if (plan.queue.length) {
      $('ss-study').addEventListener('click', startStudySession);
    }
  }

  function refreshVoicePicker() {
    var row = $('ss-voice-row');
    if (!row) return;
    if (!speech.supported || !state.lang) { row.hidden = true; return; }
    var list = voicesFor(state.lang);
    if (!list.length) { row.hidden = true; return; }
    row.hidden = false;
    var chosen = speech.chosen[state.lang] || '';
    $('ss-voice').innerHTML = '<option value="">Auto (best available)</option>' + list.map(function (voice) {
      return '<option value="' + escapeHtml(voice.name) + '"' + (voice.name === chosen ? ' selected' : '') + '>' +
        escapeHtml(voice.name + ' · ' + voice.lang) + '</option>';
    }).join('');
  }

  function renderQuick() {
    var shown = UI[state.lang] ? state.lang : 'en';
    $('ss-quick').lang = shown;
    $('ss-stage').lang = shown;
    $('ss-quick-title').textContent = t('browseThemes');
    ['lang', 'level'].forEach(function (key) { $('ss-q-' + key).previousElementSibling.textContent = t(key); });
    Array.prototype.forEach.call($('ss-q-modes').children, function (node) { node.textContent = t(node.dataset.quick); });
    $('ss-q-lang').innerHTML = $('ss-lang').innerHTML;
    $('ss-q-lang').value = state.lang;
    quick.level = fillSelect('ss-q-level', (state.levelChoices || []).map(function (level) {
      return { value: level, label: level };
    }), quick.level);
    $('ss-theme-search').value = quick.search;

    var atLevel = state.entries.filter(function (entry) { return entry.level === quick.level; });
    var themes = quickThemes(atLevel);
    if (!themes.some(function (theme) { return theme.key === quick.theme; })) {
      var preferred = themes.find(function (theme) { return isNumbersTheme(theme.key); }) || themes[0];
      quick.theme = preferred ? preferred.key : '';
      quick.deck = 'all';
      quick.autoTheme = true;
    }

    renderThemeBrowser();
    refreshVoicePicker();
  }

  function startQuick(mode) {
    if (!quick.ids.length) return;
    state.chosen = quick.ids.slice();
    state.statusIds = quick.ids.slice();
    state.loadedSet = null;
    render();
    renderQuickStatus();
    ({ flash: startFlash, learn: function () { startDrill('learn'); }, write: function () { startDrill('write'); },
      cloze: function () { startDrill('cloze'); }, mixed: function () { startDrill('mixed'); },
      spell: startSpell, unscramble: startUnscramble, match: function () { startMatch('def'); }, browse: startList })[mode]();
  }

  /* ---------- learn (choose) and write (type) ---------- */

  function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function defClue(entry) {
    var safe = escapeRegExp(entry.word);
    return entry.def.replace(new RegExp('(^|[^\\p{L}])' + safe + '(?![\\p{L}])', 'giu'), '$1___');
  }

  function clozeFor(entry) {
    var example = entry.ex || '';
    if (example) {
      var re = new RegExp('(^|[^\\p{L}])(' + escapeRegExp(entry.word) + ')(?![\\p{L}])', 'iu');
      if (re.test(example)) return { text: example.replace(re, '$1___'), context: true };
    }
    return { text: clueFor(entry), context: false };
  }

  function clueFor(entry) {
    var visual = visualOf(entry);
    return (visual && visual.type === 'emoji' ? visual.value + ' ' : '') + defClue(entry);
  }

  function answerKey(value) {
    return String(value).normalize('NFC').toLocaleLowerCase(state.lang).replace(/[’ʼ]/g, "'").replace(/\s+/g, ' ').trim();
  }

  /* Letters a learner may lack on their keyboard, read from the words themselves:
     the whole alphabet for non-Latin scripts, only the special letters otherwise. */
  function extraLetters() {
    var counts = {};
    state.entries.forEach(function (entry) {
      Array.from(entry.word.normalize('NFC').toLocaleLowerCase(state.lang)).forEach(function (c) {
        if (/\p{L}/u.test(c) && !/[a-z]/.test(c)) counts[c] = (counts[c] || 0) + 1;
      });
    });
    return Object.keys(counts).filter(function (c) { return counts[c] >= 5; })
      .sort(function (a, b) { return a.localeCompare(b, state.lang); });
  }

  function startDrill(mode, plannedEntries) {
    var entries = state.chosen.map(byId).filter(function (e) { return e && e.def; });
    if (!entries.length) return;
    if (plannedEntries && plannedEntries.length) {
      entries = plannedEntries.filter(function (e) { return e && e.def; });
    }
    var queue = plannedEntries && plannedEntries.length ? entries.slice() : shuffle(entries);
    state.drill = { mode: mode, all: entries, queue: queue, total: entries.length, first: 0, missed: {}, startedAt: Date.now() };
    $('ss-stage-mode').textContent = t(mode);
    drawDrill();
    openStage();
  }

  function answerDetail(entry) {
    return '<div class="ss-detail-card">' +
      '<div class="ss-head">' + escapeHtml(entry.word) + '</div>' +
      (entry.tr ? '<div class="ss-ipa">' + escapeHtml(entry.tr) + '</div>' : '') +
      (grammarLine(entry) ? '<div class="ss-gram">' + escapeHtml(grammarLine(entry)) + '</div>' : '') +
      (entry.def ? '<div class="ss-card-def">' + escapeHtml(entry.def) + '</div>' : '') +
      (entry.ex ? '<div class="ss-card-ex">' + escapeHtml(entry.ex) + '</div>' : '') +
      '<div class="ss-actions"><button type="button" class="ss-btn" id="ss-detail-listen">' +
      LISTEN_ICON + 'Listen</button></div></div>';
  }

  function drawDrill() {
    var drill = state.drill;
    var entry = drill.queue[0];
    var body = $('ss-stage-body');
    if (!entry) return finishDrill();
    var mode = drill.mode === 'mixed' ? drillModeFor(entry) : drill.mode;
    drill.currentMode = mode;
    $('ss-stage-progress').textContent = t('left') + ': ' + drill.queue.length;
    var answer;
    if (mode === 'learn') {
      var others = shuffle(drill.all).concat(shuffle(state.entries.filter(function (e) {
        return e.level === entry.level && e.theme === entry.theme;
      })));
      var words = [entry.word];
      others.forEach(function (e) {
        if (words.length < 4 && e.def !== entry.def && words.indexOf(e.word) < 0) words.push(e.word);
      });
      answer = '<div class="ss-choices">' + shuffle(words).map(function (w) {
        return '<button type="button" class="ss-btn" data-word="' + escapeHtml(w) + '">' + escapeHtml(w) + '</button>';
      }).join('') + '</div>';
    } else {
      answer = '<div class="ss-write"><input id="ss-answer" type="text" lang="' + state.lang + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + escapeHtml(t(mode)) + '" />' +
        '<button type="button" class="ss-btn is-primary" id="ss-check">' + t('check') + '</button></div>' +
        '<div class="ss-keys" id="ss-keys">' + extraLetters().map(function (c) {
          return '<button type="button" class="ss-key">' + escapeHtml(c) + '</button>';
        }).join('') + '</div>';
    }
    var cloze = mode === 'cloze' ? clozeFor(entry) : null;
    var clue = cloze ? cloze.text : clueFor(entry);
    body.innerHTML = '<p class="ss-card-def ss-clue">' + escapeHtml(clue) + '</p>' +
      (cloze && !cloze.context ? '<p class="ss-hint">No example contains the exact headword; this is a definition cue.</p>' : '') +
      answer +
      '<p class="ss-feedback" id="ss-feedback" role="status"></p><div id="ss-detail"></div>' +
      '<div class="ss-actions" id="ss-next"></div>';

    var done = false;
    function judge(given) {
      if (done || !answerKey(given)) return;
      done = true;
      /* two correct spellings share a definition (pt dezenove / dezanove) */
      var right = drill.all.some(function (e) { return e.def === entry.def && answerKey(e.word) === answerKey(given); });
      drill.queue.shift();
      if (right) {
        if (!drill.missed[entry.id]) drill.first += 1;
      } else {
        drill.missed[entry.id] = true;
        drill.queue.push(entry);
      }
      /* Recognition and production are separate cards. Learn tests recognition;
         Write and In context test recall. */
      if ((mode === 'learn' || mode === 'write' || mode === 'cloze') && state.store) {
        state.store.grade({ id: entry.id + (mode === 'learn' ? RECOGNIZE : RECALL), lang: state.lang, level: entry.level, kind: 'vocabulary', theme: entry.theme }, right ? 'good' : 'again');
      }
      var accent = !right && plainKey(given) === plainKey(entry.word);
      $('ss-feedback').textContent = t(right ? 'correct' : accent ? 'accents' : 'answer') + ' ' + entry.word;
      $('ss-detail').innerHTML = answerDetail(entry);
      $('ss-detail-listen').addEventListener('click', function () { speak(entry.word); });
      Array.prototype.forEach.call(body.querySelectorAll('.ss-choices button, #ss-check, #ss-answer, .ss-key'), function (n) { n.disabled = true; });
      $('ss-next').innerHTML = '<button type="button" class="ss-btn is-primary">' + t('next') + '</button>';
      $('ss-next').firstChild.addEventListener('click', drawDrill);
      $('ss-next').firstChild.focus();
    }

    if (mode === 'learn') {
      body.querySelector('.ss-choices').addEventListener('click', function (event) {
        if (event.target.dataset.word) judge(event.target.dataset.word);
      });
    } else {
      $('ss-check').addEventListener('click', function () { judge($('ss-answer').value); });
      $('ss-answer').addEventListener('keydown', function (event) {
        if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); judge($('ss-answer').value); }
      });
      $('ss-keys').addEventListener('click', function (event) {
        var key = event.target.closest('.ss-key');
        var field = $('ss-answer');
        if (!key || field.disabled) return;
        field.setRangeText(key.textContent, field.selectionStart, field.selectionEnd, 'end');
        field.focus();
      });
      $('ss-answer').focus();
    }
  }

  function finishDrill() {
    var drill = state.drill;
    var missed = Object.keys(drill.missed).map(byId).filter(Boolean);
    if (state.store) {
      state.store.recordSession({ kind: drill.mode, startedAt: drill.startedAt, durationMs: Date.now() - drill.startedAt,
        total: drill.total, correct: drill.first, meta: { lang: state.lang, mode: drill.mode } });
    }
    $('ss-stage-progress').textContent = t('finished');
    $('ss-stage-body').innerHTML = '<p class="ss-card-def ss-clue">' + t('first') + ' ' + drill.first + ' / ' + drill.total + '</p>' +
      '<div class="ss-actions"><button type="button" class="ss-btn is-primary" id="ss-redo">' + t('redo') + '</button>' +
      (missed.length ? '<button type="button" class="ss-btn" id="ss-review-mistakes">' +
        escapeHtml(t('reviewMistakes')) + ' (' + missed.length + ')</button>' : '') +
      '</div>';
    $('ss-redo').addEventListener('click', function () { startDrill(drill.mode); });
    if (missed.length) $('ss-review-mistakes').addEventListener('click', function () {
      state.chosen = missed.map(function (entry) { return entry.id; });
      state.loadedSet = null;
      render();
      startDrill(drill.mode);
    });
    renderQuickStatus();
  }

  /* ---------- import and share ---------- */

  function importPasted() {
    var raw = $('ss-paste').value;
    var tokens = raw.split(/[\n,;\t]+/).map(function (token) { return token.trim(); }).filter(Boolean);
    var importNote = $('ss-import-note');
    if (!tokens.length) {
      importNote.textContent = 'Paste a few words first.';
      return;
    }
    var byLoose = {};
    state.entries.forEach(function (entry) {
      var key = looseKey(entry.word);
      (byLoose[key] = byLoose[key] || []).push(entry);
    });

    var added = [];
    var ambiguous = [];
    var missing = [];
    tokens.forEach(function (token) {
      var matches = byLoose[looseKey(token)] || [];
      if (matches.length === 1) {
        if (state.chosen.indexOf(matches[0].id) < 0) {
          state.chosen.push(matches[0].id);
          added.push(matches[0].word);
        }
      } else if (matches.length > 1) {
        ambiguous.push(token);
      } else {
        missing.push(token);
      }
    });
    render();
    state.statusIds = state.chosen.slice();
    renderQuickStatus();
    var message = added.length ? 'Added ' + added.length + ': ' + added.join(', ') + '.' : 'Nothing new to add.';
    if (ambiguous.length) message += ' More than one entry matches: ' + ambiguous.join(', ') + '.';
    if (missing.length) message += ' Not in this language: ' + missing.join(', ') + '.';
    importNote.textContent = message;
  }

  function shareLink() {
    var shareNote = $('ss-share-note');
    var field = $('ss-share-url');
    var entries = state.chosen.map(byId).filter(Boolean);
    if (!entries.length) {
      shareNote.textContent = 'Choose at least one word first.';
      show(shareNote);
      hide(field);
      return;
    }
    if (entries.length > SHARE_LIMIT) {
      shareNote.textContent = 'A link carries up to ' + SHARE_LIMIT + ' words; this set has ' + entries.length + '.';
      show(shareNote);
      hide(field);
      return;
    }
    var words = entries.map(function (entry) { return encodeURIComponent(entry.word); }).join(',');
    var url = window.location.origin + window.location.pathname + '?lang=' + encodeURIComponent(state.lang) + '&words=' + words;
    field.value = url;
    show(field);
    $('ss-share-note').textContent = 'Saved sets live in this browser; the link carries the words instead.';
    show(shareNote);
    field.focus();
    field.select();
  }

  function openSharedWords() {
    var params = new URLSearchParams(window.location.search);
    var words = (params.get('words') || '').split(',').map(function (word) { return word.trim(); }).filter(Boolean);
    if (!words.length) return;
    var byLoose = {};
    state.entries.forEach(function (entry) {
      var key = looseKey(entry.word);
      (byLoose[key] = byLoose[key] || []).push(entry);
    });
    var resolved = [];
    words.forEach(function (word) {
      var matches = byLoose[looseKey(decodeURIComponent(word))] || [];
      if (matches.length === 1) resolved.push(matches[0].id);
    });
    state.chosen = resolved;
    state.statusIds = resolved.slice();
    state.loadedSet = null;
    render();
    renderQuickStatus();
    note(resolved.length === words.length
      ? 'Loaded ' + resolved.length + ' words from the link.'
      : 'Loaded ' + resolved.length + ' of ' + words.length + ' words from the link; the rest are not in this language.');
  }

  /* ---------- boot ---------- */

  function lastLanguage() {
    try {
      return window.localStorage.getItem('cosy_study_lang');
    } catch (error) {
      return null;
    }
  }

  function rememberLanguage(code) {
    try {
      window.localStorage.setItem('cosy_study_lang', code);
    } catch (error) {
      /* a browser that refuses storage still studies */
    }
  }

  function populateLanguages() {
    var select = $('ss-lang');
    select.innerHTML = state.languages.map(function (language) {
      return '<option value="' + escapeHtml(language.code) + '">' +
        escapeHtml(LANG_NAMES[language.code] || language.code) + ' · ' + language.entries + '</option>';
    }).join('');
  }

  function bind() {
    $('ss-q-lang').addEventListener('change', function (event) {
      $('ss-lang').value = event.target.value;
      $('ss-lang').dispatchEvent(new Event('change'));
    });
    $('ss-q-level').addEventListener('change', function (event) {
      state.statusIds = [];
      quick.level = event.target.value;
      quick.deck = 'all';
      quick.search = '';
      renderQuick();
    });
    $('ss-theme-search').addEventListener('input', function (event) {
      state.statusIds = [];
      quick.search = event.target.value;
      renderThemeBrowser();
    });
    $('ss-theme-list').addEventListener('click', function (event) {
      var button = event.target.closest('.ss-theme');
      if (!button) return;
      state.statusIds = [];
      quick.theme = button.dataset.theme;
      quick.deck = 'all';
      quick.autoTheme = false;
      renderThemeBrowser();
    });
    $('ss-theme-panel').addEventListener('click', function (event) {
      var button = event.target.closest('.ss-deck');
      if (!button) return;
      state.statusIds = [];
      quick.deck = button.dataset.deck;
      renderThemeBrowser();
    });
    $('ss-q-modes').addEventListener('click', function (event) {
      var button = event.target.closest('button');
      if (button) startQuick(button.dataset.quick);
    });
    if ($('ss-voice')) $('ss-voice').addEventListener('change', function (event) {
      speech.chosen[state.lang] = event.target.value;
      saveVoiceChoice();
      var sample = state.chosen.length ? byId(state.chosen[0]) : (quick.ids.length ? byId(quick.ids[0]) : null);
      if (sample) speak(sample.word);
    });

    $('ss-lang').addEventListener('change', function (event) {
      state.chosen = [];
      state.statusIds = [];
      state.loadedSet = null;
      $('ss-name').value = '';
      loadLanguage(event.target.value);
    });

    $('ss-levels').addEventListener('click', function (event) {
      var button = event.target.closest('.ss-level');
      if (!button) return;
      var level = button.dataset.level;
      if (state.levels.has(level)) state.levels.delete(level);
      else state.levels.add(level);
      render();
    });

    $('ss-theme').addEventListener('change', function (event) {
      state.theme = event.target.value;
      state.sub = '';
      render();
    });
    $('ss-sub').addEventListener('change', function (event) {
      state.sub = event.target.value;
      render();
    });
    $('ss-pos').addEventListener('change', function (event) {
      state.pos = event.target.value;
      render();
    });
    $('ss-search').addEventListener('input', function (event) {
      state.query = event.target.value;
      render();
    });

    $('ss-list').addEventListener('change', function (event) {
      var id = event.target.dataset.id;
      if (!id) return;
      if (event.target.checked) {
        if (state.chosen.indexOf(id) < 0) state.chosen.push(id);
      } else {
        state.chosen = state.chosen.filter(function (entryId) { return entryId !== id; });
      }
      state.statusIds = state.chosen.slice();
      renderChosen();
      renderQuickStatus();
    });

    $('ss-chosen').addEventListener('click', function (event) {
      var id = event.target.dataset.id;
      if (!id) return;
      state.chosen = state.chosen.filter(function (entryId) { return entryId !== id; });
      state.statusIds = state.chosen.slice();
      render();
      renderQuickStatus();
    });

    $('ss-add-all').addEventListener('click', function () {
      var added = addIds(state.filtered.map(function (entry) { return entry.id; }));
      state.statusIds = state.chosen.slice();
      renderQuickStatus();
      note(added ? 'Added ' + added + ' words from this filter.' : 'Every word in this filter is already in the set.');
    });

    $('ss-clear').addEventListener('click', function () {
      state.chosen = [];
      state.statusIds = [];
      state.loadedSet = null;
      render();
      renderQuickStatus();
      note('Set cleared.');
    });

    $('ss-save').addEventListener('click', saveCurrentSet);
    $('ss-share').addEventListener('click', shareLink);
    $('ss-import').addEventListener('click', importPasted);

    $('ss-saved').addEventListener('click', function (event) {
      var open = event.target.dataset.set;
      if (open) {
        openSet(open);
        return;
      }
      var forget = event.target.dataset.forget;
      if (forget) forgetSet(forget);
    });

    Array.prototype.forEach.call(document.querySelectorAll('.ss-mode'), function (button) {
      button.addEventListener('click', function () {
        if (!state.chosen.length) {
          note('Choose at least one word first.');
          return;
        }
        state.statusIds = state.chosen.slice();
        renderQuickStatus();
        var mode = button.dataset.mode;
        if (mode === 'browse') startList();
        else if (mode === 'flash') startFlash();
        else if (mode === 'learn') startDrill('learn');
        else if (mode === 'write') startDrill('write');
        else if (mode === 'cloze') startDrill('cloze');
        else if (mode === 'mixed') startDrill('mixed');
        else if (mode === 'spell') startSpell();
        else if (mode === 'unscramble') startUnscramble();
        else startMatch('def');
      });
    });
  }

  function boot() {
    if (!window.COSYStudy || !window.COSYStudy.store || !window.COSYStudy.scheduler) {
      return fail('The practice kit did not load.');
    }
    state.store = window.COSYStudy.store.createStudyStore({ autoSyncMs: -1 });
    state.sets = readSets();
    renderSets();
    bind();
    loadVoiceChoice();
    loadOpenMoji();
    if (speech.supported) {
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
      window.setTimeout(loadVoices, 250);
    }

    getJson(repoUrl('stats.json'))
      .then(function (stats) {
        state.languages = (stats.languages || [])
          .filter(function (language) { return language.entries > 0 && LANG_NAMES[language.code]; })
          .map(function (language) { return { code: language.code, entries: language.entries }; });
        if (!state.languages.length) throw new Error('stats.json lists no language');
        populateLanguages();
        var params = new URLSearchParams(window.location.search);
        var available = state.languages.map(function (language) { return language.code; });
        var wanted = params.get('lang') || lastLanguage() || String(navigator.language || '').slice(0, 2);
        var start = available.indexOf(wanted) >= 0 ? wanted : 'en';
        if (available.indexOf(start) < 0) start = available[0];
        $('ss-lang').value = start;
        return loadLanguage(start, openSharedWords);
      })
      .catch(function (error) {
        fail('The language list could not be loaded. ' + error.message);
      });
  }

  boot();
})();
