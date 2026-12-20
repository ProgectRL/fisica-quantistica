// Service worker: rende l'app utilizzabile anche senza connessione.
// Strategia "stale-while-revalidate": risponde subito con la copia salvata
// e intanto scarica la versione nuova, che verrà usata alla visita successiva.
// Cambia VERSIONE per forzare la pulizia completa della cache.
const VERSIONE = 'fq-v2';

const BASE = [
  './',
  'index.html',
  'moduli.json',
  'glossario.json',
  'linea-tempo.json',
  'manifest.webmanifest',
  'assets/app.js',
  'assets/sim-utils.js',
  'assets/style.css',
  'assets/icona.svg',
  'assets/icona-192.png',
  'assets/icona-512.png',
  'assets/apple-touch-icon.png',
  'assets/vendor/marked.esm.js',
  'assets/vendor/katex/katex.mjs',
  'assets/vendor/katex/katex.min.css',
  'assets/vendor/katex/fonts/KaTeX_AMS-Regular.woff2',
  'assets/vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2',
  'assets/vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2',
  'assets/vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2',
  'assets/vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2',
  'assets/vendor/katex/fonts/KaTeX_Main-Bold.woff2',
  'assets/vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2',
  'assets/vendor/katex/fonts/KaTeX_Main-Italic.woff2',
  'assets/vendor/katex/fonts/KaTeX_Main-Regular.woff2',
  'assets/vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2',
  'assets/vendor/katex/fonts/KaTeX_Math-Italic.woff2',
  'assets/vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2',
  'assets/vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2',
  'assets/vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2',
  'assets/vendor/katex/fonts/KaTeX_Script-Regular.woff2',
  'assets/vendor/katex/fonts/KaTeX_Size1-Regular.woff2',
  'assets/vendor/katex/fonts/KaTeX_Size2-Regular.woff2',
  'assets/vendor/katex/fonts/KaTeX_Size3-Regular.woff2',
  'assets/vendor/katex/fonts/KaTeX_Size4-Regular.woff2',
  'assets/vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2',
];

// All'installazione salva i file di base e, leggendo moduli.json, tutti i moduli:
// un modulo nuovo viene incluso senza toccare questo file.
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSIONE);
    await cache.addAll(BASE);
    try {
      const { moduli } = await (await fetch('moduli.json', { cache: 'no-cache' })).json();
      const file = moduli.flatMap((m) => [
        `moduli/${m.id}/it.md`, `moduli/${m.id}/en.md`,
        ...(m.simulazione ? [`moduli/${m.id}/sim.js`] : []),
        ...(m.copertina ? [`moduli/${m.id}/${m.copertina}`] : []),
        ...(m.quiz ? [`moduli/${m.id}/quiz.json`] : []),
      ]);
      await Promise.all(file.map((f) => cache.add(f).catch(() => {})));
    } catch (e) { /* senza rete: i moduli verranno salvati alla prima visita */ }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSIONE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(VERSIONE);
    const salvata = await cache.match(req, { ignoreSearch: true });
    const dallaRete = fetch(req).then((r) => {
      if (r.ok) cache.put(req, r.clone());
      return r;
    }).catch(() => null);
    if (salvata) { event.waitUntil(dallaRete); return salvata; }
    return (await dallaRete) || (await cache.match('index.html')) || Response.error();
  })());
});
