/* =========================================================================
   CFIS — Service Worker (Modo Offline Completo + Revalidação Imediata)
   ========================================================================= */
const CACHE_NAME = 'cfis-offline-v2026-12-29a';

const PRECACHE_URLS = [
  "./",
  "./arena.html",
  "./index.html",
  "./j/index.html",
  "./formulas.html",
  "./listas.html",
  "./simulado.html",
  "./votar.html",
  "./pitch.html",
  "./pitch-lab-dados.html",
  "./pitch-trilhas.html",
  "./saiba-mais.html",
  "./lab-dados.html",
  "./como-usar.html",
  "./aula-inaugural.html",
  "./favicon.svg",
  "./manifest.json",
  "./assets/img/icon-192.png",
  "./assets/img/icon-512.png",
  "./assets/img/avatares/urso.jpg",
  "./assets/img/avatares/sapo.jpg",
  "./assets/img/avatares/raposa.jpg",
  "./assets/img/avatares/panda.jpg",
  "./assets/img/avatares/gato.jpg",
  "./assets/img/avatares/coruja.jpg",
  "./assets/img/avatares/coelho.jpg",
  "./assets/img/avatares/cachorro.jpg",
  "./assets/img/apple-touch-icon.png",
  "./assets/css/cfis.css",
  "./assets/css/cfis-arena.css",
  "./assets/css/cfis-extras.css",
  "./assets/css/cfis-pitch.css",
  "./assets/css/cfis-lightbox-guru.css",
  "./assets/css/saiba-mais.css",
  "./assets/vendor/katex/katex.min.css",
  "./assets/vendor/katex/katex.min.js",
  "./assets/vendor/katex/auto-render.min.js",
  "./modulos/m0-metrologia.html",
  "./modulos/m1-dimensional.html",
  "./modulos/m2-mru.html",
  "./modulos/m3-muv.html",
  "./modulos/m4-derivadas.html",
  "./modulos/m5-queda-livre.html",
  "./modulos/m6-obliquo.html",
  "./modulos/m7-newton.html",
  "./modulos/m8-atrito.html",
  "./modulos/m9-circular.html",
  "./assets/js/cfis-bancada-atividades.js",
  "./assets/js/cfis-classroom.js",
  "./assets/js/cfis-core.js",
  "./assets/js/cfis-lightbox.js",
  "./assets/js/cfis-eleicao.js",
  "./assets/js/cfis-arena.js",
  "./assets/js/cfis-avatares.js",
  "./assets/js/cfis-formulas.js",
  "./assets/js/cfis-guru.js",
  "./assets/js/cfis-listas.js",
  "./assets/js/cfis-modulo-pratica.js",
  "./assets/js/cfis-pitch.js",
  "./assets/js/cfis-pitch-lab.js",
  "./assets/js/cfis-pitch-trilhas.js",
  "./assets/js/cfis-progresso-ui.js",
  "./assets/js/cfis-qrcode.js",
  "./assets/js/cfis-simulado.js",
  "./assets/js/cfis-turmas.js",
  "./assets/js/lab-dados-app.js",
  "./assets/js/lab-dados-math.js",
  "./assets/js/lab-dados-plot.js",
  "./assets/js/m0-labs.js",
  "./assets/js/m1-labs.js",
  "./assets/js/m2-labs.js",
  "./assets/js/m3-labs.js",
  "./assets/js/m4-labs.js",
  "./assets/js/m5-labs.js",
  "./assets/js/m6-labs.js",
  "./assets/js/m7-labs.js",
  "./assets/js/m8-labs.js",
  "./assets/js/m9-labs.js",
  "./assets/js/saiba-mais.js",
  "./dados/bancada-atividades.js",
  "./dados/config-cfis.js",
  "./dados/estrutura-fisica.js",
  "./dados/indice-busca.js",
  "./dados/resgate-questoes.js",
  "./dados/m0-questoes.js",
  "./dados/m1-questoes.js",
  "./dados/m2-questoes.js",
  "./dados/m3-questoes.js",
  "./dados/m4-questoes.js",
  "./dados/m5-questoes.js",
  "./dados/m6-questoes.js",
  "./dados/m7-questoes.js",
  "./dados/m8-questoes.js",
  "./dados/m9-questoes.js",
  "./dados/saiba-mais/m0.js",
  "./dados/saiba-mais/m1.js",
  "./dados/saiba-mais/m2.js",
  "./dados/saiba-mais/m3.js",
  "./dados/saiba-mais/m4.js",
  "./dados/saiba-mais/m5.js",
  "./dados/saiba-mais/m6.js",
  "./dados/saiba-mais/m7.js",
  "./dados/saiba-mais/m8.js",
  "./dados/saiba-mais/m9.js",
  "./dados/lab-saibamais/m0.js",
  "./dados/lab-saibamais/m1.js",
  "./dados/lab-saibamais/m2.js",
  "./dados/lab-saibamais/m3.js",
  "./dados/lab-saibamais/m4.js",
  "./dados/lab-saibamais/m5.js",
  "./dados/lab-saibamais/m6.js",
  "./dados/lab-saibamais/m7.js",
  "./dados/lab-saibamais/m8.js",
  "./dados/lab-saibamais/m9.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(PRECACHE_URLS.map((u) => cache.add(u).catch((err) => { console.warn('[CFIS SW] Falha no precache:', u, err && err.message ? err.message : err); }))))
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
  try { url = new URL(req.url); } catch (e) { return; }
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

  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: false }).then((cached) => cached || caches.match(req, { ignoreSearch: true }) || caches.match('./index.html')))
  );
});
