// Simulazione in tre versioni (come nelle lezioni di Feynman): proiettili, onde d'acqua, elettroni.
// Elettroni: particelle che arrivano una alla volta sullo schermo.
// La probabilità di arrivo in x è |ψ(x)|² = inviluppo di singola fenditura × frange cos².
import { lingua, colori, tela, comandi, cursore, spunta, scelta, pulsante, lettura, ciclo, alRidimensionamento } from '../../assets/sim-utils.js';

const T = {
  it: {
    dist: 'Distanza fenditure', larg: 'Larghezza fenditura', lambda: 'Lunghezza d\'onda',
    vel: 'Particelle al secondo', rivelatore: 'Rivelatore "da quale fenditura?"', teoria: 'Mostra curva teorica',
    pausa: 'Pausa', avvia: 'Avvia', reset: 'Azzera', uno: 'Spara 1 particella',
    vista: 'Apparato visto dall\'alto', sorgente: 'Sorgente', fend: 'Doppia fenditura', schermoL: 'Schermo',
    arrivate: 'Particelle arrivate', schermo: 'Schermo (ogni punto = una particella)', istogramma: 'Conteggi',
    conRiv: 'Rivelatore acceso: le frange scompaiono, restano due "mucchi" sovrapposti.',
    senzaRiv: 'Nessun rivelatore: ogni particella interferisce con sé stessa e compaiono le frange.',
    modo: 'Che cosa spariamo?', modi: [['proiettili', '🔫 Proiettili'], ['acqua', '🌊 Onde d\'acqua'], ['elettroni', '⚛️ Elettroni']],
    srcNome: { proiettili: 'Fucile', acqua: 'Onde', elettroni: 'Sorgente' },
    intensitaL: 'Intensità dell\'onda (altezza al quadrato)', schermoAcqua: 'Riva (più chiaro = onde più alte)',
    notaProiettili: 'Proiettili: ognuno passa da UNA fenditura. Sullo schermo si formano due mucchi, uno dietro ogni fenditura, che si sommano. Nessuna frangia.',
    notaAcqua: 'Onde d\'acqua: l\'onda passa da ENTRAMBE le fenditure. Le due onde si sommano o si cancellano: frange. L\'energia arriva in modo continuo, non a colpi.',
  },
  en: {
    dist: 'Slit separation', larg: 'Slit width', lambda: 'Wavelength',
    vel: 'Particles per second', rivelatore: '"Which slit?" detector', teoria: 'Show theoretical curve',
    pausa: 'Pause', avvia: 'Start', reset: 'Reset', uno: 'Fire 1 particle',
    vista: 'Apparatus seen from above', sorgente: 'Source', fend: 'Double slit', schermoL: 'Screen',
    arrivate: 'Particles detected', schermo: 'Screen (each dot = one particle)', istogramma: 'Counts',
    conRiv: 'Detector on: the fringes vanish, leaving two overlapping "piles".',
    senzaRiv: 'No detector: each particle interferes with itself and fringes appear.',
    modo: 'What do we fire?', modi: [['proiettili', '🔫 Bullets'], ['acqua', '🌊 Water waves'], ['elettroni', '⚛️ Electrons']],
    srcNome: { proiettili: 'Gun', acqua: 'Waves', elettroni: 'Source' },
    intensitaL: 'Wave intensity (height squared)', schermoAcqua: 'Shore (brighter = higher waves)',
    notaProiettili: 'Bullets: each one goes through ONE slit. Two piles form on the screen, one behind each slit, and they simply add up. No fringes.',
    notaAcqua: 'Water waves: the wave goes through BOTH slits. The two waves add up or cancel out: fringes. Energy arrives continuously, not in lumps.',
  },
};

const BIN = 160;

export default function avvia(box, lang) {
  const t = lingua(T, lang);
  const p = { modo: 'elettroni', d: 5, a: 1, lambda: 550, rate: 40, rivelatore: false, teoria: true, attiva: true };
  let conteggi = new Array(BIN).fill(0);
  let totale = 0;
  let accumulo = 0;

  let volo = []; // particelle in viaggio verso lo schermo
  let fase = 0; // per l'animazione delle onde
  const lampo = { '-1': 0, '1': 0 }; // il rivelatore si illumina
  const app = tela(box, 240);
  const schermo = tela(box, 150);
  schermo.canvas.style.marginTop = '8px';
  const isto = tela(box, 170);
  isto.canvas.style.marginTop = '8px';
  const c0 = comandi(box);
  box.insertBefore(c0, app.canvas);
  scelta(c0, t.modo, t.modi, p.modo, (v) => { p.modo = v; aggiornaComandi(); azzera(); });
  const c1 = comandi(box);
  cursore(c1, { etichetta: t.dist, min: 2, max: 10, passo: 0.5, valore: p.d, formato: (v) => v.toFixed(1), onInput: (v) => { p.d = v; azzera(); } });
  cursore(c1, { etichetta: t.larg, min: 0.4, max: 2, passo: 0.1, valore: p.a, formato: (v) => v.toFixed(1), onInput: (v) => { p.a = v; azzera(); } });
  const cLambda = cursore(c1, { etichetta: t.lambda, min: 400, max: 700, passo: 10, valore: p.lambda, formato: (v) => v + ' nm', onInput: (v) => { p.lambda = v; azzera(); } });
  const cVel = cursore(c1, { etichetta: t.vel, min: 1, max: 2000, valore: p.rate, onInput: (v) => { p.rate = v; } });
  const c2 = comandi(box);
  const chkRiv = spunta(c2, t.rivelatore, p.rivelatore, (v) => { p.rivelatore = v; azzera(); });
  spunta(c2, t.teoria, p.teoria, (v) => { p.teoria = v; disegnaIsto(); });
  const bPausa = pulsante(c2, t.pausa, () => { p.attiva = !p.attiva; bPausa.textContent = p.attiva ? t.pausa : t.avvia; });
  const bUno = pulsante(c2, t.uno, () => { spara(1); disegnaIsto(); }, true);
  pulsante(c2, t.reset, azzera, true);
  const out = lettura(box);

  function aggiornaComandi() {
    cLambda.input.disabled = p.modo === 'proiettili';
    chkRiv.disabled = p.modo !== 'elettroni';
    chkRiv.parentElement.style.opacity = p.modo === 'elettroni' ? 1 : 0.4;
    for (const el of [cVel.input, bUno, bPausa]) el.disabled = p.modo === 'acqua';
  }
  // in modalità acqua e proiettili il rivelatore non c'entra
  const conRiv = () => p.modo === 'elettroni' && p.rivelatore;
  // traiettoria "attraverso una sola fenditura": proiettili, o elettroni osservati
  const unaFenditura = () => p.modo === 'proiettili' || conRiv();
  const colore = () => (p.modo === 'proiettili' ? '#c3c7d4' : p.modo === 'acqua' ? '#4aa8ff' : coloreOnda(p.lambda));

  // Intensità relativa nel punto u ∈ [-1, 1] dello schermo (massimo = 1).
  function intensita(u) {
    if (p.modo === 'proiettili') {
      // due mucchi, uno dietro ogni fenditura: le probabilità si sommano e basta
      const c = p.d * 0.08, sg = 0.06 + p.a * 0.07;
      const g = (x) => Math.exp(-(x * x) / (2 * sg * sg));
      return (g(u - c) + g(u + c)) / 2;
    }
    const S = 0.5 * 550 / p.lambda; // scala: con λ più corta le frange si stringono
    const beta = Math.PI * p.a * u * S;
    const alfa = Math.PI * p.d * u * S;
    const sinc = beta === 0 ? 1 : Math.sin(beta) / beta;
    const env = sinc * sinc;
    return conRiv() ? env : env * Math.cos(alfa) ** 2;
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
    if (p.modo === 'acqua') return;
    for (let k = 0; k < n; k++) {
      let u;
      // campionamento per rigetto: proponi u a caso, accetta con probabilità I(u)
      do { u = Math.random() * 2 - 1; } while (Math.random() > intensita(u));
      // se non ci sono troppe particelle in volo la si fa viaggiare, altrimenti arriva subito
      if (volo.length < 24) volo.push({ u, fend: p.modo === 'proiettili' ? (u >= 0 ? 1 : -1) : Math.random() < 0.5 ? -1 : 1, t: 0 });
      else registra(u);
    }
  }

  function registra(u) {
    const { ctx, w, h } = schermo;
    ctx.fillStyle = colore();
    {
      const i = Math.min(BIN - 1, Math.floor((u + 1) / 2 * BIN));
      conteggi[i]++;
      totale++;
      ctx.globalAlpha = 0.8;
      ctx.fillRect((u + 1) / 2 * w, 18 + Math.random() * (h - 26), 1.6, 1.6);
    }
    ctx.globalAlpha = 1;
  }

  // Vista dall'alto: sorgente → barriera con due fenditure → schermo
  function disegnaApparato() {
    const { ctx, w, h } = app;
    const c = colori();
    const col = colore();
    ctx.fillStyle = '#05070f';
    ctx.fillRect(0, 0, w, h);
    const hc = h / 2 + 6;
    const xs = 52, xb = Math.round(w * 0.36), xsc = w - 34;
    const Y = (u) => hc + u * (h / 2 - 18);
    const dpx = p.d * 8.5;      // metà distanza tra le fenditure, in pixel
    const ap = p.a * 5 + 2;     // metà apertura di una fenditura
    const yF = (f) => hc + f * dpx;
    ctx.font = '12px system-ui';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#9aa3c7';
    ctx.textAlign = 'left';
    ctx.fillText(t.vista, 8, 14);
    ctx.textAlign = 'center';

    // onde che escono dalle due fenditure (senza rivelatore)
    if (!unaFenditura()) {
      const passo = 14 * p.lambda / 550;
      if (p.modo === 'acqua') {
        // onde continue anche dalla sorgente alla barriera
        ctx.save();
        ctx.beginPath(); ctx.rect(xs, 0, xb - xs - 4, h); ctx.clip();
        ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.globalAlpha = 0.5;
        for (let r = (fase * 40) % passo; r < xb - xs + 10; r += passo) { ctx.beginPath(); ctx.arc(xs - 20, hc, r + 20, -0.9, 0.9); ctx.stroke(); }
        ctx.restore();
      }
      ctx.save();
      ctx.beginPath(); ctx.rect(xb + 5, 0, xsc - xb - 5, h); ctx.clip();
      ctx.strokeStyle = col; ctx.lineWidth = 1;
      for (const f of [-1, 1]) {
        for (let r = (fase * 40) % passo; r < xsc - xb; r += passo) {
          ctx.globalAlpha = (p.modo === 'acqua' ? 0.6 : 0.28) * (1 - r / (xsc - xb));
          ctx.beginPath(); ctx.arc(xb, yF(f), r, -1.2, 1.2); ctx.stroke();
        }
      }
      ctx.restore();
      ctx.globalAlpha = 1;
    }

    // sorgente
    ctx.fillStyle = '#2c3360';
    ctx.fillRect(10, hc - 16, xs - 14, 32);
    ctx.fillStyle = '#e6e8f2';
    ctx.fillText({ proiettili: '•••', acqua: '≈≈', elettroni: 'e⁻' }[p.modo], 10 + (xs - 14) / 2, hc + 4);
    ctx.fillStyle = '#9aa3c7';
    ctx.fillText(t.srcNome[p.modo], 10 + (xs - 14) / 2, hc + 32);

    // barriera con le due fenditure
    ctx.fillStyle = '#c9cfe8';
    const segmenti = [[22, yF(-1) - ap], [yF(-1) + ap, yF(1) - ap], [yF(1) + ap, h - 6]];
    for (const [a, b] of segmenti) if (b > a) ctx.fillRect(xb - 4, a, 8, b - a);
    ctx.fillStyle = '#9aa3c7';
    ctx.fillText(t.fend, xb, 14 + 0);
    // rivelatori "da quale fenditura?"
    if (conRiv()) {
      for (const f of [-1, 1]) {
        const acceso = lampo[f] > 0;
        ctx.fillStyle = acceso ? '#ffd166' : '#555c80';
        ctx.beginPath(); ctx.arc(xb - 20, yF(f), acceso ? 7 : 5, 0, 2 * Math.PI); ctx.fill();
        if (acceso) { ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.arc(xb - 20, yF(f), 14, 0, 2 * Math.PI); ctx.fill(); ctx.globalAlpha = 1; }
      }
    }

    // schermo con i conteggi accumulati
    ctx.fillStyle = '#c9cfe8';
    ctx.fillRect(xsc, 22, 5, h - 28);
    const max = Math.max(1, ...conteggi);
    ctx.fillStyle = col;
    for (let i = 0; i < BIN; i++) {
      const u = (i + 0.5) / BIN * 2 - 1;
      const v = p.modo === 'acqua' ? intensita(u) : conteggi[i] / max;
      if (!v) continue;
      const len = v * 30;
      ctx.globalAlpha = 0.85;
      ctx.fillRect(xsc - len, Y(u) - 1, len, 2);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#9aa3c7';
    ctx.save(); ctx.translate(xsc + 20, hc); ctx.rotate(-Math.PI / 2); ctx.fillText(t.schermoL, 0, 0); ctx.restore();

    // particelle in volo
    for (const q of volo) {
      let x, y;
      if (q.t < 0.45) {
        const s = q.t / 0.45;
        const yArr = unaFenditura() ? yF(q.fend) : hc;
        x = xs + (xb - xs) * s; y = hc + (yArr - hc) * s;
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(x, y, 3.5, 0, 2 * Math.PI); ctx.fill();
      } else if (unaFenditura()) {
        // proiettili, o elettroni con il rivelatore: si sa da dove è passata, va dritta verso lo schermo
        const s = Math.max(0, (q.t - 0.45) / 0.55);
        x = xb + (xsc - xb) * s; y = yF(q.fend) + (Y(q.u) - yF(q.fend)) * s;
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(x, y, 3.5, 0, 2 * Math.PI); ctx.fill();
      } else {
        // senza rivelatore: un'onda passa da ENTRAMBE le fenditure
        const s = Math.max(0, (q.t - 0.45) / 0.55);
        ctx.save();
        ctx.beginPath(); ctx.rect(xb + 4, 0, xsc - xb, h); ctx.clip();
        ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.globalAlpha = 0.9 * (1 - s) + 0.1;
        for (const f of [-1, 1]) { ctx.beginPath(); ctx.arc(xb, yF(f), Math.max(0, s * (xsc - xb)), -1.3, 1.3); ctx.stroke(); }
        ctx.restore();
      }
    }
    // punto d'arrivo appena registrato
    ctx.globalAlpha = 1;
  }

  function aggiornaVolo(dt) {
    fase += dt;
    for (const f of ['-1', '1']) lampo[f] = Math.max(0, lampo[f] - dt);
    for (const q of volo) {
      const prima = q.t;
      q.t += dt / 1.1;
      if (prima < 0.45 && q.t >= 0.45 && conRiv()) lampo[q.fend] = 0.25;
      if (q.t >= 1) { registra(q.u); q.arrivata = true; }
    }
    if (volo.some((q) => q.arrivata)) { volo = volo.filter((q) => !q.arrivata); disegnaIsto(); }
  }

  function sfondoSchermo() {
    const { ctx, w, h } = schermo;
    ctx.fillStyle = '#05070f'; // schermo scuro, come un vero rivelatore
    ctx.fillRect(0, 0, w, h);
    if (p.modo === 'acqua') {
      // l'onda arriva in modo continuo: bande più o meno chiare
      ctx.fillStyle = colore();
      for (let x = 0; x < w; x++) {
        ctx.globalAlpha = intensita((x + 0.5) / w * 2 - 1);
        ctx.fillRect(x, 18, 1, h - 22);
      }
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = '#9aa3c7';
    ctx.font = '12px system-ui';
    ctx.fillText(p.modo === 'acqua' ? t.schermoAcqua : t.schermo, 8, 13);
  }

  function disegnaIsto() {
    const { ctx, w, h } = isto;
    const c = colori();
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = c.muted;
    ctx.font = '12px system-ui';
    if (p.modo === 'acqua') {
      ctx.fillText(t.intensitaL, 8, 13);
      ctx.beginPath(); ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 2) ctx.lineTo(x, h - intensita(x / w * 2 - 1) * (h - 24));
      ctx.lineTo(w, h); ctx.fillStyle = colore() + '88'; ctx.fill();
      ctx.strokeStyle = colore(); ctx.lineWidth = 2; ctx.stroke();
      out.innerHTML = t.notaAcqua;
      return;
    }
    ctx.fillText(t.istogramma, 8, 13);
    const max = Math.max(1, ...conteggi);
    const bw = w / BIN;
    ctx.fillStyle = p.modo === 'proiettili' ? '#8a90a6' : c.accent;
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
    out.innerHTML = `${t.arrivate}: <b>${totale.toLocaleString(lang)}</b> · ${p.modo === 'proiettili' ? t.notaProiettili : conRiv() ? t.conRiv : t.senzaRiv}`;
  }

  function azzera() {
    conteggi = new Array(BIN).fill(0);
    totale = 0;
    volo = [];
    sfondoSchermo();
    disegnaIsto();
  }

  aggiornaComandi();
  alRidimensionamento(box, () => { app.adatta(); schermo.adatta(); isto.adatta(); azzera(); });
  azzera();

  ciclo(box, (dt) => {
    aggiornaVolo(dt);
    disegnaApparato();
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
