/* =========================================================================
   CFIS — Service Worker (Modo Offline Real)
   Estratégia:
   - APIs externas (Google Apps Script / OAuth): sempre rede (nunca cacheia).
   - Vendor / fontes / imagens / ícones: Cache-First.
   - HTML / CSS / JS / dados: Network-First com fallback para cache offline.
   ========================================================================= */
const CACHE_NAME = 'cfis-offline-v2026-12-26b';

const PRECACHE_URLS = [
  './',
  './index.html',
  './saiba-mais.html',
  './lab-dados.html',
  './como-usar.html',
  './aula-inaugural.html',
  './favicon.svg',
  './manifest.json',
  './assets/css/cfis.css',
  './assets/css/saiba-mais.css',
  './assets/js/cfis-core.js',
  './assets/js/cfis-guru.js',
  './assets/js/cfis-modulo-pratica.js',
  './assets/js/saiba-mais.js',
  './dados/config-cfis.js',
  './dados/estrutura-fisica.js',
  './assets/vendor/katex/katex.min.css',
  './assets/vendor/katex/katex.min.js',
  './assets/vendor/katex/auto-render.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('cfis-offline-') && k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }

  // Ignora requisições cross-origin (GAS, OAuth, Google APIs etc.)
  if (url.origin !== self.location.origin) return;

  const isStaticAsset = /\/assets\/(vendor|img)\/|\.svg$|\.png$|\.woff2?$|\.ttf$/i.test(url.pathname);

  if (isStaticAsset) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }

  // Network-First (sempre revalida com o servidor quando online; fallback offline para cache)
  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: false }).then((cached) => cached || caches.match('./index.html')))
  );
});
