// Piccoli strumenti condivisi dalle simulazioni dei moduli.
// Ogni modulo può usarli con: import { ... } from '../../assets/sim-utils.js';

/** Restituisce la traduzione giusta da un dizionario { it: {...}, en: {...} }. */
export function lingua(dict, lang) {
  return dict[lang] || dict.it;
}

/** Colori del tema corrente (letti dalle variabili CSS). */
export function colori() {
  const cs = getComputedStyle(document.documentElement);
  const v = (n) => cs.getPropertyValue(n).trim();
  return { bg: v('--bg'), card: v('--card'), line: v('--line'), text: v('--text'), muted: v('--muted'),
    accent: v('--accent'), accent2: v('--accent2'), accent3: v('--accent3'), ok: v('--ok'), bad: v('--bad') };
}

/** Crea un canvas nitido anche su schermi ad alta densità. */
export function tela(parent, altezza = 300) {
  const canvas = document.createElement('canvas');
  canvas.className = 'sim-canvas';
  canvas.style.height = altezza + 'px';
  parent.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const t = {
    canvas, ctx, w: 0, h: altezza,
    adatta() {
      const dpr = window.devicePixelRatio || 1;
      t.w = canvas.clientWidth || 600;
      canvas.width = Math.round(t.w * dpr);
      canvas.height = Math.round(altezza * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },
  };
  t.adatta();
  return t;
}

/** Contenitore per i comandi. */
export function comandi(parent) {
  const d = document.createElement('div');
  d.className = 'sim-controls';
  parent.appendChild(d);
  return d;
}

/** Cursore con etichetta e valore. */
export function cursore(parent, { etichetta, min, max, passo = 1, valore, formato = (v) => v, onInput }) {
  const l = document.createElement('label');
  const span = document.createElement('span');
  const input = document.createElement('input');
  Object.assign(input, { type: 'range', min, max, step: passo, value: valore });
  const agg = () => { span.textContent = `${etichetta}: ${formato(Number(input.value))}`; };
  input.addEventListener('input', () => { agg(); onInput && onInput(Number(input.value)); });
  agg();
  l.append(span, input);
  parent.appendChild(l);
  return { input, get valore() { return Number(input.value); }, set valore(v) { input.value = v; agg(); } };
}

/** Casella di spunta. */
export function spunta(parent, etichetta, attiva, onChange) {
  const l = document.createElement('label');
  l.className = 'chk';
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.checked = attiva;
  input.addEventListener('change', () => onChange(input.checked));
  l.append(input, document.createTextNode(etichetta));
  parent.appendChild(l);
  return input;
}

/** Menu a tendina: opzioni = [[valore, testo], ...] */
export function scelta(parent, etichetta, opzioni, valore, onChange) {
  const l = document.createElement('label');
  const sel = document.createElement('select');
  for (const [v, t] of opzioni) {
    const o = document.createElement('option');
    o.value = v; o.textContent = t;
    sel.appendChild(o);
  }
  sel.value = valore;
  sel.addEventListener('change', () => onChange(sel.value));
  l.append(document.createTextNode(etichetta), sel);
  parent.appendChild(l);
  return sel;
}

/** Pulsante. */
export function pulsante(parent, testo, onClick, secondario = false) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = testo;
  if (secondario) b.className = 'sec';
  b.addEventListener('click', onClick);
  parent.appendChild(b);
  return b;
}

/** Riga di testo per mostrare risultati. */
export function lettura(parent) {
  const d = document.createElement('div');
  d.className = 'sim-readout';
  parent.appendChild(d);
  return d;
}

/**
 * Ciclo di animazione che si ferma da solo quando l'elemento esce dalla pagina
 * (cioè quando l'utente apre un altro modulo). Il tempo dt passato a fn è già
 * moltiplicato per la velocità scelta dall'utente (rallentatore o pausa).
 */
export function ciclo(elemento, fn) {
  let prima = performance.now();
  // velocità scelta con i pulsanti "Rallenta" e "Pausa" del riquadro (1, 0,25 oppure 0)
  const riquadro = elemento.closest('.sim') || elemento;
  riquadro.dataset.animata = '1';
  function passo(ora) {
    if (!elemento.isConnected) return;
    const vel = riquadro.dataset.velocita === undefined ? 1 : Number(riquadro.dataset.velocita);
    fn(Math.max(0, Math.min((ora - prima) / 1000, 0.1)) * vel);
    prima = ora;
    requestAnimationFrame(passo);
  }
  requestAnimationFrame(passo);
}

/** Ridisegna quando cambia la larghezza dell'elemento. */
export function alRidimensionamento(elemento, fn) {
  let ultima = elemento.clientWidth;
  const ro = new ResizeObserver(() => {
    if (!elemento.isConnected) { ro.disconnect(); return; }
    if (elemento.clientWidth !== ultima) { ultima = elemento.clientWidth; fn(); }
  });
  ro.observe(elemento);
}

/** Numero casuale con distribuzione normale (Box-Muller). */
export function gauss() {
  let u = 0;
  while (u === 0) u = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random());
}
