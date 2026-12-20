// Simulazione: onda che incontra una barriera di potenziale rettangolare.
// Soluzione stazionaria esatta (unità con ħ²/2m = 1, quindi k = √E).
// Sopra: parte reale di ψ che si muove e |ψ|². Sotto: particelle lanciate una alla volta,
// ognuna passa con probabilità T (coefficiente di trasmissione).
import { lingua, colori, tela, comandi, cursore, spunta, pulsante, lettura, ciclo, alRidimensionamento } from '../../assets/sim-utils.js';

const T = {
  it: {
    E: 'Energia della particella E', V: 'Altezza della barriera V₀', a: 'Spessore della barriera',
    onda: 'Onda: parte reale di ψ (linea) e |ψ|² (area)', part: 'Particelle lanciate una alla volta',
    re: 'Mostra parte reale', lancia: 'Lancia 50 particelle', auto: 'Lancio continuo', ferma: 'Ferma', azzera: 'Azzera',
    barriera: 'barriera', passate: 'passate', rimbalzate: 'rimbalzate',
    trasm: 'Probabilità di attraversare', classico: 'Una pallina classica', passaSempre: 'passerebbe sempre', rimbalzaSempre: 'rimbalzerebbe sempre',
  },
  en: {
    E: 'Particle energy E', V: 'Barrier height V₀', a: 'Barrier thickness',
    onda: 'Wave: real part of ψ (line) and |ψ|² (area)', part: 'Particles fired one at a time',
    re: 'Show real part', lancia: 'Fire 50 particles', auto: 'Continuous firing', ferma: 'Stop', azzera: 'Reset',
    barriera: 'barrier', passate: 'through', rimbalzate: 'bounced back',
    trasm: 'Probability of getting through', classico: 'A classical ball', passaSempre: 'would always get through', rimbalzaSempre: 'would always bounce back',
  },
};

// --- piccola aritmetica dei numeri complessi: [re, im] ---
const C = (re, im = 0) => [re, im];
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const div = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
const cexp = (z) => { const r = Math.exp(z[0]); return [r * Math.cos(z[1]), r * Math.sin(z[1])]; };
const I = C(0, 1);

// Coefficienti della soluzione: ψ = e^{ikx} + B e^{-ikx} (x<0); C e^{iqx} + D e^{-iqx} (0<x<a); F e^{ikx} (x>a)
function risolvi(E, V, a) {
  const k = Math.sqrt(E);
  let d = E - V;
  if (Math.abs(d) < 1e-6) d = 1e-6;
  const q = d > 0 ? C(Math.sqrt(d)) : C(0, Math.sqrt(-d)); // sotto la barriera q è immaginario
  const kq = div(C(k), q);
  const qk = div(q, C(k));
  const uno = C(1);
  const eM = cexp(mul(I, mul(sub(C(k), q), C(a)))); // e^{i(k−q)a}
  const eP = cexp(mul(I, mul(add(C(k), q), C(a)))); // e^{i(k+q)a}
  const den = add(
    mul(mul(eM, mul(add(uno, kq), C(0.5))), add(uno, qk)),
    mul(mul(eP, mul(sub(uno, kq), C(0.5))), sub(uno, qk)));
  const F = div(C(2), den);
  const eka = cexp(mul(I, C(k * a)));
  const Cc = mul(mul(F, eka), mul(cexp(mul(I, mul(q, C(-a)))), mul(add(uno, kq), C(0.5))));
  const Dc = mul(mul(F, eka), mul(cexp(mul(I, mul(q, C(a)))), mul(sub(uno, kq), C(0.5))));
  const B = sub(add(Cc, Dc), uno);
  const psi = (x) => {
    if (x < 0) return add(cexp(mul(I, C(k * x))), mul(B, cexp(mul(I, C(-k * x)))));
    if (x <= a) return add(mul(Cc, cexp(mul(I, mul(q, C(x))))), mul(Dc, cexp(mul(I, mul(q, C(-x))))));
    return mul(F, cexp(mul(I, C(k * x))));
  };
  return { k, T: F[0] * F[0] + F[1] * F[1], psi };
}

export default function avvia(box, lang) {
  const t = lingua(T, lang);
  const p = { E: 1, V: 1.6, a: 1, re: true, tempo: 0, auto: false };
  let sol = risolvi(p.E, p.V, p.a);
  let passate = 0, rimbalzate = 0, daLanciare = 0, accumulo = 0;
  let voli = []; // particelle in movimento: { x, y, passa, v }

  const tOnda = tela(box, 230);
  const tPart = tela(box, 130);
  tPart.canvas.style.marginTop = '8px';
  const c1 = comandi(box);
  const ricalcola = () => { sol = risolvi(p.E, p.V, p.a); disegna(); };
  cursore(c1, { etichetta: t.E, min: 0.1, max: 3, passo: 0.05, valore: p.E, formato: (v) => v.toFixed(2), onInput: (v) => { p.E = v; ricalcola(); } });
  cursore(c1, { etichetta: t.V, min: 0.2, max: 3, passo: 0.05, valore: p.V, formato: (v) => v.toFixed(2), onInput: (v) => { p.V = v; ricalcola(); } });
  cursore(c1, { etichetta: t.a, min: 0.1, max: 4, passo: 0.05, valore: p.a, formato: (v) => v.toFixed(2), onInput: (v) => { p.a = v; ricalcola(); } });
  const c2 = comandi(box);
  pulsante(c2, t.lancia, () => { daLanciare += 50; });
  const bAuto = pulsante(c2, t.auto, () => { p.auto = !p.auto; bAuto.textContent = p.auto ? t.ferma : t.auto; }, true);
  pulsante(c2, t.azzera, () => { passate = rimbalzate = 0; voli = []; daLanciare = 0; disegna(); }, true);
  spunta(c2, t.re, p.re, (v) => { p.re = v; disegna(); });
  const out = lettura(box);

  const XMIN = -14, XMAX = 18;
  const X = (x, w) => ((x - XMIN) / (XMAX - XMIN)) * w;

  function barriera(tl, c, h, yBase, altezza) {
    const { ctx, w } = tl;
    const x0 = X(0, w), x1 = X(p.a, w);
    ctx.fillStyle = c.accent3 || c.accent2;
    ctx.globalAlpha = 0.18;
    ctx.fillRect(x0, yBase - altezza, x1 - x0, altezza);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = c.accent3 || c.accent2;
    ctx.lineWidth = 2;
    ctx.strokeRect(x0, yBase - altezza, x1 - x0, altezza);
  }

  function disegna() {
    const c = colori();
    // --- onda ---
    {
      const { ctx, w, h } = tOnda;
      ctx.clearRect(0, 0, w, h);
      const base = h - 30;
      const scalaE = (h - 70) / 3.2; // pixel per unità di energia
      barriera(tOnda, c, h, base, p.V * scalaE);
      // livello di energia della particella
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = c.accent2; ctx.lineWidth = 1.5;
      const yE = base - p.E * scalaE;
      ctx.beginPath(); ctx.moveTo(0, yE); ctx.lineTo(w, yE); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = c.accent2; ctx.font = '12px system-ui'; ctx.textAlign = 'left';
      ctx.fillText('E', 6, yE - 5);
      ctx.fillStyle = c.muted;
      ctx.fillText(t.onda, 6, 14);
      ctx.textAlign = 'center';
      ctx.fillText(t.barriera, (X(0, w) + X(p.a, w)) / 2, base + 18);
      // ψ attorno al livello E
      const fase = cexp(C(0, -p.E * p.tempo * 2));
      const amp = 34;
      ctx.beginPath();
      ctx.moveTo(0, yE);
      const punti = [];
      for (let px = 0; px <= w; px += 2) {
        const x = XMIN + (px / w) * (XMAX - XMIN);
        const ps = mul(sol.psi(x), fase);
        punti.push([px, ps]);
        ctx.lineTo(px, yE - amp * 0.5 * (ps[0] * ps[0] + ps[1] * ps[1]));
      }
      ctx.lineTo(w, yE); ctx.closePath();
      ctx.fillStyle = c.accent; ctx.globalAlpha = 0.22; ctx.fill(); ctx.globalAlpha = 1;
      if (p.re) {
        ctx.beginPath();
        punti.forEach(([px, ps], i) => { const y = yE - amp * 0.5 * ps[0]; i ? ctx.lineTo(px, y) : ctx.moveTo(px, y); });
        ctx.strokeStyle = c.accent; ctx.lineWidth = 2; ctx.stroke();
      }
    }
    // --- particelle ---
    {
      const { ctx, w, h } = tPart;
      ctx.clearRect(0, 0, w, h);
      barriera(tPart, c, h, h - 6, h - 12);
      ctx.fillStyle = c.muted; ctx.font = '12px system-ui'; ctx.textAlign = 'left';
      ctx.fillText(t.part, 6, 14);
      for (const v of voli) {
        ctx.beginPath(); ctx.arc(v.x * w, v.y, 3.2, 0, 2 * Math.PI);
        ctx.fillStyle = v.fatto ? (v.passa ? c.ok : c.bad) : c.accent2;
        ctx.fill();
      }
      ctx.textAlign = 'right'; ctx.fillStyle = c.ok;
      ctx.fillText(`${t.passate}: ${passate}`, w - 8, 14);
      ctx.textAlign = 'left'; ctx.fillStyle = c.bad;
      ctx.fillText(`${t.rimbalzate}: ${rimbalzate}`, 6, h - 10);
    }
    const tot = passate + rimbalzate;
    const misura = tot ? ` · misurato: <b>${((passate / tot) * 100).toFixed(1)}%</b>` : '';
    const classico = p.E >= p.V ? t.passaSempre : t.rimbalzaSempre;
    out.innerHTML = `${t.trasm}: <b>${(sol.T * 100).toFixed(sol.T < 0.01 ? 3 : 1)}%</b>${misura} · ${t.classico} ${classico}.`;
  }

  alRidimensionamento(box, () => { tOnda.adatta(); tPart.adatta(); disegna(); });
  ciclo(box, (dt) => {
    p.tempo += dt;
    if (p.auto) daLanciare = Math.max(daLanciare, 1);
    accumulo += dt * 12;
    while (accumulo >= 1 && daLanciare > 0) {
      accumulo -= 1; daLanciare--;
      voli.push({ x: 0, y: 26 + Math.random() * (tPart.h - 46), passa: Math.random() < sol.T, v: 0.35, fatto: false });
    }
    if (daLanciare === 0) accumulo = Math.min(accumulo, 1);
    const w = tPart.w;
    const xBar = X(0, w) / w, xFine = X(p.a, w) / w;
    for (const v of voli) {
      v.x += v.v * dt;
      if (!v.fatto && v.v > 0 && v.x >= xBar) {
        if (!v.passa) { v.v = -v.v; v.x = xBar; v.fatto = true; rimbalzate++; }
        else if (v.x >= xFine) { v.fatto = true; passate++; }
      }
    }
    voli = voli.filter((v) => v.x > -0.02 && v.x < 1.02);
    disegna();
  });
}
