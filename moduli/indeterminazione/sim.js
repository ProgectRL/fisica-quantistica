// Simulazione: pacchetto d'onda gaussiano libero (unità con ħ = m = 1).
// Sinistra: posizione |ψ(x,t)|² e parte reale di ψ. Destra: quantità di moto |φ(p)|².
import { lingua, colori, tela, comandi, cursore, spunta, pulsante, lettura, ciclo, alRidimensionamento } from '../../assets/sim-utils.js';

const T = {
  it: {
    sx: 'Larghezza iniziale σx', p0: 'Quantità di moto media p₀', vel: 'Velocità del tempo',
    play: 'Fai evolvere nel tempo', stop: 'Ferma', reset: 'Riporta a t = 0', re: 'Mostra parte reale di ψ',
    pos: 'Posizione: |ψ(x)|²', mom: 'Quantità di moto: |φ(p)|²',
    prodotto: 'Prodotto', minimo: 'minimo possibile ħ/2 = 0,5', tempo: 'tempo',
  },
  en: {
    sx: 'Initial width σx', p0: 'Mean momentum p₀', vel: 'Time speed',
    play: 'Let it evolve in time', stop: 'Stop', reset: 'Back to t = 0', re: 'Show real part of ψ',
    pos: 'Position: |ψ(x)|²', mom: 'Momentum: |φ(p)|²',
    prodotto: 'Product', minimo: 'minimum possible ħ/2 = 0.5', tempo: 'time',
  },
};

export default function avvia(box, lang) {
  const t = lingua(T, lang);
  const p = { s0: 1, p0: 3, t: 0, play: false, vel: 1, re: true };

  const riga = document.createElement('div');
  riga.className = 'sim-row';
  box.appendChild(riga);
  const sx = document.createElement('div');
  const dx = document.createElement('div');
  riga.append(sx, dx);
  const tx = tela(sx, 240);
  const tp = tela(dx, 240);

  const c1 = comandi(box);
  cursore(c1, { etichetta: t.sx, min: 0.3, max: 3, passo: 0.05, valore: p.s0, formato: (v) => v.toFixed(2), onInput: (v) => { p.s0 = v; disegna(); } });
  cursore(c1, { etichetta: t.p0, min: -6, max: 6, passo: 0.5, valore: p.p0, formato: (v) => v.toFixed(1), onInput: (v) => { p.p0 = v; disegna(); } });
  cursore(c1, { etichetta: t.vel, min: 0.2, max: 3, passo: 0.1, valore: p.vel, formato: (v) => v.toFixed(1) + '×', onInput: (v) => { p.vel = v; } });
  const c2 = comandi(box);
  const bPlay = pulsante(c2, t.play, () => { p.play = !p.play; bPlay.textContent = p.play ? t.stop : t.play; });
  pulsante(c2, t.reset, () => { p.t = 0; disegna(); }, true);
  spunta(c2, t.re, p.re, (v) => { p.re = v; disegna(); });
  const out = lettura(box);

  const XMAX = 15;
  const PMAX = 8;

  // ψ(x,t) esatto per il pacchetto gaussiano libero: restituisce [|ψ|², Re ψ]
  function psi(x) {
    const { s0, p0, t: tt } = p;
    const tau = tt / (2 * s0 * s0);
    const den = 1 + tau * tau;
    const dx0 = x - p0 * tt;
    const re = -(dx0 * dx0) / (4 * s0 * s0 * den);
    const im = (dx0 * dx0 * tau) / (4 * s0 * s0 * den) + p0 * (x - p0 * tt / 2);
    const amp = Math.pow(2 * Math.PI * s0 * s0, -0.25) * Math.pow(den, -0.25) * Math.exp(re);
    const fase = im - 0.5 * Math.atan(tau);
    return [amp * amp, amp * Math.cos(fase)];
  }

  function assi(tl, titolo, xmax, etichetta) {
    const { ctx, w, h } = tl;
    const c = colori();
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = c.line; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(10, h - 24); ctx.lineTo(w - 10, h - 24); ctx.moveTo(w / 2, 20); ctx.lineTo(w / 2, h - 24); ctx.stroke();
    ctx.fillStyle = c.muted; ctx.font = '12px system-ui'; ctx.textAlign = 'left';
    ctx.fillText(titolo, 10, 14);
    ctx.textAlign = 'center';
    ctx.fillText(etichetta, w - 18, h - 8);
    ctx.fillText(`−${xmax}`, 18, h - 8); ctx.fillText('0', w / 2, h - 8);
  }

  function disegna() {
    const c = colori();
    // posizione
    {
      const { ctx, w, h } = tx;
      assi(tx, `${t.pos}   (${t.tempo} t = ${p.t.toFixed(2)})`, XMAX, 'x');
      const X = (x) => 10 + ((x + XMAX) / (2 * XMAX)) * (w - 20);
      // scala: il picco a t = 0 riempie il grafico; col tempo il pacchetto si abbassa e si allarga
      const picco0 = 1 / Math.sqrt(2 * Math.PI * p.s0 * p.s0);
      const sc = (h - 50) / picco0;
      const Y = (v) => h - 24 - v * sc;
      ctx.beginPath();
      ctx.moveTo(X(-XMAX), Y(0));
      for (let i = 0; i <= 400; i++) { const x = -XMAX + (2 * XMAX * i) / 400; ctx.lineTo(X(x), Y(psi(x)[0])); }
      ctx.lineTo(X(XMAX), Y(0));
      ctx.fillStyle = c.accent + '55'; ctx.fill();
      ctx.strokeStyle = c.accent; ctx.lineWidth = 2; ctx.stroke();
      if (p.re) {
        const mid = (h - 24 + 20) / 2;
        ctx.strokeStyle = c.accent2; ctx.lineWidth = 1.2; ctx.beginPath();
        for (let i = 0; i <= 600; i++) {
          const x = -XMAX + (2 * XMAX * i) / 600;
          const y = mid - (psi(x)[1] / Math.sqrt(picco0)) * (h - 50) * 0.45;
          i ? ctx.lineTo(X(x), y) : ctx.moveTo(X(x), y);
        }
        ctx.stroke();
      }
    }
    // quantità di moto: non cambia nel tempo per una particella libera
    const sp = 1 / (2 * p.s0);
    {
      const { ctx, w, h } = tp;
      assi(tp, t.mom, PMAX, 'p');
      const X = (q) => 10 + ((q + PMAX) / (2 * PMAX)) * (w - 20);
      const picco0 = 1 / Math.sqrt(2 * Math.PI * sp * sp);
      const Y = (v) => h - 24 - (v / picco0) * (h - 50);
      ctx.beginPath(); ctx.moveTo(X(-PMAX), Y(0));
      for (let i = 0; i <= 400; i++) {
        const q = -PMAX + (2 * PMAX * i) / 400;
        const v = Math.exp(-((q - p.p0) ** 2) / (2 * sp * sp)) / Math.sqrt(2 * Math.PI * sp * sp);
        ctx.lineTo(X(q), Y(v));
      }
      ctx.lineTo(X(PMAX), Y(0));
      ctx.fillStyle = c.ok + '55'; ctx.fill();
      ctx.strokeStyle = c.ok; ctx.lineWidth = 2; ctx.stroke();
    }
    const sxt = p.s0 * Math.sqrt(1 + (p.t / (2 * p.s0 * p.s0)) ** 2);
    const f = (v) => v.toLocaleString(lang, { maximumFractionDigits: 3, minimumFractionDigits: 3 });
    out.innerHTML = `σx = <b>${f(sxt)}</b> · σp = <b>${f(sp)}</b> · ${t.prodotto} σx·σp = <b>${f(sxt * sp)}</b> ≥ ${t.minimo}`;
  }

  alRidimensionamento(box, () => { tx.adatta(); tp.adatta(); disegna(); });
  disegna();
  ciclo(box, (dt) => {
    if (!p.play) return;
    p.t += dt * p.vel;
    if (Math.abs(p.p0 * p.t) > XMAX * 1.3 || p.t > 40) p.t = 0;
    disegna();
  });
}
