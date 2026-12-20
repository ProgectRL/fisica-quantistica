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
    tab: { home: 'Inizio', moduli: 'Moduli', percorso: 'Percorso', glossario: 'Glossario', storia: 'Storia' },
    esplora: 'Esplora i moduli',
    capitoli: 'Capitoli',
    percorso: 'Percorso guidato', percorsoSub: 'Dodici tappe, dal principiante all\'avanzato. Ogni modulo ha un piccolo quiz: superalo per segnare la tappa come completata.',
    iniziaPercorso: '🧭 Inizia il percorso', continuaPercorso: '🧭 Continua il percorso', lineaTempo: '🕰️ Linea del tempo',
    completati: 'completati', prossimo: 'Prossimo nel percorso', fine: 'Hai completato il percorso! 🎉',
    primaLeggi: 'Prima leggi', livelloLettura: 'Livello di lettura', semplice: '📖 Semplice', approfondito: '🧮 Approfondito',
    notaSemplice: 'Modalità semplice: le formule sono nascoste. Passa ad «Approfondito» per vederle.',
    quiz: 'Mettiti alla prova', verifica: 'Verifica le risposte', riprova: 'Riprova', punteggio: 'Risposte giuste',
    quizOk: 'Ottimo! Tappa completata. ✅', quizQuasi: 'Ci sei quasi: rileggi le spiegazioni e riprova.', rispondiTutte: 'Rispondi a tutte le domande.',
    glossario: 'Glossario', glossarioSub: 'Le parole chiave della meccanica quantistica. Nei moduli i termini sottolineati si aprono con un tocco.',
    cercaTermine: 'Cerca un termine…', vediModulo: 'Vedi il modulo',
    lineaSub: 'Le tappe della fisica quantistica, da Planck a oggi. Tocca un evento per leggere di più.',
    fatto: 'Completato',
    rallenta: '🐢 Rallenta', pausa: '⏸ Pausa', riprendi: '▶ Riprendi', schermoIntero: '⛶ Schermo intero',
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
    tab: { home: 'Home', moduli: 'Modules', percorso: 'Path', glossario: 'Glossary', storia: 'History' },
    esplora: 'Explore the modules',
    capitoli: 'Chapters',
    percorso: 'Guided path', percorsoSub: 'Twelve steps, from beginner to advanced. Each module has a short quiz: pass it to mark the step as done.',
    iniziaPercorso: '🧭 Start the path', continuaPercorso: '🧭 Continue the path', lineaTempo: '🕰️ Timeline',
    completati: 'completed', prossimo: 'Next on the path', fine: 'You have completed the path! 🎉',
    primaLeggi: 'Read first', livelloLettura: 'Reading level', semplice: '📖 Simple', approfondito: '🧮 In depth',
    notaSemplice: 'Simple mode: formulas are hidden. Switch to «In depth» to see them.',
    quiz: 'Test yourself', verifica: 'Check answers', riprova: 'Try again', punteggio: 'Correct answers',
    quizOk: 'Great! Step completed. ✅', quizQuasi: 'Almost there: reread the explanations and try again.', rispondiTutte: 'Answer every question.',
    glossario: 'Glossary', glossarioSub: 'The key words of quantum mechanics. In the modules, underlined terms open with a tap.',
    cercaTermine: 'Search a term…', vediModulo: 'See the module',
    lineaSub: 'The milestones of quantum physics, from Planck to today. Tap an event to read more.',
    fatto: 'Completed',
    rallenta: '🐢 Slow motion', pausa: '⏸ Pause', riprendi: '▶ Resume', schermoIntero: '⛶ Full screen',
  },
};

const state = {
  // lingua salvata, altrimenti quella del browser (italiano se è italiano, altrimenti inglese)
  lang: localStorage.getItem('lingua') || ((navigator.language || 'it').startsWith('it') ? 'it' : 'en'),
  moduli: [],
  filtro: '',
  filtroHome: 'tutti',
  tema: document.documentElement.dataset.tema || 'scuro',
  livello: localStorage.getItem('livelloLettura') || 'approfondito',
  percorso: [],
  glossario: [],
  eventi: [],
  progressi: JSON.parse(localStorage.getItem('progressi') || '{}'),
};

// --- Progressi (quiz superati), salvati nel browser ---
const completato = (id) => !!(state.progressi[id] && state.progressi[id].ok);
function salvaProgresso(id, giuste, totale) {
  const prima = state.progressi[id] || {};
  state.progressi[id] = { ok: prima.ok || giuste >= Math.ceil(totale * 2 / 3), migliore: Math.max(prima.migliore || 0, giuste), totale };
  localStorage.setItem('progressi', JSON.stringify(state.progressi));
}
const ordinePercorso = () => state.percorso.flatMap((s) => s.moduli);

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
  src = src.replace(/^:::approfondito[ \t]*$/gm, '<div class="approfondito">\n').replace(/^:::[ \t]*$/gm, '\n</div>');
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
    `<a href="#/percorso" data-id="percorso">🧭 ${escapeHtml(tr().percorso)}</a>` +
    `<a href="#/glossario" data-id="glossario">📖 ${escapeHtml(tr().glossario)}</a>` +
    `<a href="#/linea-del-tempo" data-id="linea-del-tempo">🕰️ ${escapeHtml(tr().lineaTempo.replace(/^\S+\s/, ''))}</a>` +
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

const PAGINE = ['percorso', 'glossario', 'linea-del-tempo'];
function paginaCorrente() {
  const p = location.hash.replace(/^#\/?/, '').split('/')[0];
  return PAGINE.includes(p) ? p : '';
}

function evidenzia() {
  const chiave = currentId() ?? paginaCorrente();
  document.querySelectorAll('#sidebar a').forEach((a) => a.classList.toggle('on', a.dataset.id === chiave));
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
      <strong>${m.icona || ''} ${escapeHtml(loc(m.titolo))}${completato(m.id) ? ` <span class="spunta" title="${escapeHtml(tr().fatto)}">✅</span>` : ''}</strong>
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
    `<section class="hero">${ATOMO_SVG}<h1>${escapeHtml(tr().titolo)}</h1><p>${escapeHtml(tr().sottotitolo)}</p>` +
    `<div class="hero-azioni"><a class="btn" href="#/percorso">${escapeHtml(ordinePercorso().some(completato) ? tr().continuaPercorso : tr().iniziaPercorso)}</a>` +
    `<a class="btn sec" href="#/linea-del-tempo">${escapeHtml(tr().lineaTempo)}</a><a class="btn sec" href="#/glossario">📖 ${escapeHtml(tr().glossario)}</a></div></section>` +
    `<div class="filtri" role="group" aria-label="${escapeHtml(tr().esplora)}">${['tutti', 'esperimento', 'teoria', 'base', 'intermedio', 'avanzato'].map(chip).join('')}</div>` +
    `<div class="grid">${elenco.map(card).join('')}</div>`;
  $('#main').querySelectorAll('[data-filtro]').forEach((b) => b.addEventListener('click', () => {
    state.filtroHome = b.dataset.filtro;
    showHome();
  }));
}

// Capitoli scorrevoli: una "linguetta" per ogni titolo di sezione del modulo.
function preparaCapitoli(main) {
  const titoli = [...main.querySelectorAll(':scope > h2, :scope > .approfondito > h2, :scope > .quiz > h2')].filter((h) => h.offsetParent !== null);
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
  (main.querySelector('.nota-semplice') || main.querySelector('.barra-modulo') || main.querySelector('.badges')).after(nav);
  let corrente = -1;
  const attiva = (i) => i !== corrente && (corrente = i, true) && chips.forEach((c, j) => {
    c.classList.toggle('on', i === j);
    if (i === j) nav.scrollTo({ left: c.offsetLeft - nav.clientWidth / 2 + c.offsetWidth / 2, behavior: 'smooth' });
  });
  // il capitolo attivo è l'ultimo titolo già passato sopra un terzo dello schermo
  let inAttesa = false;
  const aggiorna = () => {
    inAttesa = false;
    if (!nav.isConnected) { window.removeEventListener('scroll', alScroll); return; }
    let att = 0;
    titoli.forEach((h, i) => { if (h.getBoundingClientRect().top < innerHeight / 3) att = i; });
    attiva(att);
  };
  const alScroll = () => { if (!inAttesa) { inAttesa = true; requestAnimationFrame(aggiorna); } };
  window.addEventListener('scroll', alScroll, { passive: true });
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

  const trova = (c) => state.moduli.find((x) => x.id === c);
  const collegati = (m.collegati || []).map(trova).filter(Boolean);
  const prima = (m.prima || []).map(trova).filter(Boolean);
  const ordine = ordinePercorso();
  const succ = trova(ordine[ordine.indexOf(id) + 1]);
  main.className = state.livello === 'semplice' ? 'semplice' : '';
  main.innerHTML =
    (m.copertina ? copertina(m, 'copertina-modulo') : '') +
    `<h1>${m.icona || ''} ${escapeHtml(loc(m.titolo))}${completato(id) ? ' <span class="spunta">✅</span>' : ''}</h1><div class="badges">${badges(m)}</div>` +
    `<div class="barra-modulo">` +
    (prima.length ? `<p class="prima">⬅️ ${escapeHtml(tr().primaLeggi)}: ${prima.map((x) => `<a href="#/modulo/${x.id}">${x.icona || ''} ${escapeHtml(loc(x.titolo))}</a>${completato(x.id) ? ' ✅' : ''}`).join(', ')}</p>` : '') +
    `<div class="livello" role="group" aria-label="${escapeHtml(tr().livelloLettura)}">` +
    ['semplice', 'approfondito'].map((l) => `<button type="button" data-livello="${l}" class="${state.livello === l ? 'on' : ''}">${escapeHtml(tr()[l])}</button>`).join('') +
    `</div></div>` +
    (state.livello === 'semplice' ? `<p class="nota-semplice">${escapeHtml(tr().notaSemplice)}</p>` : '') +
    renderMarkdown(md) +
    (m.quiz ? `<section class="quiz" id="quiz"><h2>🧠 ${escapeHtml(tr().quiz)}</h2><div class="quiz-corpo"></div></section>` : '') +
    (succ ? `<a class="btn prossimo" href="#/modulo/${succ.id}">${escapeHtml(tr().prossimo)}: ${succ.icona || ''} ${escapeHtml(loc(succ.titolo))} →</a>` : '') +
    (collegati.length ? `<section class="related"><h2>${escapeHtml(tr().collegati)}</h2><div class="grid">${collegati.map(card).join('')}</div></section>` : '');
  main.querySelectorAll('[data-livello]').forEach((b) => b.addEventListener('click', () => {
    state.livello = b.dataset.livello;
    localStorage.setItem('livelloLettura', state.livello);
    const y = window.scrollY;
    showModulo(id).then(() => window.scrollTo(0, y));
  }));
  segnaTermini(main);
  preparaCapitoli(main);
  if (m.quiz) mostraQuiz(main.querySelector('#quiz .quiz-corpo'), id, token);

  if (m.simulazione) {
    let box = main.querySelector('#sim');
    if (!box) { box = document.createElement('div'); box.className = 'sim'; box.id = 'sim'; main.appendChild(box); }
    barraSimulazione(box);
    try {
      const mod = await import(`../moduli/${id}/sim.js`);
      if (token === ultimoCaricamento) {
        mod.default(box, state.lang);
        // rallentatore e pausa servono solo alle simulazioni animate
        if (!box.dataset.animata) box.querySelectorAll('.sim-barra .tempo').forEach((b) => b.remove());
      }
    } catch (e) {
      console.error(e);
      box.textContent = tr().erroreSim;
    }
  }
}

// --- Barra comune a tutte le simulazioni: rallenta, pausa, schermo intero ---
function barraSimulazione(box) {
  const barra = document.createElement('div');
  barra.className = 'sim-barra';
  const stato = { lento: false, pausa: false };
  const applica = () => {
    box.dataset.velocita = stato.pausa ? 0 : stato.lento ? 0.25 : 1;
    bLento.classList.toggle('on', stato.lento);
    bPausa.classList.toggle('on', stato.pausa);
    bPausa.textContent = stato.pausa ? tr().riprendi : tr().pausa;
    box.classList.toggle('in-pausa', stato.pausa);
  };
  const crea = (testo, fn) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'mini'; b.textContent = testo;
    b.addEventListener('click', fn);
    barra.appendChild(b);
    return b;
  };
  const bLento = crea(tr().rallenta, () => { stato.lento = !stato.lento; applica(); });
  const bPausa = crea(tr().pausa, () => { stato.pausa = !stato.pausa; applica(); });
  bLento.classList.add('tempo'); bPausa.classList.add('tempo');
  if (box.requestFullscreen) {
    crea(tr().schermoIntero, () => (document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen().catch(() => {})));
  }
  box.prepend(barra);
  applica();
}

// --- Glossario: i termini nel testo si aprono con un tocco ---
function segnaTermini(main) {
  if (!state.glossario.length) return;
  const voci = [];
  for (const g of state.glossario) {
    const L = g[state.lang] || g.it;
    for (const a of L.alias || [L.t]) voci.push({ a, g });
  }
  voci.sort((x, y) => y.a.length - x.a.length); // prima le espressioni più lunghe
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(?<![\\p{L}\\p{N}])(${voci.map((v) => esc(v.a)).join('|')})(?![\\p{L}\\p{N}])`, 'giu');
  const giaUsati = new Set();
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const p = n.parentElement;
      if (!p || p.closest('h1, h2, h3, a, code, .katex, .sim, .badges, .barra-modulo, .quiz, .related, .capitoli, button, .termine')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodi = [];
  while (walker.nextNode()) nodi.push(walker.currentNode);
  for (const nodo of nodi) {
    const testo = nodo.nodeValue;
    re.lastIndex = 0;
    let m, ultimo = 0, frag = null;
    while ((m = re.exec(testo))) {
      const voce = voci.find((v) => v.a.toLowerCase() === m[1].toLowerCase());
      if (!voce || giaUsati.has(voce.g.id)) continue; // solo la prima volta in cui compare
      giaUsati.add(voce.g.id);
      frag = frag || document.createDocumentFragment();
      frag.append(testo.slice(ultimo, m.index));
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'termine'; b.textContent = m[1]; b.dataset.termine = voce.g.id;
      frag.append(b);
      ultimo = m.index + m[1].length;
    }
    if (frag) { frag.append(testo.slice(ultimo)); nodo.replaceWith(frag); }
  }
  main.querySelectorAll('.termine').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); apriTermine(b); }));
}

function chiudiTermine() { document.querySelectorAll('.fumetto').forEach((f) => f.remove()); }

function apriTermine(btn) {
  const giaAperto = btn.nextElementSibling && btn.nextElementSibling.classList.contains('fumetto');
  chiudiTermine();
  if (giaAperto) return;
  const g = state.glossario.find((x) => x.id === btn.dataset.termine);
  const L = g[state.lang] || g.it;
  const f = document.createElement('span');
  f.className = 'fumetto'; f.setAttribute('role', 'note');
  const titolo = document.createElement('strong'); titolo.textContent = L.t;
  const testo = document.createElement('span'); testo.textContent = ' ' + L.d + ' ';
  const link = document.createElement('a'); link.href = `#/glossario/${g.id}`; link.textContent = `📖 ${tr().glossario}`;
  f.append(titolo, testo, link);
  btn.after(f);
}

function showGlossario(sel) {
  document.title = `${tr().glossario} · ${tr().titolo}`;
  const main = $('#main');
  main.className = '';
  const voci = [...state.glossario].sort((a, b) => loc(a).t.localeCompare(loc(b).t, state.lang));
  const scheda = (g) => {
    const L = loc(g);
    const mods = (g.moduli || []).map((id) => state.moduli.find((x) => x.id === id)).filter(Boolean);
    return `<article class="voce${g.id === sel ? ' evid' : ''}" id="voce-${g.id}" data-testo="${escapeHtml((L.t + ' ' + L.d).toLowerCase())}">
      <h3>${escapeHtml(L.t)}</h3><p>${escapeHtml(L.d)}</p>
      ${mods.length ? `<p class="mods">${mods.map((x) => `<a href="#/modulo/${x.id}">${x.icona || ''} ${escapeHtml(loc(x.titolo))}</a>`).join(' · ')}</p>` : ''}
    </article>`;
  };
  main.innerHTML = `<h1>📖 ${escapeHtml(tr().glossario)}</h1><p class="sub">${escapeHtml(tr().glossarioSub)}</p>` +
    `<input type="search" class="cerca-grande" id="cerca-gloss" placeholder="${escapeHtml(tr().cercaTermine)}">` +
    `<div class="glossario">${voci.map(scheda).join('')}</div>`;
  $('#cerca-gloss').addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    main.querySelectorAll('.voce').forEach((v) => { v.hidden = q && !v.dataset.testo.includes(q); });
  });
  if (sel) { const el = document.getElementById(`voce-${sel}`); if (el) setTimeout(() => el.scrollIntoView({ block: 'center' }), 50); }
}

function showLineaTempo() {
  document.title = `${tr().lineaTempo.replace(/^\S+\s/, '')} · ${tr().titolo}`;
  const main = $('#main');
  main.className = '';
  main.innerHTML = `<h1>${escapeHtml(tr().lineaTempo)}</h1><p class="sub">${escapeHtml(tr().lineaSub)}</p>` +
    `<ol class="linea">${state.eventi.map((e, i) => {
      const L = loc(e);
      const m = e.modulo && state.moduli.find((x) => x.id === e.modulo);
      return `<li class="evento" style="--i:${i}">
        <button type="button" class="evento-testa" aria-expanded="false"><span class="anno">${e.anno}</span><span class="tit">${m ? m.icona + ' ' : ''}${escapeHtml(L.t)}</span></button>
        <div class="evento-corpo" hidden><p>${escapeHtml(L.d)}</p>${m ? `<a href="#/modulo/${m.id}">${escapeHtml(tr().vediModulo)}: ${escapeHtml(loc(m.titolo))} →</a>` : ''}</div>
      </li>`;
    }).join('')}</ol>`;
  main.querySelectorAll('.evento-testa').forEach((b) => b.addEventListener('click', () => {
    const corpo = b.nextElementSibling;
    corpo.hidden = !corpo.hidden;
    b.setAttribute('aria-expanded', String(!corpo.hidden));
    b.parentElement.classList.toggle('aperto', !corpo.hidden);
  }));
}

function showPercorso() {
  document.title = `${tr().percorso} · ${tr().titolo}`;
  const main = $('#main');
  main.className = '';
  const ordine = ordinePercorso();
  const fatti = ordine.filter(completato).length;
  const prossimo = ordine.find((id) => !completato(id));
  let n = 0;
  main.innerHTML = `<h1>🧭 ${escapeHtml(tr().percorso)}</h1><p class="sub">${escapeHtml(tr().percorsoSub)}</p>` +
    `<div class="avanzamento"><div class="barra"><span style="width:${(fatti / ordine.length) * 100}%"></span></div><b>${fatti}/${ordine.length}</b> ${escapeHtml(tr().completati)}</div>` +
    (fatti === ordine.length ? `<p class="evviva">${escapeHtml(tr().fine)}</p>` : '') +
    state.percorso.map((sez) => `<h2>${escapeHtml(loc(sez.titolo))}</h2><ol class="tappe">${sez.moduli.map((id) => {
      const m = state.moduli.find((x) => x.id === id);
      n++;
      if (!m) return '';
      const stato = completato(id) ? 'fatto' : id === prossimo ? 'ora' : '';
      return `<li class="tappa ${stato}"><a href="#/modulo/${id}"><span class="num">${completato(id) ? '✓' : n}</span>
        <span class="info"><strong>${m.icona || ''} ${escapeHtml(loc(m.titolo))}</strong><span class="s">${escapeHtml(loc(m.sommario))}</span>
        <span class="badges">${badges(m, true)}</span></span></a></li>`;
    }).join('')}</ol>`).join('');
}

// --- Quiz di fine modulo ---
async function mostraQuiz(box, id, token) {
  let dati;
  try { dati = await (await fetch(`moduli/${id}/quiz.json`)).json(); } catch (e) { box.parentElement.remove(); return; }
  if (token !== ultimoCaricamento) return;
  const domande = dati[state.lang] || dati.it;
  // mescola le risposte, ricordando qual è quella giusta
  const mescolate = domande.map((q) => {
    const ordine = q.r.map((_, i) => i).sort(() => Math.random() - 0.5);
    return { ...q, ordine };
  });
  box.innerHTML = mescolate.map((q, i) => `
    <fieldset class="domanda" data-i="${i}"><legend>${i + 1}. ${escapeHtml(q.d)}</legend>
      ${q.ordine.map((k) => `<label class="risposta"><input type="radio" name="q${i}" value="${k}"><span>${escapeHtml(q.r[k])}</span></label>`).join('')}
      <p class="perche" hidden></p>
    </fieldset>`).join('') +
    `<div class="quiz-azioni"><button type="button" class="btn" id="verifica">${escapeHtml(tr().verifica)}</button><span class="esito" id="esito"></span></div>`;
  const bottone = box.querySelector('#verifica');
  let verificato = false;
  bottone.addEventListener('click', () => {
    if (verificato) { mostraQuiz(box, id, token); return; }
    const scelte = mescolate.map((_, i) => box.querySelector(`input[name=q${i}]:checked`));
    if (scelte.some((x) => !x)) { box.querySelector('#esito').textContent = tr().rispondiTutte; return; }
    let giuste = 0;
    mescolate.forEach((q, i) => {
      const fs = box.querySelector(`.domanda[data-i="${i}"]`);
      const ok = Number(scelte[i].value) === q.ok;
      if (ok) giuste++;
      fs.classList.add(ok ? 'giusta' : 'sbagliata');
      fs.querySelectorAll('input').forEach((inp) => {
        inp.disabled = true;
        if (Number(inp.value) === q.ok) inp.parentElement.classList.add('corretta');
      });
      const p = fs.querySelector('.perche');
      p.textContent = (ok ? '✅ ' : '❌ ') + q.perche;
      p.hidden = false;
    });
    salvaProgresso(id, giuste, mescolate.length);
    const superato = giuste >= Math.ceil(mescolate.length * 2 / 3);
    box.querySelector('#esito').innerHTML = `${escapeHtml(tr().punteggio)}: <b>${giuste}/${mescolate.length}</b> · ${escapeHtml(superato ? tr().quizOk : tr().quizQuasi)}`;
    verificato = true;
    bottone.textContent = tr().riprova;
    bottone.classList.add('sec');
    buildSidebar();
  });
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
  const pag = paginaCorrente() || (id ? '' : 'home');
  const attiva = { home: 'home', percorso: 'percorso', glossario: 'glossario', 'linea-del-tempo': 'storia' }[pag];
  const voce = (k, ico, href) => href
    ? `<a href="${href}" data-tab="${k}" class="${attiva === k ? 'on' : ''}"><span class="i">${ico}</span>${escapeHtml(tr().tab[k])}</a>`
    : `<button type="button" data-tab="${k}"><span class="i">${ico}</span>${escapeHtml(tr().tab[k])}</button>`;
  $('#tabbar').innerHTML = voce('home', '🏠', '#/') + voce('moduli', '📚') + voce('percorso', '🧭', '#/percorso') +
    voce('glossario', '📖', '#/glossario') + voce('storia', '🕰️', '#/linea-del-tempo');
  $('#tabbar [data-tab=moduli]').addEventListener('click', () => apriMenu(!$('#sidebar').classList.contains('open')));
}

function route() {
  const id = currentId();
  evidenzia();
  apriMenu(false);
  buildTabbar();
  chiudiTermine();
  const pag = paginaCorrente();
  if (id) showModulo(id);
  else if (pag === 'percorso') showPercorso();
  else if (pag === 'glossario') showGlossario(location.hash.split('/')[2]);
  else if (pag === 'linea-del-tempo') showLineaTempo();
  else showHome();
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
  document.addEventListener('click', (e) => { if (!e.target.closest('.fumetto, .termine')) chiudiTermine(); });
  const leggi = (url) => fetch(url).then((r) => r.json()).catch(() => ({}));
  const [indice, gloss, linea] = await Promise.all([leggi('moduli.json'), leggi('glossario.json'), leggi('linea-tempo.json')]);
  state.moduli = indice.moduli || [];
  state.percorso = indice.percorso || [];
  state.glossario = gloss.termini || [];
  state.eventi = linea.eventi || [];
  setLang(state.lang);
}

init();
