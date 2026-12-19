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
  },
};

const state = {
  // lingua salvata, altrimenti quella del browser (italiano se è italiano, altrimenti inglese)
  lang: localStorage.getItem('lingua') || ((navigator.language || 'it').startsWith('it') ? 'it' : 'en'),
  moduli: [],
  filtro: '',
};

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
      `<a href="#/modulo/${m.id}" data-id="${m.id}">${m.icona || ''} ${escapeHtml(loc(m.titolo))}</a>`).join('');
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

function card(m) {
  return `<a class="card" href="#/modulo/${m.id}">
    <span class="ico">${m.icona || '⚛️'}</span>
    <strong>${escapeHtml(loc(m.titolo))}</strong>
    <span class="s">${escapeHtml(loc(m.sommario))}</span>
    <span class="badges">${badges(m)}</span>
  </a>`;
}

function badges(m) {
  return `<span class="badge tipo-${m.tipo}">${escapeHtml(tr().tipo[m.tipo] || m.tipo)}</span>` +
    `<span class="badge">${escapeHtml(tr().livello[m.livello] || m.livello)}</span>` +
    (m.simulazione ? `<span class="badge">🎛️ ${escapeHtml(tr().conSim)}</span>` : '');
}

function showHome() {
  document.title = tr().titolo;
  const sez = (tipo, titolo) => {
    const items = state.moduli.filter((m) => m.tipo === tipo);
    return items.length ? `<h2>${escapeHtml(titolo)}</h2><div class="grid">${items.map(card).join('')}</div>` : '';
  };
  $('#main').innerHTML = `<section class="hero"><h1>⚛️ ${escapeHtml(tr().titolo)}</h1><p>${escapeHtml(tr().sottotitolo)}</p></section>` +
    sez('esperimento', tr().esperimenti) + sez('teoria', tr().teorie);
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
    `<h1>${m.icona || ''} ${escapeHtml(loc(m.titolo))}</h1><div class="badges">${badges(m)}</div>` +
    renderMarkdown(md) +
    (collegati.length ? `<section class="related"><h2>${escapeHtml(tr().collegati)}</h2><div class="grid">${collegati.map(card).join('')}</div></section>` : '');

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

function route() {
  const id = currentId();
  evidenzia();
  $('#sidebar').classList.remove('open');
  $('#menu-btn').setAttribute('aria-expanded', 'false');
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
  $('#menu-btn').addEventListener('click', () => {
    const open = $('#sidebar').classList.toggle('open');
    $('#menu-btn').setAttribute('aria-expanded', String(open));
  });
  window.addEventListener('hashchange', route);
  const r = await fetch('moduli.json');
  state.moduli = (await r.json()).moduli;
  setLang(state.lang);
}

init();
