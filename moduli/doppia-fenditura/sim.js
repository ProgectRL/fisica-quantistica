// Simulazione: particelle che arrivano una alla volta sullo schermo.
// La probabilità di arrivo in x è |ψ(x)|² = inviluppo di singola fenditura × frange cos².
import { lingua, colori, tela, comandi, cursore, spunta, pulsante, lettura, ciclo, alRidimensionamento } from '../../assets/sim-utils.js';

const T = {
  it: {
    dist: 'Distanza fenditure', larg: 'Larghezza fenditura', lambda: 'Lunghezza d\'onda',
    vel: 'Particelle al secondo', rivelatore: 'Rivelatore "da quale fenditura?"', teoria: 'Mostra curva teorica',
    pausa: 'Pausa', avvia: 'Avvia', reset: 'Azzera', uno: 'Spara 1 particella',
    arrivate: 'Particelle arrivate', schermo: 'Schermo (ogni punto = una particella)', istogramma: 'Conteggi',
    conRiv: 'Rivelatore acceso: le frange scompaiono, restano due "mucchi" sovrapposti.',
    senzaRiv: 'Nessun rivelatore: ogni particella interferisce con sé stessa e compaiono le frange.',
  },
  en: {
    dist: 'Slit separation', larg: 'Slit width', lambda: 'Wavelength',
    vel: 'Particles per second', rivelatore: '"Which slit?" detector', teoria: 'Show theoretical curve',
    pausa: 'Pause', avvia: 'Start', reset: 'Reset', uno: 'Fire 1 particle',
    arrivate: 'Particles detected', schermo: 'Screen (each dot = one particle)', istogramma: 'Counts',
    conRiv: 'Detector on: the fringes vanish, leaving two overlapping "piles".',
    senzaRiv: 'No detector: each particle interferes with itself and fringes appear.',
  },
};

const BIN = 160;

export default function avvia(box, lang) {
  const t = lingua(T, lang);
  const p = { d: 5, a: 1, lambda: 550, rate: 40, rivelatore: false, teoria: true, attiva: true };
  let conteggi = new Array(BIN).fill(0);
  let totale = 0;
  let accumulo = 0;

  const schermo = tela(box, 170);
  const isto = tela(box, 170);
  isto.canvas.style.marginTop = '8px';
  const c1 = comandi(box);
  cursore(c1, { etichetta: t.dist, min: 2, max: 10, passo: 0.5, valore: p.d, formato: (v) => v.toFixed(1), onInput: (v) => { p.d = v; azzera(); } });
  cursore(c1, { etichetta: t.larg, min: 0.4, max: 2, passo: 0.1, valore: p.a, formato: (v) => v.toFixed(1), onInput: (v) => { p.a = v; azzera(); } });
  cursore(c1, { etichetta: t.lambda, min: 400, max: 700, passo: 10, valore: p.lambda, formato: (v) => v + ' nm', onInput: (v) => { p.lambda = v; azzera(); } });
  cursore(c1, { etichetta: t.vel, min: 1, max: 2000, valore: p.rate, onInput: (v) => { p.rate = v; } });
  const c2 = comandi(box);
  spunta(c2, t.rivelatore, p.rivelatore, (v) => { p.rivelatore = v; azzera(); });
  spunta(c2, t.teoria, p.teoria, (v) => { p.teoria = v; disegnaIsto(); });
  const bPausa = pulsante(c2, t.pausa, () => { p.attiva = !p.attiva; bPausa.textContent = p.attiva ? t.pausa : t.avvia; });
  pulsante(c2, t.uno, () => { spara(1); disegnaIsto(); }, true);
  pulsante(c2, t.reset, azzera, true);
  const out = lettura(box);

  // Intensità relativa nel punto u ∈ [-1, 1] dello schermo (massimo = 1).
  function intensita(u) {
    const S = 0.5 * 550 / p.lambda; // scala: con λ più corta le frange si stringono
    const beta = Math.PI * p.a * u * S;
    const alfa = Math.PI * p.d * u * S;
    const sinc = beta === 0 ? 1 : Math.sin(beta) / beta;
    const env = sinc * sinc;
    return p.rivelatore ? env : env * Math.cos(alfa) ** 2;
  }

  function coloreOnda(nm) {
    // approssimazione semplice dello spettro visibile
    let r = 0, g = 0, b = 0;
    if (nm < 440) { r = (440 - nm) / 60; b = 1; }
    else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
    else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
    else if (nm < 645) { r = 1; g = (645 - nm) / 65; }
    else r = 1;
    return `rgb(${Math.round(255 * r)},${Math.round(255 * g)},${Math.round(255 * b)})`;
  }

  function spara(n) {
    const { ctx, w, h } = schermo;
    ctx.fillStyle = coloreOnda(p.lambda);
    for (let k = 0; k < n; k++) {
      let u;
      // campionamento per rigetto: proponi u a caso, accetta con probabilità I(u)
      do { u = Math.random() * 2 - 1; } while (Math.random() > intensita(u));
      const i = Math.min(BIN - 1, Math.floor((u + 1) / 2 * BIN));
      conteggi[i]++;
      totale++;
      ctx.globalAlpha = 0.8;
      ctx.fillRect((u + 1) / 2 * w, 18 + Math.random() * (h - 26), 1.6, 1.6);
    }
    ctx.globalAlpha = 1;
  }

  function sfondoSchermo() {
    const { ctx, w, h } = schermo;
    ctx.fillStyle = '#05070f'; // schermo scuro, come un vero rivelatore
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#9aa3c7';
    ctx.font = '12px system-ui';
    ctx.fillText(t.schermo, 8, 13);
  }

  function disegnaIsto() {
    const { ctx, w, h } = isto;
    const c = colori();
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = c.muted;
    ctx.font = '12px system-ui';
    ctx.fillText(t.istogramma, 8, 13);
    const max = Math.max(1, ...conteggi);
    const bw = w / BIN;
    ctx.fillStyle = c.accent;
    for (let i = 0; i < BIN; i++) {
      const bh = (conteggi[i] / max) * (h - 24);
      ctx.fillRect(i * bw, h - bh, Math.max(1, bw - 0.5), bh);
    }
    if (p.teoria && totale > 0) {
      // curva attesa, normalizzata sullo stesso massimo dell'istogramma
      let somma = 0;
      const val = [];
      for (let i = 0; i < BIN; i++) { const v = intensita((i + 0.5) / BIN * 2 - 1); val.push(v); somma += v; }
      const attesoMax = Math.max(...val) / somma * totale;
      const scala = (h - 24) / Math.max(max, attesoMax);
      ctx.strokeStyle = c.accent2;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < BIN; i++) {
        const y = h - (val[i] / somma * totale) * scala;
        i ? ctx.lineTo((i + 0.5) * bw, y) : ctx.moveTo((i + 0.5) * bw, y);
      }
      ctx.stroke();
    }
    out.innerHTML = `${t.arrivate}: <b>${totale.toLocaleString(lang)}</b> · ${p.rivelatore ? t.conRiv : t.senzaRiv}`;
  }

  function azzera() {
    conteggi = new Array(BIN).fill(0);
    totale = 0;
    sfondoSchermo();
    disegnaIsto();
  }

  alRidimensionamento(box, () => { schermo.adatta(); isto.adatta(); azzera(); });
  azzera();

  ciclo(box, (dt) => {
    if (!p.attiva) return;
    accumulo += p.rate * dt;
    const n = Math.floor(accumulo);
    if (n > 0) {
      accumulo -= n;
      spara(n);
      disegnaIsto();
    }
  });
}
