/*
 * Study Sets
 * ----------
 * A study set is a list of dictionary entry ids. The catalogue filters help a
 * reader reach the words; the set itself is the list they ticked or pasted, so
 * it survives dictionary edits and travels in a link.
 *
 * Everything is read from vocabulary/<lang>/search-index.json, the same file the
 * dictionary page searches. Flashcard grades go to COSYpractice's study store
 * under <entry id>#vocab:recognize, the item id Word Lab already uses.
 */
(function () {
  'use strict';

  var LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var SETS_KEY = 'cosy_sets_v1';
  var MATCH_PAIRS = 6;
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
    sets: [],
    loadedSet: null,
    store: null,
    flash: null,
    match: null,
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

  function repoUrl(path) { return '../../' + path; }

  function getJson(url) {
    return fetch(url, { credentials: 'same-origin' }).then(function (response) {
      if (!response.ok) throw new Error(url + ' answered ' + response.status);
      return response.json();
    });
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
        render();
      });
      return;
    }
    state.chosen = set.ids.filter(function (entryId) { return byId(entryId); });
    render();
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
      return '<option value="' + escapeHtml(theme) + '"' + selected + '>' + escapeHtml(theme.replace(/_/g, ' ')) + '</option>';
    }).join('');

    var subs = uniqueSorted(levelsInUse
      .filter(function (entry) { return !state.theme || entry.theme === state.theme; })
      .map(function (entry) { return entry.sub; }));
    if (subs.indexOf(state.sub) < 0) state.sub = '';
    $('ss-sub').innerHTML = '<option value="">All sub-themes</option>' + subs.map(function (sub) {
      var selected = sub === state.sub ? ' selected' : '';
      return '<option value="' + escapeHtml(sub) + '"' + selected + '>' + escapeHtml(sub.replace(/_/g, ' ')) + '</option>';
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
      state.theme ? state.theme.replace(/_/g, ' ') : 'all themes',
      state.sub ? state.sub.replace(/_/g, ' ') : 'all sub-themes',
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
          renderCatalog(null);
          return;
        }
        return getJson(repoUrl('shared/data/study-sets/' + category.languages[code].file)).then(function (data) {
          if (token !== state.loadToken) return;
          state.decks = data;
          renderCatalog(data);
          renderQuick();
        });
      })
      .catch(function () {
        if (token !== state.loadToken) return;
        renderCatalog(null);
      });
  }

  function renderCatalog(data) {
    show($('ss-catalog'));
    var body = $('ss-catalog-body');
    var note = $('ss-catalog-note');
    if (!data) {
      note.textContent = '';
      body.innerHTML = '<p class="ss-empty">No published sets for ' +
        escapeHtml(LANG_NAMES[state.lang] || state.lang) + ' yet. Build your own below.</p>';
      return;
    }
    note.textContent = 'A category is a group of vocabulary; a set is a slice of it. Load one, then study it.';
    body.innerHTML = data.categories.map(function (category) {
      var sets = category.sets || [];
      return '<div class="ss-category">' +
        '<h3 class="ss-category-title">' + escapeHtml(category.label) +
        '<small>' + category.entries + ' words · ' + sets.length + ' sets</small></h3>' +
        '<div class="ss-setcards">' + sets.map(function (set) {
          return '<button type="button" class="ss-setcard" data-category="' + escapeHtml(category.label) +
            '" data-set="' + escapeHtml(set.id) + '"><b>' + escapeHtml(set.label) + '</b>' +
            '<i>' + set.count + (set.count === 1 ? ' word' : ' words') + '</i></button>';
        }).join('') + '</div></div>';
    }).join('');

    body.onclick = function (event) {
      var button = event.target.closest('.ss-setcard');
      if (!button) return;
      var category = data.categories.find(function (candidate) {
        return candidate.label === button.dataset.category;
      });
      if (!category) return;
      var set = (category.sets || []).find(function (candidate) {
        return candidate.id === button.dataset.set;
      });
      if (set) applyCatalogSet(category.label, set);
    };
  }

  function applyCatalogSet(categoryLabel, set) {
    var ids = set.ids.filter(function (id) { return byId(id); });
    var missing = set.ids.length - ids.length;
    state.chosen = ids;
    state.loadedSet = null;
    $('ss-name').value = (LANG_NAMES[state.lang] || state.lang) + ' · ' + categoryLabel + ' ' + set.label;
    render();
    note('Loaded “' + set.label + '”: ' + ids.length + (ids.length === 1 ? ' word' : ' words') +
      (missing ? ' (' + missing + ' not in this language)' : '') + '.');
    $('ss-builder').scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    state.flash = { queue: shuffle(entries), index: 0, flipped: false, correct: 0, startedAt: Date.now() };
    $('ss-stage-mode').textContent = t('flash');
    drawFlash();
    openStage();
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
      face = (entry.emoji ? '<div class="ss-glyph">' + escapeHtml(entry.emoji) + '</div>' : '') +
        '<div class="ss-head">' + escapeHtml(entry.word) + '</div>' +
        (entry.tr ? '<div class="ss-ipa">' + escapeHtml(entry.tr) + '</div>' : '') +
        '<div class="ss-gram">' + escapeHtml(grammarLine(entry)) + '</div>';
    }
    $('ss-stage-body').innerHTML =
      '<div class="ss-card" id="ss-card" tabindex="0" role="button" aria-label="Turn the card over">' + face + '</div>' +
      '<div class="ss-actions">' +
      '<button type="button" class="ss-btn" id="ss-flip">' + t('turn') + '</button>' +
      '<button type="button" class="ss-btn" id="ss-again">' + t('again') + '</button>' +
      '<button type="button" class="ss-btn is-primary" id="ss-good">' + t('good') + '</button>' +
      '</div>' +
      '';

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
    $('ss-again').addEventListener('click', function () { gradeFlash('again'); });
    $('ss-good').addEventListener('click', function () { gradeFlash('good'); });
  }

  function gradeFlash(grade) {
    var flash = state.flash;
    var entry = flash.queue[flash.index];
    if (!entry) return;
    if (grade === 'good') flash.correct += 1;
    if (state.store) {
      state.store.grade({
        id: entry.id + '#vocab:recognize',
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
      '<p class="ss-card-def" style="text-align:center">' + flash.correct + ' of ' + total + ' marked good.</p>' +
      '<div class="ss-actions">' +
      '<button type="button" class="ss-btn is-primary" id="ss-restart">Study again</button>' +
      '<button type="button" class="ss-btn" id="ss-to-list">Read the set</button>' +
      '</div>';
    $('ss-restart').addEventListener('click', startFlash);
    $('ss-to-list').addEventListener('click', startList);
  }

  function matchPairs(entries) {
    var seen = {};
    var pairs = [];
    entries.forEach(function (entry) {
      if (!entry.def || seen[entry.def]) return;
      seen[entry.def] = true;
      pairs.push(entry);
    });
    return shuffle(pairs).slice(0, MATCH_PAIRS);
  }

  function startMatch() {
    var entries = state.chosen.map(byId).filter(Boolean);
    var pairs = matchPairs(entries);
    if (pairs.length < 2) {
      $('ss-stage-mode').textContent = 'Match';
      $('ss-stage-progress').textContent = '';
      $('ss-stage-body').innerHTML = '<p class="ss-empty">A matching game needs at least two words with different definitions.</p>';
      openStage();
      return;
    }
    var tiles = [];
    pairs.forEach(function (entry) {
      tiles.push({ id: entry.id, kind: 'word', text: entry.word });
      tiles.push({ id: entry.id, kind: 'def', text: entry.def });
    });
    state.match = { tiles: shuffle(tiles), selected: null, matched: 0, total: pairs.length, startedAt: Date.now(), done: false };
    $('ss-stage-mode').textContent = 'Match';
    drawMatch();
    openStage();
  }

  function drawMatch() {
    var match = state.match;
    $('ss-stage-progress').textContent = match.matched + ' / ' + match.total + ' pairs';
    $('ss-stage-body').innerHTML =
      '<div class="ss-match" id="ss-match">' + match.tiles.map(function (tile, index) {
        var classes = 'ss-tile';
        if (match.selected === index) classes += ' is-selected';
        if (tile.done) classes += ' is-done';
        return '<button type="button" class="' + classes + '" data-index="' + index + '">' + escapeHtml(tile.text) + '</button>';
      }).join('') + '</div>' +
      '<p class="ss-status" style="text-align:center" id="ss-match-note">Tap a word, then its meaning.</p>';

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
    if (first.id === tile.id && first.kind !== tile.kind) {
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
    window.setTimeout(drawMatch, 420);
  }

  function finishMatch() {
    var match = state.match;
    match.done = true;
    var seconds = Math.round((Date.now() - match.startedAt) / 100) / 10;
    var best = false;
    if (state.store) {
      best = state.store.putBest('match:' + state.lang, seconds, true);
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
      '<p class="ss-card-def" style="text-align:center">' + seconds.toFixed(1) + ' seconds' +
      (best ? ' — your fastest run in this language.' : '.') + '</p>' +
      '<div class="ss-actions"><button type="button" class="ss-btn is-primary" id="ss-rematch">Play again</button>' +
      '<button type="button" class="ss-btn" id="ss-to-flash">Use flashcards</button></div>';
    $('ss-rematch').addEventListener('click', startMatch);
    $('ss-to-flash').addEventListener('click', startFlash);
  }

  /* ---------- quick practice: language → level → theme → deck ---------- */

  var quick = { level: '', theme: '', deck: '' };

  /* Practice wording in the language being practised. Languages without a
     reviewed row fall back to English. */
  var SET_NAMES = { 'numbers:math': 'math', 'numbers:all': 'allNumbers', 'numbers:large': 'large',
    'numbers:ordinal': 'ordinals', 'numbers:quantities': 'quantities' };
  var UI_KEYS = 'title lang level theme deck flash learn write match browse all math allNumbers left finished check next correct accents answer first redo turn again good large ordinals quantities'.split(' ');
  var UI = {
    en: 'Practise a deck|Language|Level|Theme|Deck|Flashcards|Learn|Write|Match|Word list|All words|Mathematics|All numbers|left|finished|Check|Next|Correct:|Check the accents:|The answer is|right first time:|Practise again|Turn over|Again|Good|Large numbers|Ordinal numbers|Quantities',
    fr: 'S’entraîner|Langue|Niveau|Thème|Série|Cartes|Apprendre|Écrire|Associer|Liste de mots|Tous les mots|Mathématiques|Tous les nombres|à faire|terminé|Vérifier|Suivant|Bravo :|Attention aux accents :|La réponse est|réussis du premier coup :|Recommencer|Retourner|À revoir|Je sais|Grands nombres|Nombres ordinaux|Quantités',
    es: 'Practicar|Idioma|Nivel|Tema|Mazo|Tarjetas|Aprender|Escribir|Relacionar|Lista de palabras|Todas las palabras|Matemáticas|Todos los números|pendientes|terminado|Comprobar|Siguiente|Correcto:|Revisa las tildes:|La respuesta es|aciertos a la primera:|Practicar otra vez|Dar la vuelta|Repetir|Bien|Números grandes|Números ordinales|Cantidades',
    it: 'Esercitati|Lingua|Livello|Tema|Mazzo|Schede|Impara|Scrivi|Abbina|Elenco di parole|Tutte le parole|Matematica|Tutti i numeri|da fare|finito|Controlla|Avanti|Giusto:|Controlla gli accenti:|La risposta è|giuste al primo tentativo:|Ricomincia|Gira|Ripeti|Bene|Numeri grandi|Numeri ordinali|Quantità',
    de: 'Üben|Sprache|Niveau|Thema|Kartenset|Karteikarten|Lernen|Schreiben|Zuordnen|Wortliste|Alle Wörter|Mathematik|Alle Zahlen|übrig|fertig|Prüfen|Weiter|Richtig:|Achte auf die Sonderzeichen:|Die Antwort ist|beim ersten Versuch richtig:|Noch einmal üben|Umdrehen|Nochmal|Gut|Große Zahlen|Ordnungszahlen|Mengenangaben',
    pt: 'Praticar|Língua|Nível|Tema|Baralho|Cartões|Aprender|Escrever|Associar|Lista de palavras|Todas as palavras|Matemática|Todos os números|por fazer|concluído|Verificar|Seguinte|Certo:|Atenção aos acentos:|A resposta é|certas à primeira:|Praticar outra vez|Virar|Repetir|Bom|Números grandes|Números ordinais|Quantidades',
    ru: 'Тренировка|Язык|Уровень|Тема|Набор|Карточки|Учить|Писать|Пары|Список слов|Все слова|Математика|Все числа|осталось|готово|Проверить|Дальше|Верно:|Проверьте буквы:|Правильный ответ:|с первой попытки:|Ещё раз|Перевернуть|Повторить|Знаю|Большие числа|Порядковые числительные|Количество',
    el: 'Εξάσκηση|Γλώσσα|Επίπεδο|Θέμα|Σετ|Κάρτες|Μάθηση|Γραφή|Αντιστοίχιση|Λίστα λέξεων|Όλες οι λέξεις|Μαθηματικά|Όλοι οι αριθμοί|απομένουν|τέλος|Έλεγχος|Επόμενο|Σωστά:|Πρόσεξε τους τόνους:|Η απάντηση είναι|σωστά με την πρώτη:|Ξανά από την αρχή|Γύρισμα|Πάλι|Καλά|Μεγάλοι αριθμοί|Τακτικοί αριθμοί|Ποσότητες'
  };

  function t(key) {
    return (UI[state.lang] || UI.en).split('|')[UI_KEYS.indexOf(key)];
  }

  /* Theme names come from the dictionary pages' own translations. */
  var labels = null;
  import('../../shared/dictionary-ui.js').then(function (module) {
    labels = module;
    if (state.entries.length) renderQuick();
  }).catch(function () { /* raw theme keys still work */ });

  function themeName(value) { return labels ? labels.formatThemeLabel(value, state.lang) : pretty(value); }
  function subName(value) { return labels ? labels.formatSubThemeLabel(value, state.lang) : pretty(value); }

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

  function quickDecks(pool) {
    var all = { value: 'all', label: t('all') + ' (' + pool.length + ')', ids: pool.map(function (e) { return e.id; }) };
    var curated = [];
    ((state.decks && state.decks.categories) || []).forEach(function (category) {
      var first = category.sets[0] && byId(category.sets[0].ids[0]);
      if (!first || first.theme !== quick.theme) return;
      category.sets.forEach(function (set) {
        /* a set with its own level keeps every word, whatever each entry's level */
        var ids = set.ids.filter(function (id) {
          var e = byId(id);
          return e && (set.level ? set.level === quick.level : e.level === quick.level);
        });
        if (ids.length) curated.push({ value: set.id, label: (SET_NAMES[set.id] ? t(SET_NAMES[set.id]) : set.label) + ' (' + ids.length + ')', ids: ids });
      });
    });
    if (curated.length) return [all].concat(curated);
    return [all].concat(uniqueSorted(pool.map(function (e) { return e.sub; })).map(function (name) {
      var ids = pool.filter(function (e) { return e.sub === name; }).map(function (e) { return e.id; });
      return { value: 'sub:' + name, label: subName(name) + ' (' + ids.length + ')', ids: ids };
    }));
  }

  function renderQuick() {
    var shown = UI[state.lang] ? state.lang : 'en';
    $('ss-quick').lang = shown;
    $('ss-stage').lang = shown;
    $('ss-quick-title').textContent = t('title');
    ['lang', 'level', 'theme', 'deck'].forEach(function (key) { $('ss-q-' + key).previousElementSibling.textContent = t(key); });
    Array.prototype.forEach.call($('ss-q-modes').children, function (node) { node.textContent = t(node.dataset.quick); });
    $('ss-q-lang').innerHTML = $('ss-lang').innerHTML;
    $('ss-q-lang').value = state.lang;
    quick.level = fillSelect('ss-q-level', (state.levelChoices || []).map(function (l) {
      return { value: l, label: l };
    }), quick.level);
    var atLevel = state.entries.filter(function (e) { return e.level === quick.level; });
    quick.theme = fillSelect('ss-q-theme', uniqueSorted(atLevel.map(function (e) { return e.theme; })).map(function (theme) {
      return { value: theme, label: themeName(theme) };
    }), quick.theme);
    var decks = quickDecks(atLevel.filter(function (e) { return e.theme === quick.theme; }));
    quick.deck = fillSelect('ss-q-deck', decks, quick.deck);
    quick.ids = (decks.find(function (d) { return d.value === quick.deck; }) || { ids: [] }).ids;
  }

  function startQuick(mode) {
    if (!quick.ids.length) return;
    state.chosen = quick.ids.slice();
    state.loadedSet = null;
    render();
    ({ flash: startFlash, learn: function () { startDrill('learn'); }, write: function () { startDrill('write'); },
      match: startMatch, browse: startList })[mode]();
  }

  /* ---------- learn (choose) and write (type) ---------- */

  function clueFor(entry) {
    var safe = entry.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var clue = entry.def.replace(new RegExp('(^|[^\\p{L}])' + safe + '(?![\\p{L}])', 'giu'), '$1___');
    return (entry.emoji ? entry.emoji + ' ' : '') + clue;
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

  function startDrill(mode) {
    var entries = state.chosen.map(byId).filter(function (e) { return e && e.def; });
    if (!entries.length) return;
    state.drill = { mode: mode, all: entries, queue: shuffle(entries), total: entries.length, first: 0, missed: {}, startedAt: Date.now() };
    $('ss-stage-mode').textContent = t(mode);
    drawDrill();
    openStage();
  }

  function drawDrill() {
    var drill = state.drill;
    var entry = drill.queue[0];
    var body = $('ss-stage-body');
    if (!entry) return finishDrill();
    $('ss-stage-progress').textContent = t('left') + ': ' + drill.queue.length;
    var answer;
    if (drill.mode === 'learn') {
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
      answer = '<div class="ss-write"><input id="ss-answer" type="text" lang="' + state.lang + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + t('write') + '" />' +
        '<button type="button" class="ss-btn is-primary" id="ss-check">' + t('check') + '</button></div>' +
        '<div class="ss-keys" id="ss-keys">' + extraLetters().map(function (c) {
          return '<button type="button" class="ss-key">' + escapeHtml(c) + '</button>';
        }).join('') + '</div>';
    }
    body.innerHTML = '<p class="ss-card-def ss-clue">' + escapeHtml(clueFor(entry)) + '</p>' + answer +
      '<p class="ss-feedback" id="ss-feedback" role="status"></p><div class="ss-actions" id="ss-next"></div>';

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
      /* only recognition is graded: recall has no facet in the shared store yet */
      if (drill.mode === 'learn' && state.store) {
        state.store.grade({ id: entry.id + '#vocab:recognize', lang: state.lang, level: entry.level, kind: 'vocabulary', theme: entry.theme }, right ? 'good' : 'again');
      }
      var accent = !right && plainKey(given) === plainKey(entry.word);
      $('ss-feedback').textContent = t(right ? 'correct' : accent ? 'accents' : 'answer') + ' ' + entry.word;
      Array.prototype.forEach.call(body.querySelectorAll('.ss-choices button, #ss-check, #ss-answer, .ss-key'), function (n) { n.disabled = true; });
      $('ss-next').innerHTML = '<button type="button" class="ss-btn is-primary">' + t('next') + '</button>';
      $('ss-next').firstChild.addEventListener('click', drawDrill);
      $('ss-next').firstChild.focus();
    }

    if (drill.mode === 'learn') {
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
    if (state.store) {
      state.store.recordSession({ kind: drill.mode, startedAt: drill.startedAt, durationMs: Date.now() - drill.startedAt,
        total: drill.total, correct: drill.first, meta: { lang: state.lang, mode: drill.mode } });
    }
    $('ss-stage-progress').textContent = t('finished');
    $('ss-stage-body').innerHTML = '<p class="ss-card-def ss-clue">' + t('first') + ' ' + drill.first + ' / ' + drill.total + '</p>' +
      '<div class="ss-actions"><button type="button" class="ss-btn is-primary" id="ss-redo">' + t('redo') + '</button></div>';
    $('ss-redo').addEventListener('click', function () { startDrill(drill.mode); });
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
    render();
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
    ['level', 'theme', 'deck'].forEach(function (key) {
      $('ss-q-' + key).addEventListener('change', function (event) {
        quick[key] = event.target.value;
        renderQuick();
      });
    });
    $('ss-q-modes').addEventListener('click', function (event) {
      var button = event.target.closest('button');
      if (button) startQuick(button.dataset.quick);
    });

    $('ss-lang').addEventListener('change', function (event) {
      state.chosen = [];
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
      renderChosen();
    });

    $('ss-chosen').addEventListener('click', function (event) {
      var id = event.target.dataset.id;
      if (!id) return;
      state.chosen = state.chosen.filter(function (entryId) { return entryId !== id; });
      render();
    });

    $('ss-add-all').addEventListener('click', function () {
      var added = addIds(state.filtered.map(function (entry) { return entry.id; }));
      note(added ? 'Added ' + added + ' words from this filter.' : 'Every word in this filter is already in the set.');
    });

    $('ss-clear').addEventListener('click', function () {
      state.chosen = [];
      state.loadedSet = null;
      render();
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
        var mode = button.dataset.mode;
        if (mode === 'browse') startList();
        else if (mode === 'flash') startFlash();
        else startMatch();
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
