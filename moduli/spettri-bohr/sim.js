// Simulazione: atomo di idrogeno secondo Bohr.
// Livelli E_n = −13,6 eV / n². Un salto da n_i a n_f < n_i emette un fotone di lunghezza
// d'onda λ = 1240 / (E_i − E_f) nm. Lo spettro raccoglie le righe emesse.
import { lingua, colori, tela, comandi, scelta, pulsante, spunta, lettura, ciclo, alRidimensionamento } from '../../assets/sim-utils.js';

const T = {
  it: {
    da: 'Salto dal livello', a: 'al livello', emetti: '✨ Fai saltare l\'elettrone', caldo: 'Gas caldo (salti a caso)', azzera: 'Azzera spettro',
    orbite: 'Orbite di Bohr (non in scala)', livelli: 'Livelli di energia', spettro: 'Spettro di emissione',
    uv: 'ultravioletto', ir: 'infrarosso', serie: { 1: 'Lyman', 2: 'Balmer', 3: 'Paschen', 4: 'Brackett', 5: 'Pfund' },
    fotone: 'Fotone emesso', invalido: 'Scegli un livello di arrivo più basso di quello di partenza.', visibile: 'visibile',
  },
  en: {
    da: 'Jump from level', a: 'to level', emetti: '✨ Make the electron jump', caldo: 'Hot gas (random jumps)', azzera: 'Clear spectrum',
    orbite: 'Bohr orbits (not to scale)', livelli: 'Energy levels', spettro: 'Emission spectrum',
    uv: 'ultraviolet', ir: 'infrared', serie: { 1: 'Lyman', 2: 'Balmer', 3: 'Paschen', 4: 'Brackett', 5: 'Pfund' },
    fotone: 'Photon emitted', invalido: 'Pick a final level lower than the starting one.', visibile: 'visible',
  },
};

const N = 6;
const E = (n) => -13.6 / (n * n);

function coloreLuce(nm) {
  if (nm < 380) return '#c9a6ff';
  if (nm > 750) return '#ff6b6b';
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
  const p = { ni: 3, nf: 2, caldo: false };
  const righe = new Map(); // "ni-nf" -> conteggio
  let salto = null; // { da, a, t } animazione in corso
  let fotoni = []; // { x, y, vx, vy, col }
  let n = 1; // livello attuale dell'elettrone
  let ang = 0, attesa = 0, ultimo = null;

  const riga = document.createElement('div');
  riga.className = 'sim-row';
  box.appendChild(riga);
  const s1 = document.createElement('div'), s2 = document.createElement('div');
  riga.append(s1, s2);
  const tA = tela(s1, 250), tL = tela(s2, 250);
  const tS = tela(box, 110);
  tS.canvas.style.marginTop = '8px';
  const c1 = comandi(box);
  const livelli = Array.from({ length: N }, (_, i) => [String(i + 1), `n = ${i + 1}`]);
  scelta(c1, t.da, livelli.slice(1), String(p.ni), (v) => { p.ni = +v; });
  scelta(c1, t.a, livelli.slice(0, N - 1), String(p.nf), (v) => { p.nf = +v; });
  pulsante(c1, t.emetti, () => avviaSalto(p.ni, p.nf));
  const c2 = comandi(box);
  spunta(c2, t.caldo, p.caldo, (v) => { p.caldo = v; });
  pulsante(c2, t.azzera, () => { righe.clear(); ultimo = null; }, true);
  const out = lettura(box);

  function avviaSalto(da, a) {
    if (a >= da) { out.textContent = t.invalido; return; }
    salto = { da, a, t: 0 };
    n = da;
  }

  const lambda = (da, a) => 1240 / (E(da) - E(a));

  function raggio(k, R) { return R * (0.18 + 0.82 * (k * k) / (N * N)); }

  function disegna() {
    const c = colori();
    // --- orbite ---
    {
      const { ctx, w, h } = tA;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2 + 8, R = Math.min(w, h) / 2 - 18;
      ctx.fillStyle = c.muted; ctx.font = '12px system-ui'; ctx.textAlign = 'left';
      ctx.fillText(t.orbite, 8, 14);
      for (let k = 1; k <= N; k++) {
        ctx.beginPath(); ctx.arc(cx, cy, raggio(k, R), 0, 2 * Math.PI);
        ctx.strokeStyle = c.line; ctx.lineWidth = k === n ? 2 : 1; ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 2 * Math.PI);
      ctx.fillStyle = c.accent3; ctx.shadowColor = c.accent3; ctx.shadowBlur = 12; ctx.fill(); ctx.shadowBlur = 0;
      // elettrone: durante il salto si sposta tra le due orbite
      let r = raggio(n, R);
      if (salto) {
        const f = Math.min(1, salto.t / 0.5);
        r = raggio(salto.da, R) + (raggio(salto.a, R) - raggio(salto.da, R)) * f;
      }
      const ex = cx + r * Math.cos(ang), ey = cy + r * Math.sin(ang);
      ctx.beginPath(); ctx.arc(ex, ey, 5, 0, 2 * Math.PI);
      ctx.fillStyle = c.accent; ctx.shadowColor = c.accent; ctx.shadowBlur = 10; ctx.fill(); ctx.shadowBlur = 0;
      for (const f of fotoni) {
        ctx.strokeStyle = f.col; ctx.lineWidth = 2;
        ctx.beginPath();
        const len = 18, a = Math.atan2(f.vy, f.vx);
        for (let i = -len; i <= len; i += 1) {
          const off = 4 * Math.sin(i * 0.9) * Math.exp(-(i * i) / 120);
          const x = f.x + i * Math.cos(a) - off * Math.sin(a), y = f.y + i * Math.sin(a) + off * Math.cos(a);
          i === -len ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }
    // --- livelli di energia ---
    {
      const { ctx, w, h } = tL;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = c.muted; ctx.font = '12px system-ui'; ctx.textAlign = 'left';
      ctx.fillText(t.livelli, 8, 14);
      const Y = (en) => 30 + ((en - 0) / (-13.6)) * (h - 50);
      for (let k = 1; k <= N; k++) {
        const y = Y(E(k));
        ctx.strokeStyle = k === n ? c.accent : c.line; ctx.lineWidth = k === n ? 3 : 1.5;
        ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(w - 70, y); ctx.stroke();
        ctx.fillStyle = c.muted; ctx.textAlign = 'right';
        if (k <= 3 || k === N) ctx.fillText(`n = ${k}`, 52, y + 4);
        ctx.textAlign = 'left';
        if (k <= 3) ctx.fillText(`${E(k).toFixed(2)} eV`, w - 64, y + 4);
      }
      ctx.setLineDash([3, 4]); ctx.strokeStyle = c.muted;
      ctx.beginPath(); ctx.moveTo(60, Y(0)); ctx.lineTo(w - 70, Y(0)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = c.muted; ctx.fillText('0 eV', w - 64, Y(0) + 4);
      if (ultimo) {
        const x = 60 + (w - 130) * 0.5;
        ctx.strokeStyle = coloreLuce(lambda(ultimo.da, ultimo.a)); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x, Y(E(ultimo.da))); ctx.lineTo(x, Y(E(ultimo.a)) - 6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x - 6, Y(E(ultimo.a)) - 10); ctx.lineTo(x, Y(E(ultimo.a))); ctx.lineTo(x + 6, Y(E(ultimo.a)) - 10); ctx.stroke();
      }
    }
    // --- spettro (scala logaritmica 80–2000 nm) ---
    {
      const { ctx, w, h } = tS;
      ctx.clearRect(0, 0, w, h);
      const L0 = Math.log(80), L1 = Math.log(2000);
      const X = (nm) => 10 + ((Math.log(nm) - L0) / (L1 - L0)) * (w - 20);
      ctx.fillStyle = '#03050c'; ctx.fillRect(10, 24, w - 20, h - 50);
      // banda visibile come arcobaleno tenue
      for (let nm = 380; nm <= 750; nm += 4) {
        ctx.fillStyle = coloreLuce(nm); ctx.globalAlpha = 0.12;
        ctx.fillRect(X(nm), 24, X(nm + 4) - X(nm) + 1, h - 50);
      }
      ctx.globalAlpha = 1;
      for (const [k, cnt] of righe) {
        const [da, a] = k.split('-').map(Number);
        const nm = lambda(da, a);
        ctx.fillStyle = coloreLuce(nm);
        ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 8;
        ctx.globalAlpha = Math.min(1, 0.35 + cnt / 12);
        ctx.fillRect(X(nm) - 1.5, 24, 3, h - 50);
        ctx.globalAlpha = 1; ctx.shadowBlur = 0;
      }
      ctx.fillStyle = c.muted; ctx.font = '11px system-ui'; ctx.textAlign = 'center';
      ctx.fillText(t.spettro, w / 2, 14);
      ctx.fillText(t.uv, (X(80) + X(380)) / 2, h - 10);
      ctx.fillText(t.visibile, (X(380) + X(750)) / 2, h - 10);
      ctx.fillText(t.ir, (X(750) + X(2000)) / 2, h - 10);
    }
  }

  alRidimensionamento(box, () => { tA.adatta(); tL.adatta(); tS.adatta(); disegna(); });
  ciclo(box, (dt) => {
    ang += dt * (2.4 / Math.pow(n, 1.2));
    if (salto) {
      salto.t += dt;
      if (salto.t >= 0.5) {
        const nm = lambda(salto.da, salto.a);
        const { w, h } = tA;
        const R = Math.min(w, h) / 2 - 18, r = raggio(salto.a, R);
        const x = w / 2 + r * Math.cos(ang), y = h / 2 + 8 + r * Math.sin(ang);
        fotoni.push({ x, y, vx: 160 * Math.cos(ang), vy: 160 * Math.sin(ang), col: coloreLuce(nm) });
        const k = `${salto.da}-${salto.a}`;
        righe.set(k, (righe.get(k) || 0) + 1);
        ultimo = { da: salto.da, a: salto.a };
        n = salto.a;
        const serie = t.serie[salto.a] || '';
        out.innerHTML = `${t.fotone}: n = ${salto.da} → ${salto.a} · ΔE = <b>${(E(salto.da) - E(salto.a)).toFixed(2)} eV</b> · λ = <b>${nm.toFixed(0)} nm</b> · ${serie}`;
        salto = null;
      }
    } else if (p.caldo) {
      attesa -= dt;
      if (attesa <= 0) {
        attesa = 0.35;
        if (n === 1) n = 2 + Math.floor(Math.random() * (N - 1)); // un urto eccita l'atomo
        else avviaSalto(n, 1 + Math.floor(Math.random() * (n - 1)));
      }
    }
    const { w, h } = tA;
    fotoni = fotoni.filter((f) => { f.x += f.vx * dt; f.y += f.vy * dt; return f.x > -30 && f.x < w + 30 && f.y > -30 && f.y < h + 30; });
    disegna();
  });
}
