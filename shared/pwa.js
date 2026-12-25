/*
  Per-language install and offline controls.
  The dictionary page already owns the data and search UI; this module only
  registers the generated service worker and adds a small install/download bar.
*/

const LABELS = {
  en: {
    install: 'Install app',
    offlineReady: 'Offline ready',
    shellReady: 'Search available offline',
    download: 'Download offline dictionary',
    downloading: 'Downloading…',
    addToHome: 'Add to Home Screen',
    iosHint: 'Tap Share, then Add to Home Screen.'
  },
  de: {
    install: 'App installieren',
    offlineReady: 'Offline bereit',
    shellReady: 'Suche offline verfügbar',
    download: 'Wörterbuch offline herunterladen',
    downloading: 'Wird heruntergeladen…',
    addToHome: 'Zum Home-Bildschirm',
    iosHint: 'Teilen antippen, dann „Zum Home-Bildschirm“.'
  },
  fr: {
    install: "Installer l'application",
    offlineReady: 'Disponible hors ligne',
    shellReady: 'Recherche disponible hors ligne',
    download: 'Télécharger le dictionnaire hors ligne',
    downloading: 'Téléchargement…',
    addToHome: "Ajouter à l'écran d'accueil",
    iosHint: "Touchez Partager, puis « Sur l'écran d'accueil »."
  },
  es: {
    install: 'Instalar aplicación',
    offlineReady: 'Disponible sin conexión',
    shellReady: 'Búsqueda disponible sin conexión',
    download: 'Descargar diccionario sin conexión',
    downloading: 'Descargando…',
    addToHome: 'Añadir a pantalla de inicio',
    iosHint: 'Toca Compartir y luego Añadir a pantalla de inicio.'
  },
  it: {
    install: 'Installa app',
    offlineReady: 'Disponibile offline',
    shellReady: 'Ricerca disponibile offline',
    download: 'Scarica dizionario offline',
    downloading: 'Download in corso…',
    addToHome: 'Aggiungi alla schermata Home',
    iosHint: 'Tocca Condividi, poi Aggiungi alla schermata Home.'
  },
  pt: {
    install: 'Instalar aplicação',
    offlineReady: 'Disponível offline',
    shellReady: 'Pesquisa disponível offline',
    download: 'Transferir dicionário offline',
    downloading: 'A transferir…',
    addToHome: 'Adicionar ao ecrã inicial',
    iosHint: 'Toque em Partilhar e depois em Adicionar ao ecrã inicial.'
  },
  ru: {
    install: 'Установить приложение',
    offlineReady: 'Доступно офлайн',
    shellReady: 'Поиск доступен офлайн',
    download: 'Скачать словарь офлайн',
    downloading: 'Загрузка…',
    addToHome: 'Добавить на главный экран',
    iosHint: 'Нажмите «Поделиться», затем «На экран «Домой».'
  },
  el: {
    install: 'Εγκατάσταση εφαρμογής',
    offlineReady: 'Διαθέσιμο εκτός σύνδεσης',
    shellReady: 'Η αναζήτηση είναι διαθέσιμη εκτός σύνδεσης',
    download: 'Λήψη λεξικού εκτός σύνδεσης',
    downloading: 'Λήψη…',
    addToHome: 'Προσθήκη στην αρχική οθόνη',
    iosHint: 'Πατήστε Κοινή χρήση και μετά Προσθήκη στην αρχική οθόνη.'
  },
  hy: {
    install: 'Տեղադրել հավելվածը',
    offlineReady: 'Հասանելի է առանց ցանցի',
    shellReady: 'Որոնումը հասանելի է առանց ցանցի',
    download: 'Ներբեռնել բառարանը առանց ցանցի',
    downloading: 'Ներբեռնվում է…',
    addToHome: 'Ավելացնել գլխավոր էկրանին',
    iosHint: 'Սեղմեք Կիսվել, ապա՝ Ավելացնել գլխավոր էկրանին։'
  },
  ka: {
    install: 'აპის დაყენება',
    offlineReady: 'ხელმისაწვდომია ოფლაინ',
    shellReady: 'ძიება ხელმისაწვდომია ოფლაინ',
    download: 'ლექსიკონის ოფლაინ ჩამოტვირთვა',
    downloading: 'მიმდინარეობს ჩამოტვირთვა…',
    addToHome: 'მთავარ ეკრანზე დამატება',
    iosHint: 'შეეხეთ გაზიარებას, შემდეგ — მთავარ ეკრანზე დამატებას.'
  },
  br: {
    install: "Staliañ an arload",
    offlineReady: 'Hegerz ez-line',
    shellReady: 'Klask hegerz ez-line',
    download: 'Pellgargañ ar geriadur ez-line',
    downloading: 'O pellgargañ…',
    addToHome: "Ouzhpennañ d'ar skramm degemer",
    iosHint: "Pouezit war Rannañ, goude-se war Ouzhpennañ d'ar skramm degemer."
  },
  ba: {
    install: 'Ҡушымтаны ҡуйыу',
    offlineReady: 'Офлайнда әҙер',
    shellReady: 'Эҙләү офлайнда эшләй',
    download: 'Һүҙлекте офлайн йөкләү',
    downloading: 'Йөкләнә…',
    addToHome: 'Төп экранға өҫтәү',
    iosHint: 'Бүлешеүҙе баҫығыҙ, аҙаҡ Төп экранға өҫтәүҙе баҫығыҙ.'
  },
  cv: {
    install: 'Приложенине ларт',
    offlineReady: 'Офлайн режимра',
    shellReady: 'Шырав офлайн режимра',
    download: 'Словаре офлайн йӑкӑн',
    downloading: 'Йӑкӑнать…',
    addToHome: 'Тӗп экрана хуш',
    iosHint: 'Пайӑр кнопкине пус, унтан Тӗп экрана хуш.'
  },
  tt: {
    install: 'Кушымтаны урнаштыру',
    offlineReady: 'Офлайнда әзер',
    shellReady: 'Эзләү офлайнда эшли',
    download: 'Сүзлекне офлайн йөкләү',
    downloading: 'Йөкләнә…',
    addToHome: 'Төп экранга өстәү',
    iosHint: 'Бүлешүне басыгыз, аннары Төп экранга өстәүне басыгыз.'
  }
};

const app = document.querySelector('#dictionary-app');
const lang = app?.dataset.dictionaryLang || document.documentElement.lang || 'en';
const labels = LABELS[lang] || LABELS.en;
const isStandalone =
  window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
const isIos =
  /iphone|ipad|ipod/i.test(window.navigator.userAgent) ||
  (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);

let deferredPrompt = null;
let registration = null;
let status = null;

function createBar() {
  const bar = document.createElement('div');
  bar.className = 'cosy-pwa-bar';
  bar.setAttribute('data-cosy-pwa', '');

  const install = document.createElement('button');
  install.type = 'button';
  install.className = 'cosy-pwa-install';
  install.textContent = isIos ? labels.addToHome : labels.install;
  install.hidden = true;

  const download = document.createElement('button');
  download.type = 'button';
  download.className = 'cosy-pwa-download';
  download.textContent = labels.download;
  download.hidden = true;

  const statusEl = document.createElement('span');
  statusEl.className = 'cosy-pwa-status';
  statusEl.hidden = true;

  bar.append(install, download, statusEl);
  document.body.appendChild(bar);

  const iosHint = document.createElement('div');
  iosHint.className = 'cosy-pwa-ios-hint';
  iosHint.textContent = labels.iosHint;
  iosHint.hidden = true;
  document.body.appendChild(iosHint);

  install.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice.catch(() => {});
      deferredPrompt = null;
      install.hidden = true;
      return;
    }
    iosHint.hidden = !iosHint.hidden;
  });

  download.addEventListener('click', () => {
    if (!registration?.active) return;
    download.disabled = true;
    download.textContent = labels.downloading;
    registration.active.postMessage({ type: 'CACHE_OFFLINE_PACK' });
  });

  return { bar, install, download, statusEl, iosHint };
}

const ui = createBar();

function renderStatus() {
  if (!status) return;
  const shellReady = Boolean(status.shell?.cached);
  const packReady = Boolean(status.pack?.cached);
  ui.download.hidden = !shellReady || packReady;
  ui.statusEl.hidden = !shellReady;
  if (shellReady) {
    ui.statusEl.textContent = packReady ? labels.offlineReady : labels.shellReady;
  }
}

function requestStatus() {
  const active = registration?.active || navigator.serviceWorker?.controller;
  if (active) active.postMessage({ type: 'GET_STATUS' });
}

async function setup() {
  if (!('serviceWorker' in navigator)) return;

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    ui.install.hidden = false;
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    ui.install.hidden = true;
  });

  if (isIos && !isStandalone) ui.install.hidden = false;

  navigator.serviceWorker.addEventListener('message', (event) => {
    const data = event.data || {};
    if (data.type === 'STATUS') {
      status = data;
      renderStatus();
    }
    if (data.type === 'OFFLINE_PACK_PROGRESS') {
      ui.download.textContent = `${labels.downloading} ${data.done}/${data.total}`;
    }
    if (data.type === 'OFFLINE_PACK_DONE') {
      ui.download.disabled = false;
      ui.download.textContent = labels.download;
      requestStatus();
    }
  });

  try {
    registration = await navigator.serviceWorker.register('./sw.js', { scope: './' });
    await navigator.serviceWorker.ready;
    requestStatus();
    navigator.serviceWorker.addEventListener('controllerchange', requestStatus);
  } catch (error) {
    console.warn('[COSYdictionary PWA] Service worker registration failed:', error.message);
  }

  if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
}

function focusSearchFromUrl() {
  if (new URLSearchParams(window.location.search).get('focus') !== 'search') return;
  const tryFocus = () => {
    const input = document.querySelector('.cosy-dict-search-input');
    if (input) {
      input.focus();
      input.select?.();
    } else {
      setTimeout(tryFocus, 120);
    }
  };
  tryFocus();
}

setup();

focusSearchFromUrl();
