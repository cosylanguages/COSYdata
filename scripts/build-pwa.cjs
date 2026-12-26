#!/usr/bin/env node
/**
 * Generates the installable per-language dictionary apps.
 *
 * Each language gets its own manifest, service worker, shell precache list and
 * offline data pack. The files live next to the generated dictionary page so
 * the service worker scope stays inside `vocabulary/<lang>/` on GitHub Pages,
 * which cannot send a custom Service-Worker-Allowed header.
 *
 *   node scripts/build-pwa.cjs           # write the PWA files
 *   node scripts/build-pwa.cjs --check   # exit 1 if any PWA file is stale
 */
'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const VOCAB = path.join(ROOT, 'vocabulary');
const DICTIONARIES = JSON.parse(fs.readFileSync(path.join(ROOT, 'templates/dictionaries.json'), 'utf8'));
const THEME_COLOR = '#FAF7F2';
const BACKGROUND_COLOR = '#FAF7F2';

const SHARED_SHELL = [
  'shared/cosy-theme.js',
  'shared/dictionary-ui.js',
  'shared/cefr-views.js',
  'shared/vocab-resolver.js',
  'shared/dictionary-ui.css',
  'shared/handmade.css',
  'shared/handmade.js',
  'shared/pwa.css',
  'shared/pwa.js',
  'shared/site-nav.css',
  'shared/site-nav.js',
  'shared/vendor/css/fonts.css',
  'shared/vendor/tokens.css',
  'shared/regional-forms.json',
  'shared/cosytools-catalog.json',
  'shared/id-aliases.json',
  'shared/emoji/openmoji/map.json',
  'images/cosylanguages-192.png'
];

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function walk(dir, predicate, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, predicate, results);
    else if (predicate(full)) results.push(full);
  }
  return results;
}

function relativeUrl(lang, file) {
  const langDir = path.join(VOCAB, lang);
  const absolute = path.isAbsolute(file) ? file : path.join(ROOT, file);
  let relative = path.relative(langDir, absolute).split(path.sep).join('/');
  if (!relative.startsWith('..')) relative = `./${relative}`;
  return relative;
}

function uniqueSorted(values) {
  return [...new Set(values)].sort();
}

function collectEntries(lang) {
  const files = walk(path.join(VOCAB, lang), (file) => file.endsWith('.json') && !path.basename(file).endsWith('-tracks.json'));
  const entries = [];
  for (const file of files) {
    const base = path.basename(file);
    if (['index.json', 'flat-index.json', 'search-index.json'].includes(base)) continue;
    const content = readJson(file);
    if (Array.isArray(content)) entries.push(...content.filter((entry) => entry && entry.id));
    else if (content && typeof content === 'object' && content.id) entries.push(content);
  }
  return entries;
}

function collectEmoji(lang) {
  const mapFile = path.join(ROOT, 'shared/emoji/openmoji/map.json');
  const map = readJson(mapFile).map || {};
  const files = new Set();
  for (const entry of collectEntries(lang)) {
    if (!entry.emoji || entry.emoji === 'no_emoji') continue;
    const hex = map[entry.emoji];
    if (!hex) continue;
    const svg = `shared/emoji/openmoji/color/svg/${hex}.svg`;
    if (fs.existsSync(path.join(ROOT, svg))) files.add(svg);
  }
  return [...files].sort();
}

function collectFonts() {
  return walk(path.join(ROOT, 'shared/vendor/fonts'), (file) => file.endsWith('.woff2'))
    .map((file) => path.relative(ROOT, file).split(path.sep).join('/'))
    .sort();
}

function collectShell(lang, iconBase) {
  const files = [
    `vocabulary/${lang}/index.html`,
    `vocabulary/${lang}/manifest.webmanifest`,
    `vocabulary/${lang}/search-index.json`,
    `vocabulary/${lang}/index.json`,
    `vocabulary/${lang}/offline-pack.pwa`,
    ...SHARED_SHELL,
    ...collectFonts(),
    ...collectEmoji(lang),
    `${iconBase}-192.png`,
    `${iconBase}-512.png`
  ];
  return uniqueSorted(files.map((file) => relativeUrl(lang, file)));
}

function collectPack(lang) {
  const files = walk(path.join(VOCAB, lang), (file) => file.endsWith('.json'))
    .filter((file) => !['index.json', 'flat-index.json', 'search-index.json'].includes(path.basename(file)))
    .filter((file) => !path.basename(file).endsWith('-tracks.json'));
  const definitionIndex = `shared/data/definition-index/${lang}.json`;
  if (fs.existsSync(path.join(ROOT, definitionIndex))) files.push(path.join(ROOT, definitionIndex));
  return uniqueSorted(files.map((file) => relativeUrl(lang, file)));
}

function urlToRootFile(lang, url) {
  return path.relative(ROOT, path.resolve(path.join(VOCAB, lang), url)).split(path.sep).join('/');
}

function hashFiles(files) {
  const hash = crypto.createHash('sha1');
  const generated = new Set(['manifest.webmanifest', 'precache.pwa', 'offline-pack.pwa', 'sw.js']);
  for (const file of files) {
    if (generated.has(path.basename(file))) continue;
    const absolute = path.join(ROOT, file);
    if (!fs.existsSync(absolute)) continue;
    hash.update(file);
    hash.update(fs.readFileSync(absolute));
  }
  return hash.digest('hex').slice(0, 12);
}

function iconBase(lang) {
  return `images/app-icons/${lang}`;
}

function renderManifest(entry) {
  const code = entry.code;
  return `${JSON.stringify({
    id: './',
    name: `COSYdictionary Pocket: ${entry.title.replace(/\s*—\s*COSYdictionary$/, '').trim()}`,
    short_name: `COSY ${code.toUpperCase()}`,
    description: entry.description,
    lang: code,
    dir: 'ltr',
    start_url: './index.html',
    scope: './',
    display: 'standalone',
    orientation: 'any',
    background_color: BACKGROUND_COLOR,
    theme_color: THEME_COLOR,
    categories: ['education', 'reference'],
    prefer_related_applications: false,
    icons: [
      {
        src: `../../${iconBase(code)}-192.png`,
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: `../../${iconBase(code)}-512.png`,
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable'
      }
    ],
    shortcuts: [
      {
        name: 'Search',
        short_name: 'Search',
        url: './index.html?focus=search',
        icons: [{ src: `../../${iconBase(code)}-192.png`, sizes: '192x192', type: 'image/png' }]
      }
    ]
  }, null, 2)}\n`;
}

function renderServiceWorker(lang, version) {
  const cachePrefix = `cosy-pwa-${lang}-`;
  return `/* Generated by scripts/build-pwa.cjs. Do not edit. */
'use strict';

const LANG = ${JSON.stringify(lang)};
const VERSION = ${JSON.stringify(version)};
const CACHE_PREFIX = ${JSON.stringify(cachePrefix)};
const SHELL_CACHE = CACHE_PREFIX + 'shell-' + VERSION;
const PACK_CACHE = CACHE_PREFIX + 'pack-' + VERSION;
const SHELL_LIST_URL = './precache.pwa';
const PACK_LIST_URL = './offline-pack.pwa';
const OFFLINE_URL = './index.html';

async function readList(url) {
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) throw new Error('Unable to read ' + url + ': ' + response.status);
  return response.json();
}

function respond(event, message) {
  const port = event.ports && event.ports[0];
  if (port) port.postMessage(message);
  else if (event.source) event.source.postMessage(message);
}

async function cacheUrls(cache, urls, event, label) {
  let done = 0;
  const total = urls.length;
  for (const url of urls) {
    if (!(await cache.match(url))) {
      try {
        const response = await fetch(url, { cache: 'no-store' });
        if (response.ok) await cache.put(url, response.clone());
        else console.warn('[COSYdictionary PWA] ' + label + ' failed for ' + url + ': ' + response.status);
      } catch (error) {
        console.warn('[COSYdictionary PWA] ' + label + ' failed for ' + url + ': ' + error.message);
      }
    }
    done += 1;
    if (done % 10 === 0 || done === total) {
      respond(event, { type: 'OFFLINE_PACK_PROGRESS', done, total });
    }
  }
  return { done, total };
}

async function packStatus() {
  const urls = await readList(PACK_LIST_URL);
  const cache = await caches.open(PACK_CACHE);
  let done = 0;
  for (const url of urls) {
    if (await cache.match(url)) done += 1;
  }
  return { cached: done === urls.length, done, total: urls.length };
}

async function shellStatus() {
  return { cached: await caches.has(SHELL_CACHE) };
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const urls = await readList(SHELL_LIST_URL);
    const cache = await caches.open(SHELL_CACHE);
    await cache.addAll([...urls, SHELL_LIST_URL]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.map((name) => {
      if (name.startsWith(CACHE_PREFIX) && name !== SHELL_CACHE && name !== PACK_CACHE) {
        return caches.delete(name);
      }
      return undefined;
    }));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'GET_STATUS') {
    event.waitUntil((async () => {
      const shell = await shellStatus();
      const pack = await packStatus();
      respond(event, { type: 'STATUS', shell, pack });
    })());
  }
  if (data.type === 'CACHE_OFFLINE_PACK') {
    event.waitUntil((async () => {
      const urls = await readList(PACK_LIST_URL);
      const cache = await caches.open(PACK_CACHE);
      const result = await cacheUrls(cache, urls, event, 'offline pack');
      respond(event, { type: 'OFFLINE_PACK_DONE', ...result });
    })());
  }
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        return await fetch(request);
      } catch {
        const cache = await caches.open(SHELL_CACHE);
        return (await cache.match(OFFLINE_URL)) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(SHELL_CACHE);
        cache.put(request, response.clone());
      }
      return response;
    } catch {
      // Versioned asset URLs (?v=...) fall back to the unversioned precache entry offline.
      const fallback = await caches.match(request, { ignoreSearch: true });
      return fallback || new Response('', { status: 504, statusText: 'Offline' });
    }
  })());
});
`;
}

function writeFile(target, content, check, changed) {
  const current = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : null;
  if (current === content) return false;
  changed.push(path.relative(ROOT, target).split(path.sep).join('/'));
  if (!check) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  }
  return true;
}

function main() {
  const check = process.argv.includes('--check');
  const changed = [];
  let total = 0;

  for (const entry of DICTIONARIES) {
    const lang = entry.code;
    const langDir = path.join(VOCAB, lang);
    if (!fs.existsSync(langDir)) throw new Error(`Missing vocabulary directory for ${lang}`);

    if (!check) {
      for (const legacy of ['precache.json', 'offline-pack.json']) {
        const legacyPath = path.join(langDir, legacy);
        if (fs.existsSync(legacyPath)) fs.rmSync(legacyPath);
      }
    }

    for (const size of [192, 512]) {
      const icon = path.join(ROOT, `${iconBase(lang)}-${size}.png`);
      if (!fs.existsSync(icon)) {
        throw new Error(`Missing app icon ${path.relative(ROOT, icon)}. Run: node scripts/generate-app-icons.cjs`);
      }
    }

    const shell = collectShell(lang, iconBase(lang));
    const pack = collectPack(lang);
    const version = hashFiles([...shell, ...pack].map((url) => urlToRootFile(lang, url)));

    writeFile(path.join(langDir, 'manifest.webmanifest'), renderManifest(entry), check, changed);
    writeFile(path.join(langDir, 'sw.js'), renderServiceWorker(lang, version), check, changed);
    writeFile(path.join(langDir, 'precache.pwa'), `${JSON.stringify(shell, null, 2)}\n`, check, changed);
    writeFile(path.join(langDir, 'offline-pack.pwa'), `${JSON.stringify(pack, null, 2)}\n`, check, changed);

    for (const url of [...shell, ...pack]) {
      const file = path.join(ROOT, urlToRootFile(lang, url));
      if (!fs.existsSync(file)) {
        throw new Error(`${lang}: cached URL does not exist: ${url}`);
      }
    }

    total += 1;
  }

  if (check && changed.length) {
    console.error(`\n${changed.length} PWA file(s) are stale. Run: npm run build:pwa`);
    for (const file of changed) console.error(`  ${file}`);
    process.exitCode = 1;
  } else if (changed.length) {
    for (const file of changed) console.log(`  wrote ${file}`);
  }

  if (process.exitCode) return;
  console.log(`\n${total} language PWA(s) ${check ? 'up to date' : 'generated'}.`);
}

main();
