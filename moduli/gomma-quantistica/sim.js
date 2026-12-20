// Simulazione: gomma quantistica con fotoni e polarizzatori (schema di Walborn e colleghi, 2002).
// Fenditura sinistra: polarizzatore orizzontale (H). Fenditura destra: verticale (V).
// Così ogni fotone porta con sé l'informazione "da quale fenditura" e le frange spariscono.
// Un polarizzatore a 45° davanti allo schermo cancella l'informazione: le frange tornano.
import { lingua, colori, tela, comandi, scelta, cursore, pulsante, spunta, lettura, ciclo, alRidimensionamento } from '../../assets/sim-utils.js';

const T = {
  it: {
    config: 'Configurazione', conf: [
      ['libero', '1 · Nessun marcatore'],
      ['marcato', '2 · Marcatori H e V sulle fenditure'],
      ['gomma', '3 · Marcatori + gomma (polarizzatore)'],
    ],
    angolo: 'Angolo della gomma', vel: 'Fotoni al secondo', teoria: 'Mostra curva teorica', azzera: 'Azzera',
    schermo: 'Schermo (ogni punto = un fotone)', conteggi: 'Conteggi', arrivati: 'Fotoni arrivati', bloccati: 'fermati dalla gomma',
    nota: {
      libero: 'Nessuno può sapere da quale fenditura passa il fotone: frange d\'interferenza.',
      marcato: 'La polarizzazione rivela la fenditura: anche se nessuno la legge, le frange spariscono.',
      gomma: 'Il polarizzatore a 45° rende H e V indistinguibili: l\'informazione è cancellata e le frange tornano. A −45° compaiono le "anti-frange", spostate di mezzo passo.',
    },
    fendL: 'H', fendR: 'V',
  },
  en: {
    config: 'Setup', conf: [
      ['libero', '1 · No markers'],
      ['marcato', '2 · H and V markers on the slits'],
      ['gomma', '3 · Markers + eraser (polariser)'],
    ],
    angolo: 'Eraser angle', vel: 'Photons per second', teoria: 'Show theoretical curve', azzera: 'Reset',
    schermo: 'Screen (each dot = one photon)', conteggi: 'Counts', arrivati: 'Photons detected', bloccati: 'stopped by the eraser',
    nota: {
      libero: 'Nobody can tell which slit the photon goes through: interference fringes.',
      marcato: 'The polarisation reveals the slit: even if nobody reads it, the fringes vanish.',
      gomma: 'The 45° polariser makes H and V indistinguishable: the information is erased and the fringes return. At −45° "anti-fringes" appear, shifted by half a step.',
    },
    fendL: 'H', fendR: 'V',
  },
};

const BIN = 140;

export default function avvia(box, lang) {
  const t = lingua(T, lang);
  const p = { conf: 'libero', ang: 45, rate: 60, teoria: true };
  let conteggi = new Array(BIN).fill(0), punti = [], arrivati = 0, bloccati = 0, accumulo = 0;

  const tApp = tela(box, 170);
  const tSch = tela(box, 110); tSch.canvas.style.marginTop = '8px';
  const tIs = tela(box, 140); tIs.canvas.style.marginTop = '8px';
  const c1 = comandi(box);
  scelta(c1, t.config, t.conf, p.conf, (v) => { p.conf = v; cAng.input.disabled = v !== 'gomma'; azzera(); });
  const cAng = cursore(c1, { etichetta: t.angolo, min: -90, max: 90, passo: 5, valore: p.ang, formato: (v) => v + '°', onInput: (v) => { p.ang = v; azzera(); } });
  cAng.input.disabled = true;
  cursore(c1, { etichetta: t.vel, min: 10, max: 300, passo: 10, valore: p.rate, onInput: (v) => { p.rate = v; } });
  const c2 = comandi(box);
  spunta(c2, t.teoria, p.teoria, (v) => { p.teoria = v; });
  pulsante(c2, t.azzera, azzera, true);
  const out = lettura(box);

  function azzera() { conteggi = new Array(BIN).fill(0); punti = []; arrivati = 0; bloccati = 0; }

  // ampiezze dalle due fenditure in x ∈ [−1, 1] (unità arbitrarie)
  const amp = (x, s) => {
    const inv = Math.exp(-x * x * 2.2); // inviluppo di diffrazione
    const fase = 9 * x * s; // s = +1 o −1 per le due fenditure
    return [Math.sqrt(inv) * Math.cos(fase) / Math.SQRT2, Math.sqrt(inv) * Math.sin(fase) / Math.SQRT2];
  };
  // intensità sullo schermo, normalizzata al massimo 1 nel caso libero
  function intensita(x) {
    const a = amp(x, 1), b = amp(x, -1);
    if (p.conf === 'libero') return ((a[0] + b[0]) ** 2 + (a[1] + b[1]) ** 2) / 2;
    if (p.conf === 'marcato') return (a[0] ** 2 + a[1] ** 2 + b[0] ** 2 + b[1] ** 2) / 2;
    const th = p.ang * Math.PI / 180; // proiezione di H e V sull'asse del polarizzatore
    const re = Math.cos(th) * a[0] + Math.sin(th) * b[0], im = Math.cos(th) * a[1] + Math.sin(th) * b[1];
    return (re * re + im * im) / 2;
  }

  // intensità senza gomma (somma delle due fenditure, nessuna interferenza)
  const senzaGomma = (x) => { const a = amp(x, 1), b = amp(x, -1); return (a[0] ** 2 + a[1] ** 2 + b[0] ** 2 + b[1] ** 2) / 2; };

  // estrae una posizione x con densità proporzionale a f (f ≤ 1): metodo del rigetto
  function campiona(f) {
    for (let tent = 0; tent < 500; tent++) {
      const x = Math.random() * 2 - 1;
      if (Math.random() < f(x)) return x;
    }
    return 0;
  }

  function sparaUno() {
    let x;
    if (p.conf === 'gomma') {
      // il fotone arriva alla gomma come nel caso marcato; passa con probabilità I_gomma / I_marcato
      x = campiona(senzaGomma);
      if (Math.random() * senzaGomma(x) > intensita(x)) { bloccati++; return; }
    } else {
      x = campiona(intensita);
    }
    const i = Math.min(BIN - 1, Math.floor(((x + 1) / 2) * BIN));
    conteggi[i]++; arrivati++;
    punti.push([x, Math.random()]);
    if (punti.length > 6000) punti.shift();
  }

  function disegna() {
    const c = colori();
    // --- apparato ---
    {
      const { ctx, w, h } = tApp;
      ctx.clearRect(0, 0, w, h);
      const ym = h / 2;
      const xs = 30, xf = w * 0.35, xg = w * 0.68, xsch = w - 24;
      ctx.beginPath(); ctx.arc(xs, ym, 8, 0, 2 * Math.PI);
      ctx.fillStyle = c.accent2; ctx.shadowColor = c.accent2; ctx.shadowBlur = 12; ctx.fill(); ctx.shadowBlur = 0;
      // fasci
      ctx.strokeStyle = c.accent; ctx.globalAlpha = 0.35; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(xs, ym); ctx.lineTo(xf, ym - 22); ctx.moveTo(xs, ym); ctx.lineTo(xf, ym + 22);
      ctx.moveTo(xf, ym - 22); ctx.lineTo(xsch, ym); ctx.moveTo(xf, ym + 22); ctx.lineTo(xsch, ym); ctx.stroke();
      ctx.globalAlpha = 1;
      // fenditure
      ctx.fillStyle = c.muted;
      ctx.fillRect(xf - 3, 10, 6, ym - 30); ctx.fillRect(xf - 3, ym - 14, 6, 28); ctx.fillRect(xf - 3, ym + 30, 6, h - ym - 40);
      if (p.conf !== 'libero') {
        ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center';
        ctx.fillStyle = c.accent3; ctx.fillRect(xf + 6, ym - 30, 12, 16); ctx.fillStyle = c.bg; ctx.fillText('↔', xf + 12, ym - 18);
        ctx.fillStyle = c.ok; ctx.fillRect(xf + 6, ym + 14, 12, 16); ctx.fillStyle = c.bg; ctx.fillText('↕', xf + 12, ym + 26);
      }
      if (p.conf === 'gomma') {
        ctx.save(); ctx.translate(xg, ym);
        ctx.strokeStyle = c.accent2; ctx.lineWidth = 2; ctx.strokeRect(-6, -40, 12, 80);
        ctx.rotate(-p.ang * Math.PI / 180);
        ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, 24); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = c.accent2; ctx.font = '11px system-ui'; ctx.textAlign = 'center';
        ctx.fillText(`${p.ang}°`, xg, ym + 56);
      }
      ctx.fillStyle = '#03050c'; ctx.fillRect(xsch, 10, 10, h - 20);
    }
    // --- schermo ---
    {
      const { ctx, w, h } = tSch;
      ctx.fillStyle = '#05070f'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = c.accent;
      for (const [x, y] of punti) ctx.fillRect(((x + 1) / 2) * w, 18 + y * (h - 24), 1.6, 1.6);
      ctx.fillStyle = '#9aa3c7'; ctx.font = '12px system-ui'; ctx.textAlign = 'left';
      ctx.fillText(t.schermo, 8, 13);
    }
    // --- istogramma ---
    {
      const { ctx, w, h } = tIs;
      ctx.clearRect(0, 0, w, h);
      const max = Math.max(1, ...conteggi);
      const bw = w / BIN;
      ctx.fillStyle = c.accent; ctx.globalAlpha = 0.8;
      conteggi.forEach((v, i) => { const hh = (v / max) * (h - 30); ctx.fillRect(i * bw, h - 6 - hh, bw - 0.5, hh); });
      ctx.globalAlpha = 1;
      if (p.teoria && arrivati > 0) {
        // la curva teorica è scalata sul numero di fotoni arrivati
        let somma = 0; const val = [];
        for (let i = 0; i < BIN; i++) { const v = intensita(((i + 0.5) / BIN) * 2 - 1); val.push(v); somma += v; }
        ctx.strokeStyle = c.accent2; ctx.lineWidth = 2; ctx.beginPath();
        val.forEach((v, i) => { const y = h - 6 - ((v / somma) * arrivati / max) * (h - 30); i ? ctx.lineTo((i + 0.5) * bw, y) : ctx.moveTo((i + 0.5) * bw, y); });
        ctx.stroke();
      }
      ctx.fillStyle = c.muted; ctx.font = '12px system-ui'; ctx.textAlign = 'left';
      ctx.fillText(t.conteggi, 8, 13);
    }
    out.innerHTML = `${t.arrivati}: <b>${arrivati}</b>${p.conf === 'gomma' ? ` · ${t.bloccati}: ${bloccati}` : ''}<br>${t.nota[p.conf]}`;
  }

  alRidimensionamento(box, () => { tApp.adatta(); tSch.adatta(); tIs.adatta(); });
  ciclo(box, (dt) => {
    accumulo += dt * p.rate;
    while (accumulo >= 1) { accumulo -= 1; sparaUno(); }
    disegna();
  });
}
