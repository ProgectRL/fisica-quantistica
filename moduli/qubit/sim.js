// Simulazione: un qubit sulla sfera di Bloch.
// Lo stato α|0⟩ + β|1⟩ è un punto sulla sfera. Le porte logiche quantistiche lo ruotano;
// la misura lo fa "cadere" in |0⟩ o |1⟩ con probabilità |α|² e |β|².
import { lingua, colori, tela, comandi, pulsante, lettura, ciclo, alRidimensionamento } from '../../assets/sim-utils.js';

const T = {
  it: {
    porte: 'Porte logiche', misura: '📏 Misura', cento: 'Prepara e misura 100 volte', reset: 'Riparti da |0⟩',
    stato: 'Stato', prob: 'Probabilità', risultato: 'Risultato della misura', trascina: 'Trascina per ruotare la sfera',
    misure: 'Misure ripetute', spiega: {
      X: 'X: inverte |0⟩ e |1⟩, come il NOT classico (mezzo giro attorno all\'asse x).',
      Y: 'Y: mezzo giro attorno all\'asse y.',
      Z: 'Z: cambia il segno di |1⟩ (mezzo giro attorno all\'asse z). Le probabilità non cambiano, la fase sì.',
      H: 'H (Hadamard): da |0⟩ crea la sovrapposizione (|0⟩ + |1⟩)/√2, con 50% e 50%.',
      S: 'S: un quarto di giro attorno all\'asse z.',
      T: 'T: un ottavo di giro attorno all\'asse z.',
    },
  },
  en: {
    porte: 'Logic gates', misura: '📏 Measure', cento: 'Prepare and measure 100 times', reset: 'Restart from |0⟩',
    stato: 'State', prob: 'Probability', risultato: 'Measurement result', trascina: 'Drag to rotate the sphere',
    misure: 'Repeated measurements', spiega: {
      X: 'X: swaps |0⟩ and |1⟩, like the classical NOT (half turn about the x axis).',
      Y: 'Y: half turn about the y axis.',
      Z: 'Z: flips the sign of |1⟩ (half turn about the z axis). Probabilities stay the same, the phase does not.',
      H: 'H (Hadamard): turns |0⟩ into the superposition (|0⟩ + |1⟩)/√2, 50% and 50%.',
      S: 'S: a quarter turn about the z axis.',
      T: 'T: an eighth of a turn about the z axis.',
    },
  },
};

// rotazioni delle porte sulla sfera: [asse, angolo]
const PORTE = {
  X: [[1, 0, 0], Math.PI], Y: [[0, 1, 0], Math.PI], Z: [[0, 0, 1], Math.PI],
  H: [[Math.SQRT1_2, 0, Math.SQRT1_2], Math.PI], S: [[0, 0, 1], Math.PI / 2], T: [[0, 0, 1], Math.PI / 4],
};

// rotazione di Rodrigues del vettore v attorno all'asse k di un angolo a
function ruota(v, k, a) {
  const c = Math.cos(a), s = Math.sin(a);
  const dot = k[0] * v[0] + k[1] * v[1] + k[2] * v[2];
  const cr = [k[1] * v[2] - k[2] * v[1], k[2] * v[0] - k[0] * v[2], k[0] * v[1] - k[1] * v[0]];
  return [0, 1, 2].map((i) => v[i] * c + cr[i] * s + k[i] * dot * (1 - c));
}

export default function avvia(box, lang) {
  const t = lingua(T, lang);
  let r = [0, 0, 1]; // vettore di Bloch: |0⟩ = polo nord
  let anim = null; // { asse, angolo, fatto, partenza }
  let vista = { yaw: -0.6, pitch: 0.35 };
  let esito = null, conti = [0, 0], ultimaPorta = null;
  let scia = [];

  const riga = document.createElement('div');
  riga.className = 'sim-row';
  box.appendChild(riga);
  const s1 = document.createElement('div'), s2 = document.createElement('div');
  riga.append(s1, s2);
  const tB = tela(s1, 300), tI = tela(s2, 300);
  const c1 = comandi(box);
  for (const g of Object.keys(PORTE)) pulsante(c1, g, () => applica(g));
  const c2 = comandi(box);
  pulsante(c2, t.misura, () => misura());
  pulsante(c2, t.cento, () => {
    const p0 = (1 + r[2]) / 2;
    for (let i = 0; i < 100; i++) conti[Math.random() < p0 ? 0 : 1]++;
  }, true);
  pulsante(c2, t.reset, () => { r = [0, 0, 1]; anim = null; esito = null; conti = [0, 0]; scia = []; ultimaPorta = null; }, true);
  const out = lettura(box);

  function applica(g) {
    if (anim) { r = ruota(anim.partenza, anim.asse, anim.angolo); }
    const [asse, angolo] = PORTE[g];
    anim = { asse, angolo, fatto: 0, partenza: r.slice() };
    esito = null; ultimaPorta = g; scia = [];
  }
  function misura() {
    if (anim) { r = ruota(anim.partenza, anim.asse, anim.angolo); anim = null; }
    const p0 = (1 + r[2]) / 2;
    esito = Math.random() < p0 ? 0 : 1;
    conti[esito]++;
    r = esito === 0 ? [0, 0, 1] : [0, 0, -1];
    scia = [];
  }

  // trascinamento per ruotare la vista (mouse e dito)
  let trasc = null;
  tB.canvas.style.touchAction = 'none';
  tB.canvas.addEventListener('pointerdown', (e) => { trasc = [e.clientX, e.clientY]; tB.canvas.setPointerCapture(e.pointerId); });
  tB.canvas.addEventListener('pointermove', (e) => {
    if (!trasc) return;
    vista.yaw += (e.clientX - trasc[0]) * 0.01;
    vista.pitch = Math.max(-1.2, Math.min(1.2, vista.pitch + (e.clientY - trasc[1]) * 0.01));
    trasc = [e.clientX, e.clientY];
  });
  tB.canvas.addEventListener('pointerup', () => { trasc = null; });

  // proiezione: x della sfera verso chi guarda, y a destra, z in alto
  function proietta(v, cx, cy, R) {
    const [x, y, z] = v;
    const cy_ = Math.cos(vista.yaw), sy = Math.sin(vista.yaw);
    const x1 = x * cy_ - y * sy, y1 = x * sy + y * cy_;
    const cp = Math.cos(vista.pitch), sp = Math.sin(vista.pitch);
    const z2 = z * cp - x1 * sp, prof = x1 * cp + z * sp;
    return [cx + y1 * R, cy - z2 * R, prof];
  }

  function statoTesto(v) {
    const theta = Math.acos(Math.max(-1, Math.min(1, v[2])));
    const phi = Math.atan2(v[1], v[0]);
    const a = Math.cos(theta / 2), b = Math.sin(theta / 2);
    const f = (x) => x.toFixed(2);
    const fase = Math.abs(b) < 1e-3 ? '' : Math.abs(phi) < 0.01 ? '' : ` e^{i·${f(phi)}}`;
    return { a, b, testo: `${f(a)}|0⟩ + ${f(b)}${fase}|1⟩` };
  }

  function disegna() {
    const c = colori();
    const vAtt = anim ? ruota(anim.partenza, anim.asse, anim.angolo * anim.fatto) : r;
    // --- sfera ---
    {
      const { ctx, w, h } = tB;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2 + 6, R = Math.min(w, h) / 2 - 34;
      const grad = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
      grad.addColorStop(0, 'rgba(56,232,255,0.16)'); grad.addColorStop(1, 'rgba(56,232,255,0.03)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.fill();
      ctx.strokeStyle = c.line; ctx.lineWidth = 1; ctx.stroke();
      // equatore e meridiano
      const cerchio = (fn, col, tr) => {
        ctx.beginPath();
        for (let i = 0; i <= 72; i++) { const a = (i / 72) * 2 * Math.PI; const [X, Y] = proietta(fn(a), cx, cy, R); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
        ctx.strokeStyle = col; ctx.setLineDash(tr ? [3, 4] : []); ctx.stroke(); ctx.setLineDash([]);
      };
      cerchio((a) => [Math.cos(a), Math.sin(a), 0], c.line, true);
      cerchio((a) => [Math.cos(a), 0, Math.sin(a)], c.line, true);
      // assi
      const asse = (v, nome, col) => {
        const [x0, y0] = proietta(v.map((q) => -q), cx, cy, R), [x1, y1] = proietta(v, cx, cy, R * 1.12);
        ctx.strokeStyle = col; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.globalAlpha = 1;
        ctx.fillStyle = col; ctx.font = '13px system-ui'; ctx.textAlign = 'center'; ctx.fillText(nome, x1, y1 - 4);
      };
      asse([1, 0, 0], 'x', c.muted); asse([0, 1, 0], 'y', c.muted);
      const [nx, ny] = proietta([0, 0, 1], cx, cy, R), [sx, sy] = proietta([0, 0, -1], cx, cy, R);
      ctx.fillStyle = c.ok; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center';
      ctx.fillText('|0⟩', nx, ny - 10); ctx.fillStyle = c.accent3; ctx.fillText('|1⟩', sx, sy + 20);
      // scia dell'ultima rotazione
      if (scia.length > 1) {
        ctx.strokeStyle = c.accent2; ctx.globalAlpha = 0.6; ctx.lineWidth = 2; ctx.beginPath();
        scia.forEach((v, i) => { const [X, Y] = proietta(v, cx, cy, R); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
        ctx.stroke(); ctx.globalAlpha = 1;
      }
      // vettore di stato
      const [px, py, prof] = proietta(vAtt, cx, cy, R);
      ctx.strokeStyle = c.accent; ctx.lineWidth = 3; ctx.shadowColor = c.accent; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();
      ctx.beginPath(); ctx.arc(px, py, prof > 0 ? 7 : 5, 0, 2 * Math.PI); ctx.fillStyle = c.accent; ctx.fill(); ctx.shadowBlur = 0;
      ctx.fillStyle = c.muted; ctx.font = '11px system-ui'; ctx.textAlign = 'left';
      ctx.fillText(t.trascina, 8, h - 8);
    }
    // --- probabilità e statistica ---
    {
      const { ctx, w, h } = tI;
      ctx.clearRect(0, 0, w, h);
      const st = statoTesto(vAtt);
      ctx.fillStyle = c.muted; ctx.font = '12px system-ui'; ctx.textAlign = 'left';
      ctx.fillText(t.stato, 10, 16);
      ctx.fillStyle = c.text; ctx.font = '16px "Times New Roman", serif';
      ctx.fillText(`|ψ⟩ = ${st.testo}`, 10, 40, w - 20);
      ctx.fillStyle = c.muted; ctx.font = '12px system-ui';
      ctx.fillText(t.prob, 10, 72);
      const barre = [['|0⟩', st.a * st.a, c.ok], ['|1⟩', st.b * st.b, c.accent3]];
      barre.forEach(([n, v, col], i) => {
        const y = 82 + i * 34;
        ctx.fillStyle = c.line; ctx.fillRect(48, y, w - 110, 18);
        ctx.fillStyle = col; ctx.fillRect(48, y, (w - 110) * v, 18);
        ctx.fillStyle = c.text; ctx.font = '14px system-ui'; ctx.fillText(n, 10, y + 14);
        ctx.fillText(`${(v * 100).toFixed(0)}%`, w - 54, y + 14);
      });
      ctx.fillStyle = c.muted; ctx.font = '12px system-ui';
      ctx.fillText(t.misure, 10, 170);
      const tot = conti[0] + conti[1];
      const hb = h - 210;
      conti.forEach((v, i) => {
        const x = 30 + i * ((w - 60) / 2), bw = (w - 60) / 2 - 20;
        const hh = tot ? (v / tot) * hb : 0;
        ctx.fillStyle = i ? c.accent3 : c.ok; ctx.globalAlpha = 0.85;
        ctx.fillRect(x, h - 24 - hh, bw, hh); ctx.globalAlpha = 1;
        ctx.fillStyle = c.text; ctx.textAlign = 'center'; ctx.font = '13px system-ui';
        ctx.fillText(`${i ? '|1⟩' : '|0⟩'}: ${v}`, x + bw / 2, h - 8);
      });
      ctx.textAlign = 'left';
    }
    const testoEsito = esito !== null ? `${t.risultato}: <b>|${esito}⟩</b>. ` : '';
    out.innerHTML = testoEsito + (ultimaPorta ? t.spiega[ultimaPorta] : '');
  }

  alRidimensionamento(box, () => { tB.adatta(); tI.adatta(); });
  ciclo(box, (dt) => {
    if (anim) {
      anim.fatto = Math.min(1, anim.fatto + dt * 1.6);
      scia.push(ruota(anim.partenza, anim.asse, anim.angolo * anim.fatto));
      if (anim.fatto >= 1) { r = ruota(anim.partenza, anim.asse, anim.angolo); anim = null; }
    } else if (scia.length > 60) scia = scia.slice(-60);
    disegna();
  });
}
