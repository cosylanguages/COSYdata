/**
 * Word Lab: generated word drills.
 *
 * Reads the generated item feed, runs a short set and grades every answer into
 * COSYpractice's study store (cosy_study_v1). The item id is the vocabulary entry
 * id plus the facet, so the same word is scheduled the same way everywhere.
 */
(function () {
  'use strict';

  var SESSION_SIZE = 10;
  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  var LANGUAGES = {
    en: 'English', fr: 'French', it: 'Italian', ru: 'Russian', el: 'Greek',
    de: 'German', es: 'Spanish', pt: 'Portuguese', hy: 'Armenian', ka: 'Georgian',
    tt: 'Tatar', ba: 'Bashkir', cv: 'Chuvash', br: 'Breton'
  };

  var FACETS = {
    'word.gender': { label: 'Gender', kind: 'grammar', theme: 'gender' },
    'word.number': { label: 'Number', kind: 'grammar', theme: 'number' },
    'word.plural': { label: 'Plural', kind: 'grammar', theme: 'plural' },
    'word.agreement': { label: 'Agreement', kind: 'grammar', theme: 'agreement' },
    'word.article.definite': { label: 'Definite article', kind: 'grammar', theme: 'article.definite' },
    'word.article.indefinite': { label: 'Indefinite article', kind: 'grammar', theme: 'article.indefinite' },
    'word.article.partitive': { label: 'Partitive article', kind: 'grammar', theme: 'article.partitive' },
    'word.vocab.recognize': { label: 'Vocabulary', kind: 'vocab', theme: 'vocab.recognize' },
    'word.vocab.recall': { label: 'Recall', kind: 'vocab', theme: 'vocab.recall' }
  };

  var state = {
    lang: 'fr',
    level: 'A1',
    facet: 'word.gender',
    index: null,
    indexDir: '',
    items: [],
    cards: [],
    queue: [],
    position: 0,
    correct: 0,
    answered: false,
    store: null,
    manifest: null,
    available: []
  };

  var loadToken = 0;

  function $(id) { return document.getElementById(id); }

  function facetInfo() {
    return FACETS[state.facet] || { label: 'Practice', kind: 'grammar', theme: 'practice' };
  }

  var REPO_ROOT = new URL("../../", window.location.href);

  function repoUrl(path) {
    return new URL(path, REPO_ROOT).href;
  }

  function show(node) { node.hidden = false; }
  function hide(node) { node.hidden = true; }

  function fail(message) {
    var error = $('wl-error');
    error.textContent = message;
    show(error);
    $('wl-status').hidden = true;
    $('wl-start').disabled = true;
  }

  async function getJson(url) {
    var response = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('HTTP ' + response.status + ' for ' + url);
    return response.json();
  }

  function shuffle(list) {
    for (var i = list.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var value = list[i];
      list[i] = list[j];
      list[j] = value;
    }
    return list;
  }

  function isTyping(item) {
    return item.format === 'type' || item.format === 'blank';
  }

  function answerKey(value) {
    return String(value).normalize('NFC').toLocaleLowerCase(state.lang)
      .replace(/[’ʼ]/g, "'").replace(/\s+/g, ' ').trim();
  }

  function setMeta(stimulus) {
    var meta = $('wl-meta');
    meta.replaceChildren();
    if (stimulus.emoji) {
      var emoji = document.createElement('span');
      emoji.className = 'wl-emoji';
      emoji.textContent = stimulus.emoji;
      meta.append(emoji);
    }
    if (stimulus.transcription) {
      var ipa = document.createElement('span');
      ipa.className = 'wl-ipa';
      ipa.textContent = stimulus.transcription;
      meta.append(ipa);
    }
    if (stimulus.definition && state.facet !== 'word.agreement') {
      var definition = document.createElement('span');
      definition.className = 'wl-definition';
      definition.textContent = stimulus.definition;
      meta.append(definition);
    }
  }

  function setOptions(item) {
    var options = $('wl-options');
    options.replaceChildren();
    options.classList.toggle('is-long', state.facet === 'word.vocab.recognize');
    options.classList.toggle('is-type', isTyping(item));
    if (isTyping(item)) {
      var input = document.createElement('input');
      input.type = 'text';
      input.id = 'wl-answer';
      input.className = 'wl-answer';
      input.autocomplete = 'off';
      input.autocapitalize = 'off';
      input.spellcheck = false;
      input.lang = item.lang;
      input.placeholder = 'Type the word';
      input.setAttribute('aria-label', 'Type the word');
      var check = document.createElement('button');
      check.type = 'button';
      check.id = 'wl-check';
      check.className = 'wl-btn';
      check.textContent = 'Check';
      check.addEventListener('click', function () { answer(input.value); });
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' && !event.isComposing) {
          event.preventDefault();
          answer(input.value);
        }
      });
      options.append(input, check);
      return;
    }
    item.options.forEach(function (option) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'wl-option';
      button.dataset.value = option.value;
      button.textContent = option.label;
      button.addEventListener('click', function () { answer(option.value); });
      options.append(button);
    });
  }

  function updateScore() {
    $('wl-score').textContent = state.correct + ' correct';
  }

  function renderQuestion(focus) {
    if (state.position >= state.queue.length) return finish();
    var item = state.queue[state.position];
    state.answered = false;

    $('wl-count').textContent = (state.position + 1) + ' / ' + state.queue.length;
    var percent = Math.round((state.position / state.queue.length) * 100);
    $('wl-fill').style.width = percent + '%';
    var track = $('wl-track');
    track.setAttribute('aria-valuenow', String(percent));
    track.setAttribute('aria-valuetext', 'Question ' + (state.position + 1) + ' of ' + state.queue.length);
    updateScore();

    $('wl-instruction').textContent = item.prompt || 'Choose the answer';
    $('wl-question').classList.toggle('is-clue', isTyping(item));
    $('wl-question').textContent = item.stimulus.text;
    setMeta(item.stimulus);
    setOptions(item);

    var feedback = $('wl-feedback');
    feedback.hidden = true;
    feedback.className = 'wl-feedback';
    feedback.textContent = '';

    var next = $('wl-next');
    next.hidden = true;

    var link = $('wl-entry-link');
    link.href = item.links && item.links.entry ? repoUrl(item.links.entry) : '../../index.html';
    link.textContent = 'Open the dictionary entry';

    var toolLink = $('wl-tool-link');
    toolLink.hidden = !(item.links && item.links.tool);
    if (!toolLink.hidden) toolLink.href = item.links.tool;

    if (focus) {
      var target = $('wl-options').querySelector('input, button');
      if (target) target.focus();
    }
  }

  function answer(value) {
    if (state.answered) return;
    var item = state.queue[state.position];
    var typing = isTyping(item);
    if (typing && !String(value || '').trim()) {
      var empty = $('wl-answer');
      if (empty) empty.focus();
      return;
    }
    state.answered = true;

    var isCorrect = typing ? answerKey(value) === answerKey(item.answer) : value === item.answer;
    if (isCorrect) state.correct += 1;

    var card = state.cards.find(function (candidate) { return candidate.id === item.id; });
    if (!card) {
      var info = facetInfo();
      card = { id: item.id, lang: item.lang, level: item.level, kind: info.kind, theme: info.theme };
    }
    state.store.grade(card, isCorrect ? 'good' : 'again');

    Array.prototype.forEach.call($('wl-options').querySelectorAll('button'), function (button) {
      button.disabled = true;
      if (button.dataset.value === item.answer) button.classList.add('is-correct');
      else if (button.dataset.value === value) button.classList.add('is-wrong');
    });

    if (typing) {
      var typed = $('wl-answer');
      if (typed) {
        typed.disabled = true;
        typed.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
      }
      var check = $('wl-check');
      if (check) check.disabled = true;
    }

    var feedback = $('wl-feedback');
    feedback.className = 'wl-feedback ' + (isCorrect ? 'is-correct' : 'is-wrong');
    var detail = state.facet === 'word.agreement' && item.stimulus.definition
      ? ' — ' + item.stimulus.definition
      : '';
    feedback.textContent = (isCorrect ? 'Correct. ' : 'Not quite. ') + item.explain + detail;
    show(feedback);
    updateScore();

    var next = $('wl-next');
    next.hidden = false;
    next.focus();
  }

  function next() {
    state.position += 1;
    if (state.position >= state.queue.length) return finish();
    renderQuestion(true);
  }

  function finish() {
    state.store.recordSession({
      total: state.queue.length,
      correct: state.correct,
      meta: { facet: state.facet, lang: state.lang, level: state.level }
    });

    hide($('wl-session'));
    hide($('wl-setup'));
    show($('wl-done'));

    $('wl-done-title').textContent = state.correct + ' / ' + state.queue.length;
    var share = state.queue.length ? state.correct / state.queue.length : 0;
    $('wl-done-copy').textContent = share >= 0.8
      ? 'Strong set. The words you missed are scheduled sooner; the rest move further out.'
      : 'Keep going. Every miss is scheduled sooner, so the next set targets it.';
  }

  function startSession() {
    var states = state.store.statesFor(state.cards);
    var selection = window.COSYStudy.scheduler.selectDue(state.cards, states, Date.now(), {
      newLimit: SESSION_SIZE,
      limit: SESSION_SIZE
    });

    var cards = selection.queue.slice();
    if (cards.length < SESSION_SIZE) {
      var chosen = new Set(cards.map(function (card) { return card.id; }));
      var rest = state.cards.filter(function (card) { return !chosen.has(card.id); });
      cards = cards.concat(shuffle(rest).slice(0, SESSION_SIZE - cards.length));
    }
    if (!cards.length) return fail('No questions are available for this level.');

    var byId = new Map(state.items.map(function (item) { return [item.id, item]; }));
    state.queue = cards.map(function (card) { return byId.get(card.id); }).filter(Boolean);
    state.position = 0;
    state.correct = 0;

    hide($('wl-setup'));
    hide($('wl-done'));
    show($('wl-session'));
    renderQuestion(true);
  }

  function statusLine() {
    var states = state.store.statesFor(state.cards);
    var stats = window.COSYStudy.scheduler.stats(state.cards, states, Date.now());
    var label = state.level === 'all' ? 'All levels' : state.level;
    var parts = [state.items.length + ' ' + label + ' questions'];
    if (stats.due) parts.push(stats.due + ' due for review');
    if (stats.new) parts.push(stats.new + ' new');
    if (!stats.due && !stats.new) parts.push('all caught up');
    return parts.join(' · ');
  }

  async function loadLevel(level) {
    if (!state.index) return;
    var token = ++loadToken;
    state.level = level;
    $('wl-status').hidden = false;
    $('wl-status').textContent = 'Loading the deck…';
    $('wl-error').hidden = true;
    $('wl-start').disabled = true;

    try {
      var levelKeys = level === 'all'
        ? LEVELS.filter(function (name) { return state.index.levels[name]; })
        : [level];
      var feeds = await Promise.all(levelKeys.map(function (name) {
        var file = state.index.levels[name].file;
        return getJson(repoUrl(state.indexDir + file));
      }));
      if (token !== loadToken) return;
      state.items = feeds.flatMap(function (feed) { return feed.items; });
      var info = facetInfo();
      state.cards = state.items.map(function (item) {
        return { id: item.id, lang: item.lang, level: item.level, kind: info.kind, theme: info.theme };
      });
      $('wl-status').textContent = statusLine();
      $('wl-start').disabled = state.items.length === 0;
      if (!state.items.length) fail('This level has no ' + info.label.toLowerCase() + ' questions yet.');
    } catch (error) {
      if (token !== loadToken) return;
      fail('The question deck could not be loaded. ' + error.message);
    }
  }

  function setFacetButtons() {
    Array.prototype.forEach.call(document.querySelectorAll('.wl-facet[data-facet]'), function (button) {
      var available = state.available.some(function (facet) { return facet.id === button.dataset.facet; });
      button.hidden = !available;
      button.classList.toggle('is-active', button.dataset.facet === state.facet);
      if (button.dataset.facet === state.facet) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
  }

  function populateLanguages() {
    var select = $('wl-lang');
    select.replaceChildren();
    var seen = new Set();
    (state.manifest.facets || []).forEach(function (facet) {
      Object.keys(facet.languages || {}).forEach(function (code) {
        if (seen.has(code)) return;
        seen.add(code);
        var option = document.createElement('option');
        option.value = code;
        option.textContent = LANGUAGES[code] || code.toUpperCase();
        select.append(option);
      });
    });
    if (!seen.has(state.lang)) state.lang = select.options[0] ? select.options[0].value : 'fr';
    select.value = state.lang;
  }

  function populateLevels(index) {
    var select = $('wl-level');
    select.replaceChildren();
    LEVELS.forEach(function (level) {
      var info = index.levels[level];
      if (!info) return;
      var option = document.createElement('option');
      option.value = level;
      option.textContent = level + ' · ' + info.count;
      select.append(option);
    });
    var all = document.createElement('option');
    all.value = 'all';
    all.textContent = 'All levels · ' + index.total;
    select.append(all);

    if (index.levels.A1) select.value = 'A1';
    else select.value = select.options[0].value;
  }

  async function boot() {
    if (!window.COSYStudy || !window.COSYStudy.store || !window.COSYStudy.scheduler) {
      return fail('The practice kit did not load.');
    }
    var token = ++loadToken;
    state.store = state.store || window.COSYStudy.store.createStudyStore({ autoSyncMs: -1 });

    try {
      state.manifest = state.manifest || await getJson(repoUrl('practice/manifest.json'));
      if (token !== loadToken) return;
      populateLanguages();
      state.available = (state.manifest.facets || []).filter(function (facet) {
        return facet.languages && facet.languages[state.lang];
      });
      if (!state.available.length) {
        return fail('No Word Lab deck is published for ' + (LANGUAGES[state.lang] || state.lang) + ' yet.');
      }
      if (!state.available.some(function (facet) { return facet.id === state.facet; })) {
        state.facet = state.available[0].id;
      }
      setFacetButtons();
      var facet = state.available.find(function (candidate) { return candidate.id === state.facet; });
      var index = facet.languages[state.lang].index;
      state.indexDir = index.replace(/index\.json$/, '');
      state.index = await getJson(repoUrl(index));
      if (token !== loadToken) return;
      populateLevels(state.index);
      await loadLevel($('wl-level').value);
    } catch (error) {
      if (token !== loadToken) return;
      fail('The deck index could not be loaded. ' + error.message);
    }
  }

  function selectFacet(facet) {
    if (!FACETS[facet] || facet === state.facet) return;
    state.facet = facet;
    state.index = null;
    state.indexDir = '';
    state.items = [];
    state.cards = [];
    state.queue = [];
    state.position = 0;
    state.correct = 0;
    state.answered = false;

    hide($('wl-session'));
    hide($('wl-done'));
    show($('wl-setup'));

    Array.prototype.forEach.call(document.querySelectorAll('.wl-facet[data-facet]'), function (button) {
      var active = button.dataset.facet === facet;
      button.classList.toggle('is-active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });

    boot();
  }

  (function readQuery() {
    var params = new URLSearchParams(window.location.search);
    var lang = (params.get('lang') || '').toLowerCase();
    var facet = params.get('facet');
    if (lang && LANGUAGES[lang]) state.lang = lang;
    if (facet && FACETS[facet]) state.facet = facet;
  })();

  $('wl-start').addEventListener('click', startSession);
  $('wl-next').addEventListener('click', next);
  $('wl-again').addEventListener('click', startSession);
  Array.prototype.forEach.call(document.querySelectorAll('.wl-facet[data-facet]'), function (button) {
    button.addEventListener('click', function () { selectFacet(button.dataset.facet); });
  });
  $('wl-level').addEventListener('change', function (event) { loadLevel(event.target.value); });
  $('wl-lang').addEventListener('change', function (event) {
    state.lang = event.target.value || state.lang;
    boot();
  });

  $('wl-options').addEventListener('keydown', function (event) {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    var index = Number(event.key) - 1;
    if (!Number.isInteger(index) || index < 0) return;
    var item = state.queue[state.position];
    if (item && item.options && item.options[index]) {
      event.preventDefault();
      answer(item.options[index].value);
    }
  });

  boot();
})();
