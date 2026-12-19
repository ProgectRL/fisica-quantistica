// Simulazione: test CHSH di Bell con coppie di spin nello stato di singoletto.
// Confronta la meccanica quantistica con un modello classico a "variabili nascoste locali".
import { lingua, colori, tela, comandi, cursore, pulsante, lettura, alRidimensionamento } from '../../assets/sim-utils.js';

const T = {
  it: {
    a: 'Alice, angolo a', a2: 'Alice, angolo a′', b: 'Bob, angolo b', b2: 'Bob, angolo b′',
    invia: (n) => (n === 1 ? 'Misura 1 coppia' : `Misura ${n.toLocaleString('it')} coppie`), reset: 'Azzera', ottimali: 'Angoli ottimali',
    asseX: 'differenza di angolo tra i rivelatori', asseY: 'correlazione E',
    qm: 'Meccanica quantistica', lhv: 'Modello classico locale',
    coppie: 'Coppie misurate', limite: 'limite classico', tsirelson: 'massimo quantistico',
    viola: 'viola la disuguaglianza di Bell!', rispetta: 'rispetta la disuguaglianza',
    ultime: 'Ultime coppie (Alice / Bob)',
  },
  en: {
    a: 'Alice, angle a', a2: 'Alice, angle a′', b: 'Bob, angle b', b2: 'Bob, angle b′',
    invia: (n) => (n === 1 ? 'Measure 1 pair' : `Measure ${n.toLocaleString('en')} pairs`), reset: 'Reset', ottimali: 'Optimal angles',
    asseX: 'angle difference between detectors', asseY: 'correlation E',
    qm: 'Quantum mechanics', lhv: 'Local classical model',
    coppie: 'Pairs measured', limite: 'classical limit', tsirelson: 'quantum maximum',
    viola: 'violates Bell\'s inequality!', rispetta: 'satisfies the inequality',
    ultime: 'Latest pairs (Alice / Bob)',
  },
};

const rad = (g) => g * Math.PI / 180;

// Meccanica quantistica (singoletto): risultati opposti con probabilità cos²(Δ/2).
function coppiaQM(a, b) {
  const A = Math.random() < 0.5 ? 1 : -1;
  const pOpposti = Math.cos(rad(a - b) / 2) ** 2;
  const B = Math.random() < pOpposti ? -A : A;
  return [A, B];
}

// Modello classico: ogni coppia nasce con una direzione nascosta λ comune;
// ogni rivelatore dà il segno di cos(angolo − λ), Bob con segno opposto.
function coppiaLHV(a, b) {
  const l = Math.random() * 2 * Math.PI;
  const A = Math.cos(rad(a) - l) >= 0 ? 1 : -1;
  const B = Math.cos(rad(b) - l) >= 0 ? -1 : 1;
  return [A, B];
}

export default function avvia(box, lang) {
  const t = lingua(T, lang);
  const ang = { a: 0, a2: 90, b: 45, b2: 135 };
  let dati; // dati[modello][combinazione] = { n, somma }
  let ultime = [];

  const tl = tela(box, 280);
  const c1 = comandi(box);
  const cur = {};
  for (const k of ['a', 'a2', 'b', 'b2']) {
    cur[k] = cursore(c1, { etichetta: t[k], min: 0, max: 360, passo: 5, valore: ang[k], formato: (v) => v + '°', onInput: (v) => { ang[k] = v; azzera(); } });
  }
  const c2 = comandi(box);
  pulsante(c2, t.invia(1), () => misura(1));
  pulsante(c2, t.invia(100), () => misura(100));
  pulsante(c2, t.invia(10000), () => misura(10000));
  pulsante(c2, t.ottimali, () => { Object.assign(ang, { a: 0, a2: 90, b: 45, b2: 135 }); for (const k in cur) cur[k].valore = ang[k]; azzera(); }, true);
  pulsante(c2, t.reset, azzera, true);
  const out = lettura(box);

  const combinazioni = () => [['a', 'b'], ['a', 'b2'], ['a2', 'b'], ['a2', 'b2']];

  function azzera() {
    dati = { qm: combinazioni().map(() => ({ n: 0, s: 0 })), lhv: combinazioni().map(() => ({ n: 0, s: 0 })) };
    ultime = [];
    disegna();
  }

  function misura(k) {
    const comb = combinazioni();
    for (let j = 0; j < k; j++) {
      // per ogni coppia Alice e Bob scelgono a caso uno dei loro due angoli
      const i = Math.floor(Math.random() * 4);
      const [x, y] = comb[i];
      const [A, B] = coppiaQM(ang[x], ang[y]);
      dati.qm[i].n++; dati.qm[i].s += A * B;
      const [A2, B2] = coppiaLHV(ang[x], ang[y]);
      dati.lhv[i].n++; dati.lhv[i].s += A2 * B2;
      if (k <= 100) ultime.unshift(`${A > 0 ? '↑' : '↓'}/${B > 0 ? '↑' : '↓'}`);
    }
    ultime = ultime.slice(0, 12);
    disegna();
  }

  const E = (d) => (d.n ? d.s / d.n : 0);
  // S = E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′)
  const S = (m) => E(m[0]) - E(m[1]) + E(m[2]) + E(m[3]);

  function disegna() {
    const { ctx, w, h } = tl;
    const c = colori();
    ctx.clearRect(0, 0, w, h);
    const L = 46, R = w - 16, top = 16, bot = h - 34;
    const X = (d) => L + (d / 180) * (R - L);
    const Y = (e) => top + (1 - (e + 1) / 2) * (bot - top);
    // assi
    ctx.strokeStyle = c.line; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, Y(0)); ctx.lineTo(R, Y(0)); ctx.moveTo(L, top); ctx.lineTo(L, bot); ctx.stroke();
    ctx.fillStyle = c.muted; ctx.font = '11px system-ui'; ctx.textAlign = 'center';
    for (let d = 0; d <= 180; d += 45) ctx.fillText(d + '°', X(d), bot + 14);
    ctx.fillText(t.asseX, (L + R) / 2, bot + 28);
    ctx.textAlign = 'right';
    for (const e of [-1, 0, 1]) ctx.fillText(e, L - 6, Y(e) + 4);
    ctx.save(); ctx.translate(12, (top + bot) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText(t.asseY, 0, 0); ctx.restore();
    // curve teoriche
    const curva = (f, col) => {
      ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
      for (let d = 0; d <= 180; d += 2) { d ? ctx.lineTo(X(d), Y(f(d))) : ctx.moveTo(X(d), Y(f(d))); }
      ctx.stroke();
    };
    curva((d) => -Math.cos(rad(d)), c.accent);
    curva((d) => -1 + 2 * d / 180, c.accent2);
    // punti misurati
    const comb = combinazioni();
    const delta = (i) => { let d = Math.abs(ang[comb[i][0]] - ang[comb[i][1]]) % 360; return d > 180 ? 360 - d : d; };
    const punti = (m, col) => {
      ctx.fillStyle = col;
      m.forEach((d, i) => { if (d.n) { ctx.beginPath(); ctx.arc(X(delta(i)), Y(E(d)), 5, 0, 2 * Math.PI); ctx.fill(); } });
    };
    punti(dati.qm, c.accent); punti(dati.lhv, c.accent2);
    // legenda
    ctx.textAlign = 'left'; ctx.font = '12px system-ui';
    ctx.fillStyle = c.accent; ctx.fillText('● ' + t.qm + '  E = −cos Δ', L + 10, top + 12);
    ctx.fillStyle = c.accent2; ctx.fillText('● ' + t.lhv, L + 10, top + 28);

    const n = dati.qm.reduce((s, d) => s + d.n, 0);
    const riga = (nome, m, cls) => {
      const s = Math.abs(S(m));
      const viol = s > 2 + 3 / Math.sqrt(Math.max(n, 1)); // margine per l'errore statistico
      return `<div>${nome}: <b class="${cls}">|S| = ${n ? s.toFixed(3) : '–'}</b> ${n ? (viol ? '→ <span class="ok">' + t.viola + '</span>' : '→ ' + t.rispetta) : ''}</div>`;
    };
    out.innerHTML = `<div>${t.coppie}: <b>${n.toLocaleString(lang)}</b> · ${t.limite} |S| ≤ 2 · ${t.tsirelson} 2√2 ≈ 2.828</div>` +
      riga(t.qm, dati.qm, '') + riga(t.lhv, dati.lhv, '') +
      (ultime.length ? `<div>${t.ultime}: ${ultime.join('  ')}</div>` : '');
  }

  alRidimensionamento(box, () => { tl.adatta(); disegna(); });
  azzera();
}
