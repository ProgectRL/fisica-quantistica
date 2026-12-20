// Simulazione: effetto fotoelettrico.
// Fotoni di energia E = hc/λ colpiscono un metallo con lavoro di estrazione φ.
// Se E > φ escono elettroni con energia cinetica massima K = E − φ, in numero proporzionale all'intensità.
import { lingua, colori, tela, comandi, cursore, scelta, lettura, ciclo, alRidimensionamento } from '../../assets/sim-utils.js';

const T = {
  it: {
    lambda: 'Lunghezza d\'onda della luce', intens: 'Intensità (fotoni al secondo)', metallo: 'Metallo',
    metalli: [['cesio', 'Cesio (φ = 2,1 eV)'], ['sodio', 'Sodio (φ = 2,3 eV)'], ['zinco', 'Zinco (φ = 4,3 eV)'], ['platino', 'Platino (φ = 5,6 eV)']],
    fotone: 'Energia del fotone', kmax: 'Energia cinetica massima degli elettroni', nessuno: 'nessun elettrone esce: il fotone non ha abbastanza energia',
    corrente: 'Elettroni emessi', grafico: 'Energia cinetica massima K in funzione della frequenza ν', soglia: 'soglia',
    lampada: 'lampada', piastra: 'metallo', uv: 'ultravioletto',
  },
  en: {
    lambda: 'Light wavelength', intens: 'Intensity (photons per second)', metallo: 'Metal',
    metalli: [['cesio', 'Caesium (φ = 2.1 eV)'], ['sodio', 'Sodium (φ = 2.3 eV)'], ['zinco', 'Zinc (φ = 4.3 eV)'], ['platino', 'Platinum (φ = 5.6 eV)']],
    fotone: 'Photon energy', kmax: 'Maximum kinetic energy of the electrons', nessuno: 'no electrons come out: the photon lacks the energy',
    corrente: 'Electrons emitted', grafico: 'Maximum kinetic energy K versus frequency ν', soglia: 'threshold',
    lampada: 'lamp', piastra: 'metal', uv: 'ultraviolet',
  },
};

const PHI = { cesio: 2.1, sodio: 2.28, zinco: 4.3, platino: 5.65 };
const HC = 1240; // eV·nm

// Colore approssimato di una lunghezza d'onda visibile (l'ultravioletto è reso viola chiaro).
function coloreLuce(nm) {
  if (nm < 380) return '#c9a6ff';
  let r = 0, g = 0, b = 0;
  if (nm < 440) { r = (440 - nm) / 60; b = 1; }
  else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
  else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
  else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
  else if (nm < 645) { r = 1; g = (645 - nm) / 65; }
  else r = 1;
  const f = (v) => Math.round(255 * Math.pow(v, 0.8));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

export default function avvia(box, lang) {
  const t = lingua(T, lang);
  const p = { nm: 450, rate: 20, metallo: 'sodio' };
  let fotoni = [], elettroni = [], accumulo = 0, contati = 0, finestra = [];

  const riga = document.createElement('div');
  riga.className = 'sim-row';
  box.appendChild(riga);
  const sx = document.createElement('div'), dx = document.createElement('div');
  riga.append(sx, dx);
  const tApp = tela(sx, 250);
  const tGraf = tela(dx, 250);
  const c1 = comandi(box);
  cursore(c1, { etichetta: t.lambda, min: 150, max: 700, passo: 5, valore: p.nm, formato: (v) => `${v} nm${v < 380 ? ' (' + t.uv + ')' : ''}`, onInput: (v) => { p.nm = v; } });
  cursore(c1, { etichetta: t.intens, min: 0, max: 60, passo: 1, valore: p.rate, onInput: (v) => { p.rate = v; } });
  scelta(c1, t.metallo, t.metalli, p.metallo, (v) => { p.metallo = v; });
  const out = lettura(box);

  function grafico() {
    const { ctx, w, h } = tGraf;
    const c = colori();
    ctx.clearRect(0, 0, w, h);
    const x0 = 36, y0 = h - 30, xw = w - x0 - 12, yh = h - 60;
    const NUMAX = 2.0; // in 10^15 Hz
    const KMAX = 6;
    const X = (nu) => x0 + (nu / NUMAX) * xw;
    const Y = (k) => y0 - (k / KMAX) * yh;
    ctx.strokeStyle = c.line; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x0, 20); ctx.lineTo(x0, y0); ctx.lineTo(w - 8, y0); ctx.stroke();
    ctx.fillStyle = c.muted; ctx.font = '12px system-ui'; ctx.textAlign = 'left';
    ctx.fillText(t.grafico, 8, 14, w - 16);
    ctx.textAlign = 'center';
    for (let nu = 0; nu <= NUMAX + 1e-9; nu += 0.5) ctx.fillText(nu.toFixed(1), X(nu), y0 + 14);
    ctx.fillText('ν (10¹⁵ Hz)', x0 + xw / 2, y0 + 27);
    ctx.textAlign = 'right';
    for (let k = 0; k <= KMAX; k += 2) ctx.fillText(k + ' eV', x0 - 4, Y(k) + 4);
    // banda del visibile
    const nuVis = [299792.458 / 700 / 1000, 299792.458 / 380 / 1000];
    ctx.fillStyle = c.accent; ctx.globalAlpha = 0.07;
    ctx.fillRect(X(nuVis[0]), 20, X(nuVis[1]) - X(nuVis[0]), y0 - 20);
    ctx.globalAlpha = 1;
    // rette K = hν − φ per tutti i metalli (quella scelta in evidenza)
    const h_eV = 4.1357; // h in eV per 10^15 Hz
    for (const [m] of t.metalli) {
      const nuS = PHI[m] / h_eV;
      ctx.strokeStyle = m === p.metallo ? c.accent2 : c.line;
      ctx.lineWidth = m === p.metallo ? 2.5 : 1;
      ctx.beginPath(); ctx.moveTo(X(nuS), Y(0)); ctx.lineTo(X(NUMAX), Y(h_eV * NUMAX - PHI[m])); ctx.stroke();
      if (m === p.metallo) {
        ctx.fillStyle = c.accent2; ctx.textAlign = 'center';
        ctx.fillText(t.soglia, X(nuS), y0 - 6);
      }
    }
    // punto attuale
    const nu = 299792.458 / p.nm / 1000;
    const K = Math.max(0, HC / p.nm - PHI[p.metallo]);
    ctx.beginPath(); ctx.arc(X(Math.min(nu, NUMAX)), Y(K), 6, 0, 2 * Math.PI);
    ctx.fillStyle = coloreLuce(p.nm); ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 12; ctx.fill(); ctx.shadowBlur = 0;
  }

  function apparato() {
    const { ctx, w, h } = tApp;
    const c = colori();
    ctx.clearRect(0, 0, w, h);
    const col = coloreLuce(p.nm);
    // lampada
    ctx.fillStyle = c.line; ctx.fillRect(10, 26, 46, 30);
    ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = p.rate ? 18 : 0;
    ctx.beginPath(); ctx.arc(56, 41, 9, -Math.PI / 2, Math.PI / 2); ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = c.muted; ctx.font = '11px system-ui'; ctx.textAlign = 'center';
    ctx.fillText(t.lampada, 33, 70);
    // piastra di metallo
    const px = w * 0.55;
    const grad = ctx.createLinearGradient(px, 0, px + 16, 0);
    grad.addColorStop(0, '#b8c0d8'); grad.addColorStop(1, '#6a7290');
    ctx.fillStyle = grad; ctx.fillRect(px, 40, 16, h - 70);
    ctx.fillStyle = c.muted; ctx.fillText(t.piastra, px + 8, h - 14);
    // fotoni: piccoli pacchetti d'onda
    for (const f of fotoni) {
      ctx.strokeStyle = col; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = -8; i <= 8; i++) {
        const xx = f.x + i * Math.cos(f.ang), yy = f.y + i * Math.sin(f.ang);
        const off = Math.sin(i * (900 / p.nm)) * 3 * Math.exp(-(i * i) / 30);
        const X = xx - off * Math.sin(f.ang), Y = yy + off * Math.cos(f.ang);
        i === -8 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y);
      }
      ctx.stroke();
    }
    // elettroni
    for (const e of elettroni) {
      ctx.beginPath(); ctx.arc(e.x, e.y, 3.5, 0, 2 * Math.PI);
      ctx.fillStyle = c.accent; ctx.shadowColor = c.accent; ctx.shadowBlur = 8; ctx.fill(); ctx.shadowBlur = 0;
    }
  }

  alRidimensionamento(box, () => { tApp.adatta(); tGraf.adatta(); });
  ciclo(box, (dt) => {
    const w = tApp.w, h = tApp.h;
    const px = w * 0.55;
    const E = HC / p.nm, phi = PHI[p.metallo];
    accumulo += dt * p.rate;
    while (accumulo >= 1) {
      accumulo -= 1;
      const yT = 50 + Math.random() * (h - 90);
      const ang = Math.atan2(yT - 41, px - 64);
      fotoni.push({ x: 64, y: 41, ang, yT });
    }
    const vF = 260;
    fotoni = fotoni.filter((f) => {
      f.x += Math.cos(f.ang) * vF * dt; f.y += Math.sin(f.ang) * vF * dt;
      if (f.x < px) return true;
      if (E > phi) {
        // energia cinetica tra 0 e Kmax (non tutti gli elettroni escono con il massimo)
        const K = (E - phi) * Math.sqrt(Math.random());
        const v = 40 + 60 * Math.sqrt(K);
        const a = (Math.random() - 0.5) * 1.6;
        elettroni.push({ x: px + 18, y: f.y, vx: v * Math.cos(a), vy: v * Math.sin(a) });
        contati++; finestra.push(performance.now());
      }
      return false;
    });
    elettroni = elettroni.filter((e) => { e.x += e.vx * dt; e.y += e.vy * dt; return e.x < w + 5 && e.y > -5 && e.y < h + 5; });
    const ora = performance.now();
    finestra = finestra.filter((x) => ora - x < 2000);
    apparato(); grafico();
    const K = E - phi;
    out.innerHTML = `${t.fotone}: <b>${E.toFixed(2)} eV</b> · φ = ${phi.toFixed(2)} eV · ` +
      (K > 0 ? `${t.kmax}: <b class="ok">${K.toFixed(2)} eV</b> · ${t.corrente}: <b>${(finestra.length / 2).toFixed(0)}/s</b>` : `<b class="bad">${t.nessuno}</b>`);
  });
}
