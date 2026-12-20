// App principale: carica l'indice dei moduli (moduli.json), costruisce il menu
// e mostra la home o il modulo richiesto. Nessuna compilazione: solo moduli ES.
import { marked } from './vendor/marked.esm.js';
import katex from './vendor/katex/katex.mjs';

const UI = {
  it: {
    titolo: 'Fisica quantistica',
    sottotitolo: 'Teorie ed esperimenti della meccanica quantistica, spiegati in modo semplice e con simulazioni interattive.',
    home: 'Inizio',
    teorie: 'Teorie',
    esperimenti: 'Esperimenti',
    cerca: 'Cerca un modulo…',
    tipo: { teoria: 'Teoria', esperimento: 'Esperimento' },
    livello: { base: 'Livello base', intermedio: 'Livello intermedio', avanzato: 'Livello avanzato' },
    conSim: 'Con simulazione',
    collegati: 'Moduli collegati',
    nonTrovato: 'Modulo non trovato.',
    errore: 'Impossibile caricare il contenuto del modulo.',
    erroreSim: 'Impossibile avviare la simulazione.',
    tutti: 'Tutti i moduli',
    footer: 'Progetto aperto e modulare: ogni teoria o esperimento è un modulo a sé.',
    comeAggiungere: 'Come aggiungere un modulo',
    installa: '⬇︎ Installa',
    iosHint: 'Per installarla su iPhone o iPad: tocca Condividi, poi «Aggiungi alla schermata Home».',
    temaScuro: 'Passa al tema scuro', temaChiaro: 'Passa al tema chiaro',
    filtri: { tutti: 'Tutti', esperimento: '🔬 Esperimenti', teoria: '📐 Teorie', base: 'Base', intermedio: 'Intermedio', avanzato: 'Avanzato' },
    tab: { home: 'Inizio', moduli: 'Moduli' },
    esplora: 'Esplora i moduli',
    capitoli: 'Capitoli',
  },
  en: {
    titolo: 'Quantum physics',
    sottotitolo: 'Theories and experiments of quantum mechanics, explained simply and with interactive simulations.',
    home: 'Home',
    teorie: 'Theories',
    esperimenti: 'Experiments',
    cerca: 'Search a module…',
    tipo: { teoria: 'Theory', esperimento: 'Experiment' },
    livello: { base: 'Beginner', intermedio: 'Intermediate', avanzato: 'Advanced' },
    conSim: 'With simulation',
    collegati: 'Related modules',
    nonTrovato: 'Module not found.',
    errore: 'Could not load the module content.',
    erroreSim: 'Could not start the simulation.',
    tutti: 'All modules',
    footer: 'Open, modular project: every theory or experiment is a self-contained module.',
    comeAggiungere: 'How to add a module',
    installa: '⬇︎ Install',
    iosHint: 'To install it on iPhone or iPad: tap Share, then "Add to Home Screen".',
    temaScuro: 'Switch to dark theme', temaChiaro: 'Switch to light theme',
    filtri: { tutti: 'All', esperimento: '🔬 Experiments', teoria: '📐 Theories', base: 'Beginner', intermedio: 'Intermediate', avanzato: 'Advanced' },
    tab: { home: 'Home', moduli: 'Modules' },
    esplora: 'Explore the modules',
    capitoli: 'Chapters',
  },
};

const state = {
  // lingua salvata, altrimenti quella del browser (italiano se è italiano, altrimenti inglese)
  lang: localStorage.getItem('lingua') || ((navigator.language || 'it').startsWith('it') ? 'it' : 'en'),
  moduli: [],
  filtro: '',
  filtroHome: 'tutti',
  tema: document.documentElement.dataset.tema || 'scuro',
};

const ICONA_TIPO = { esperimento: '🔬', teoria: '📐' };
const PALLINI = { base: '●○○', intermedio: '●●○', avanzato: '●●●' };

const $ = (s) => document.querySelector(s);
const tr = () => UI[state.lang];
const loc = (obj) => (obj && (obj[state.lang] ?? obj.it)) || '';

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Markdown + formule: le formule ($...$ e $$...$$) vengono tolte prima di
// marked (che altrimenti rovinerebbe _ e \) e reinserite già rese da KaTeX.
function renderMarkdown(src) {
  const math = [];
  const keep = (tex, display) => { math.push({ tex, display }); return `@@M${math.length - 1}@@`; };
  src = src
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => keep(t, true))
    .replace(/\$([^$\n]+?)\$/g, (_, t) => keep(t, false));
  let html = marked.parse(src);
  html = html.replace(/@@M(\d+)@@/g, (_, i) =>
    katex.renderToString(math[i].tex, { displayMode: math[i].display, throwOnError: false }));
  return html.replace(/<p>\s*\{\{simulazione\}\}\s*<\/p>|\{\{simulazione\}\}/, '<div class="sim" id="sim"></div>');
}

function setLang(lang) {
  state.lang = lang;
  localStorage.setItem('lingua', lang);
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang button').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
  $('#brand-title').textContent = tr().titolo;
  $('#footer').innerHTML = `${escapeHtml(tr().footer)} · <a href="https://github.com/ProgectRL/fisica-quantistica#readme">${escapeHtml(tr().comeAggiungere)}</a>` +
    (isIOS() && !isStandalone() ? `<p class="ios-hint">📲 ${escapeHtml(tr().iosHint)}</p>` : '');
  $('#installa').textContent = tr().installa;
  aggiornaTemaBtn();
  buildSidebar();
  route();
}

function buildSidebar() {
  const nav = $('#sidebar');
  const f = state.filtro.toLowerCase();
  const match = (m) => !f || (loc(m.titolo) + ' ' + loc(m.sommario)).toLowerCase().includes(f);
  const gruppo = (tipo, titolo) => {
    const items = state.moduli.filter((m) => m.tipo === tipo && match(m));
    if (!items.length) return '';
    return `<h3>${escapeHtml(titolo)}</h3>` + items.map((m) =>
      `<a href="#/modulo/${m.id}" data-id="${m.id}"><span>${m.icona || ''}</span><span>${escapeHtml(loc(m.titolo))}</span>` +
      `<span class="liv" title="${escapeHtml(tr().livello[m.livello] || '')}">${PALLINI[m.livello] || ''}</span></a>`).join('');
  };
  nav.innerHTML =
    `<input type="search" id="cerca" placeholder="${escapeHtml(tr().cerca)}" value="${escapeHtml(state.filtro)}">` +
    `<a href="#/" data-id="">🏠 ${escapeHtml(tr().home)}</a>` +
    gruppo('esperimento', tr().esperimenti) + gruppo('teoria', tr().teorie);
  const input = $('#cerca');
  input.addEventListener('input', () => {
    state.filtro = input.value;
    const pos = input.selectionStart;
    buildSidebar();
    const ni = $('#cerca'); ni.focus(); ni.setSelectionRange(pos, pos);
  });
  evidenzia();
}

function evidenzia() {
  const id = currentId();
  document.querySelectorAll('#sidebar a').forEach((a) => a.classList.toggle('on', a.dataset.id === (id ?? '')));
}

function currentId() {
  const m = location.hash.match(/^#\/modulo\/([\w-]+)/);
  return m ? m[1] : null;
}

function copertina(m, cls = 'cop') {
  return m.copertina
    ? `<img class="${cls}" src="moduli/${m.id}/${m.copertina}" alt="" loading="lazy">`
    : `<span class="${cls} cop-ico">${m.icona || '⚛️'}</span>`;
}

function card(m) {
  return `<a class="card" href="#/modulo/${m.id}">
    ${copertina(m)}
    <span class="corpo">
      <strong>${m.icona || ''} ${escapeHtml(loc(m.titolo))}</strong>
      <span class="s">${escapeHtml(loc(m.sommario))}</span>
      <span class="badges">${badges(m, true)}</span>
    </span>
  </a>`;
}

function badges(m, breve = false) {
  return `<span class="badge tipo-${m.tipo}">${ICONA_TIPO[m.tipo] || ''} ${escapeHtml(tr().tipo[m.tipo] || m.tipo)}</span>` +
    `<span class="badge liv-${m.livello}"><span class="pallini">${PALLINI[m.livello] || ''}</span> ${escapeHtml(tr().livello[m.livello] || m.livello)}</span>` +
    (m.simulazione ? `<span class="badge" title="${escapeHtml(tr().conSim)}">🎛️${breve ? '' : ' ' + escapeHtml(tr().conSim)}</span>` : '');
}

const ATOMO_SVG = `<svg class="atomo" viewBox="0 0 200 200" aria-hidden="true">
  <defs><filter id="bagliore"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  <g fill="none" stroke="var(--accent)" stroke-width="2" filter="url(#bagliore)" opacity=".9">
    <ellipse cx="100" cy="100" rx="80" ry="28"/>
    <ellipse cx="100" cy="100" rx="80" ry="28" transform="rotate(60 100 100)"/>
    <ellipse cx="100" cy="100" rx="80" ry="28" transform="rotate(120 100 100)"/>
  </g>
  <circle cx="100" cy="100" r="9" fill="var(--accent3)" filter="url(#bagliore)"/>
  <g filter="url(#bagliore)" fill="var(--accent2)">
    <circle r="5"><animateMotion dur="3.2s" repeatCount="indefinite" path="M20,100 a80,28 0 1,0 160,0 a80,28 0 1,0 -160,0"/></circle>
    <g transform="rotate(60 100 100)"><circle r="5"><animateMotion dur="4.1s" repeatCount="indefinite" path="M20,100 a80,28 0 1,0 160,0 a80,28 0 1,0 -160,0"/></circle></g>
    <g transform="rotate(120 100 100)"><circle r="5"><animateMotion dur="5s" repeatCount="indefinite" path="M20,100 a80,28 0 1,0 160,0 a80,28 0 1,0 -160,0"/></circle></g>
  </g>
</svg>`;

function showHome() {
  document.title = tr().titolo;
  const f = state.filtroHome;
  const passa = (m) => f === 'tutti' || m.tipo === f || m.livello === f;
  const chip = (k) => `<button type="button" class="chip${f === k ? ' on' : ''}" data-filtro="${k}">${escapeHtml(tr().filtri[k])}</button>`;
  const elenco = state.moduli.filter(passa);
  $('#main').innerHTML =
    `<section class="hero">${ATOMO_SVG}<h1>${escapeHtml(tr().titolo)}</h1><p>${escapeHtml(tr().sottotitolo)}</p></section>` +
    `<div class="filtri" role="group" aria-label="${escapeHtml(tr().esplora)}">${['tutti', 'esperimento', 'teoria', 'base', 'intermedio', 'avanzato'].map(chip).join('')}</div>` +
    `<div class="grid">${elenco.map(card).join('')}</div>`;
  $('#main').querySelectorAll('[data-filtro]').forEach((b) => b.addEventListener('click', () => {
    state.filtroHome = b.dataset.filtro;
    showHome();
  }));
}

// Capitoli scorrevoli: una "linguetta" per ogni titolo di sezione del modulo.
function preparaCapitoli(main) {
  const titoli = [...main.querySelectorAll(':scope > h2')];
  if (titoli.length < 2) return;
  const nav = document.createElement('nav');
  nav.className = 'capitoli';
  nav.setAttribute('aria-label', tr().capitoli);
  const chips = titoli.map((h) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = h.textContent;
    b.addEventListener('click', () => h.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    nav.appendChild(b);
    return b;
  });
  main.querySelector('.badges').after(nav);
  const attiva = (i) => chips.forEach((c, j) => {
    c.classList.toggle('on', i === j);
    if (i === j) nav.scrollTo({ left: c.offsetLeft - nav.clientWidth / 2 + c.offsetWidth / 2, behavior: 'smooth' });
  });
  const io = new IntersectionObserver(() => {
    if (!nav.isConnected) { io.disconnect(); return; }
    // il capitolo attivo è l'ultimo titolo già passato sopra la metà dello schermo
    let att = -1;
    titoli.forEach((h, i) => { if (h.getBoundingClientRect().top < innerHeight * 0.5) att = i; });
    attiva(Math.max(att, 0));
  }, { rootMargin: '0px 0px -50% 0px', threshold: [0, 1] });
  titoli.forEach((h) => io.observe(h));
  attiva(0);
}

let ultimoCaricamento = 0;
async function showModulo(id) {
  const m = state.moduli.find((x) => x.id === id);
  const main = $('#main');
  if (!m) { main.innerHTML = `<p>${escapeHtml(tr().nonTrovato)}</p>`; return; }
  const token = ++ultimoCaricamento;
  document.title = `${loc(m.titolo)} · ${tr().titolo}`;
  let md;
  try {
    let r = await fetch(`moduli/${id}/${state.lang}.md`);
    if (!r.ok) r = await fetch(`moduli/${id}/it.md`);
    if (!r.ok) throw new Error(r.status);
    md = await r.text();
  } catch (e) {
    main.innerHTML = `<p>${escapeHtml(tr().errore)}</p>`;
    return;
  }
  if (token !== ultimoCaricamento) return; // l'utente ha già cambiato pagina

  const collegati = (m.collegati || []).map((c) => state.moduli.find((x) => x.id === c)).filter(Boolean);
  main.innerHTML =
    (m.copertina ? copertina(m, 'copertina-modulo') : '') +
    `<h1>${m.icona || ''} ${escapeHtml(loc(m.titolo))}</h1><div class="badges">${badges(m)}</div>` +
    renderMarkdown(md) +
    (collegati.length ? `<section class="related"><h2>${escapeHtml(tr().collegati)}</h2><div class="grid">${collegati.map(card).join('')}</div></section>` : '');
  preparaCapitoli(main);

  if (m.simulazione) {
    let box = main.querySelector('#sim');
    if (!box) { box = document.createElement('div'); box.className = 'sim'; box.id = 'sim'; main.appendChild(box); }
    try {
      const mod = await import(`../moduli/${id}/sim.js`);
      if (token === ultimoCaricamento) mod.default(box, state.lang);
    } catch (e) {
      console.error(e);
      box.textContent = tr().erroreSim;
    }
  }
}

// --- Tema scuro / chiaro ---
function aggiornaTemaBtn() {
  const b = $('#tema');
  const scuro = state.tema === 'scuro';
  b.textContent = scuro ? '☀️' : '🌙';
  b.title = scuro ? tr().temaChiaro : tr().temaScuro;
  b.setAttribute('aria-label', b.title);
  document.querySelector('meta[name=theme-color]').content = scuro ? '#060914' : '#ffffff';
}

function setTema(tema) {
  state.tema = tema;
  localStorage.setItem('tema', tema);
  document.documentElement.dataset.tema = tema;
  aggiornaTemaBtn();
  route(); // ridisegna le simulazioni con i colori nuovi
}

// --- Menu laterale e barra a schede (telefono) ---
function apriMenu(apri) {
  $('#sidebar').classList.toggle('open', apri);
  $('#velo').hidden = !apri;
  $('#menu-btn').setAttribute('aria-expanded', String(apri));
  const tm = $('#tabbar [data-tab=moduli]');
  if (tm) tm.classList.toggle('on', apri);
}

function buildTabbar() {
  const id = currentId();
  const voce = (k, ico, href) => href
    ? `<a href="${href}" data-tab="${k}" class="${(k === 'home' && !id && location.hash.replace(/^#\/?/, '') === '') ? 'on' : ''}"><span class="i">${ico}</span>${escapeHtml(tr().tab[k])}</a>`
    : `<button type="button" data-tab="${k}"><span class="i">${ico}</span>${escapeHtml(tr().tab[k])}</button>`;
  $('#tabbar').innerHTML = voce('home', '🏠', '#/') + voce('moduli', '📚');
  $('#tabbar [data-tab=moduli]').addEventListener('click', () => apriMenu(!$('#sidebar').classList.contains('open')));
}

function route() {
  const id = currentId();
  evidenzia();
  apriMenu(false);
  buildTabbar();
  if (id) showModulo(id); else showHome();
  window.scrollTo(0, 0);
}

// --- Installazione come app (PWA) ---
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let richiestaInstallazione = null;

function preparaInstallazione() {
  // Android e browser desktop basati su Chromium: mostra il pulsante "Installa"
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    richiestaInstallazione = e;
    $('#installa').hidden = false;
  });
  $('#installa').addEventListener('click', async () => {
    if (!richiestaInstallazione) return;
    richiestaInstallazione.prompt();
    await richiestaInstallazione.userChoice;
    richiestaInstallazione = null;
    $('#installa').hidden = true;
  });
  window.addEventListener('appinstalled', () => { $('#installa').hidden = true; });
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch((e) => console.warn('Service worker non registrato', e));
  }
}

async function init() {
  preparaInstallazione();
  document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  $('#menu-btn').addEventListener('click', () => apriMenu(!$('#sidebar').classList.contains('open')));
  $('#velo').addEventListener('click', () => apriMenu(false));
  $('#tema').addEventListener('click', () => setTema(state.tema === 'scuro' ? 'chiaro' : 'scuro'));
  window.addEventListener('hashchange', route);
  const r = await fetch('moduli.json');
  state.moduli = (await r.json()).moduli;
  setLang(state.lang);
}

init();
