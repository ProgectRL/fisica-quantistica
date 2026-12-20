// Simulazione: il gatto di Schrödinger.
// Un atomo radioattivo con tempo di dimezzamento fissato. Finché la scatola è chiusa
// lo stato è √(1−P)|vivo⟩ + √P|fantasma⟩, con P = 1 − 2^(−t/T½). Aprendo si "misura".
import { lingua, colori, tela, comandi, cursore, pulsante, lettura, ciclo, alRidimensionamento } from '../../assets/sim-utils.js';

const T = {
  it: {
    dimezz: 'Tempo di dimezzamento dell\'atomo', apri: '📦 Apri la scatola', chiudi: '🔁 Richiudi e ricomincia',
    cento: 'Ripeti 100 volte', azzera: 'Azzera statistiche', attesa: 'Minuti di attesa prima di aprire',
    chiusa: 'Scatola chiusa', aperta: 'Scatola aperta', vivo: 'vivo', morto: 'fantasma',
    sovrapp: 'Stato (finché nessuno guarda)', ampiezza: 'ampiezza', prob: 'probabilità',
    atomo: 'atomo', geiger: 'contatore Geiger', fiala: 'fiala', min: 'min',
    risVivo: 'Il gatto è vivo e fa le fusa! 😺', risMorto: 'L\'atomo è decaduto: il gatto è diventato un fantasma. 👻',
    stat: 'Aperture', teoria: 'Previsione', dopo: 'dopo',
  },
  en: {
    dimezz: 'Half-life of the atom', apri: '📦 Open the box', chiudi: '🔁 Close it and start again',
    cento: 'Repeat 100 times', azzera: 'Reset statistics', attesa: 'Minutes to wait before opening',
    chiusa: 'Box closed', aperta: 'Box open', vivo: 'alive', morto: 'ghost',
    sovrapp: 'State (while nobody looks)', ampiezza: 'amplitude', prob: 'probability',
    atomo: 'atom', geiger: 'Geiger counter', fiala: 'vial', min: 'min',
    risVivo: 'The cat is alive and purring! 😺', risMorto: 'The atom decayed: the cat has become a ghost. 👻',
    stat: 'Openings', teoria: 'Prediction', dopo: 'after',
  },
};

export default function avvia(box, lang) {
  const t = lingua(T, lang);
  const p = { mezza: 30, attesa: 30, tempo: 0, aperta: false, esito: null, vivi: 0, morti: 0, scuoti: 0 };

  const riga = document.createElement('div');
  riga.className = 'sim-row';
  box.appendChild(riga);
  const sinistra = document.createElement('div');
  const destra = document.createElement('div');
  riga.append(sinistra, destra);
  const tl = tela(sinistra, 260);
  const ts = tela(destra, 260);
  const c1 = comandi(box);
  cursore(c1, { etichetta: t.dimezz, min: 5, max: 120, passo: 5, valore: p.mezza, formato: (v) => `${v} ${t.min}`, onInput: (v) => { p.mezza = v; ricomincia(); } });
  cursore(c1, { etichetta: t.attesa, min: 0, max: 180, passo: 5, valore: p.attesa, formato: (v) => `${v} ${t.min}`, onInput: (v) => { p.attesa = v; ricomincia(); } });
  const c2 = comandi(box);
  const bApri = pulsante(c2, t.apri, () => (p.aperta ? ricomincia() : apri()));
  pulsante(c2, t.cento, () => {
    const P = prob(p.attesa);
    for (let i = 0; i < 100; i++) (Math.random() < P ? p.morti++ : p.vivi++);
    disegna();
  }, true);
  pulsante(c2, t.azzera, () => { p.vivi = p.morti = 0; disegna(); }, true);
  const out = lettura(box);

  const prob = (min) => 1 - Math.pow(2, -min / p.mezza);

  function apri() {
    const P = prob(Math.min(p.tempo, p.attesa));
    p.esito = Math.random() < P ? 'morto' : 'vivo';
    p.esito === 'morto' ? p.morti++ : p.vivi++;
    p.aperta = true;
    bApri.textContent = t.chiudi;
    disegna();
  }
  function ricomincia() {
    p.aperta = false; p.esito = null; p.tempo = 0;
    bApri.textContent = t.apri;
    disegna();
  }

  function gatto(ctx, x, y, emoji, alfa, dim) {
    ctx.globalAlpha = alfa;
    ctx.font = `${dim}px system-ui, "Apple Color Emoji", "Segoe UI Emoji"`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(emoji, x, y);
    ctx.globalAlpha = 1; ctx.textBaseline = 'alphabetic';
  }

  function disegna() {
    const { ctx, w, h } = tl;
    const c = colori();
    ctx.clearRect(0, 0, w, h);
    const tempo = Math.min(p.tempo, p.attesa);
    const P = prob(tempo);
    // --- la scatola ---
    const bw = w - 24, bh = h - 50;
    const bx = 12, by = 30;
    const scossa = p.aperta ? 0 : Math.sin(p.scuoti * 9) * 1.2;
    ctx.save(); ctx.translate(scossa, 0);
    ctx.strokeStyle = c.accent2; ctx.lineWidth = 2.5;
    ctx.fillStyle = c.card;
    ctx.fillRect(bx, by, bw, bh); ctx.strokeRect(bx, by, bw, bh);
    ctx.fillStyle = c.muted; ctx.font = '12px system-ui'; ctx.textAlign = 'left';
    ctx.fillText(`${p.aperta ? t.aperta : t.chiusa} · t = ${Math.round(tempo)} ${t.min}`, bx, by - 10);
    // apparato: atomo, Geiger, martelletto, fiala
    const ay = by + 34;
    const xa = bx + bw * 0.12, xg = bx + bw * 0.38, xf = bx + bw * 0.66;
    ctx.beginPath(); ctx.arc(xa, ay, 9, 0, 2 * Math.PI);
    const decaduto = p.aperta && p.esito === 'morto';
    ctx.fillStyle = p.aperta ? (decaduto ? c.muted : c.ok) : c.accent3;
    ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = p.aperta ? 0 : 10 + 6 * Math.sin(p.scuoti * 4);
    ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = c.muted; ctx.font = '11px system-ui'; ctx.textAlign = 'center';
    ctx.fillText(t.atomo, xa, ay + 24);
    ctx.strokeStyle = c.line; ctx.lineWidth = 2;
    ctx.strokeRect(xg - 24, ay - 10, 48, 20);
    ctx.fillText(t.geiger, xg, ay + 24);
    ctx.beginPath(); ctx.moveTo(xa + 12, ay); ctx.lineTo(xg - 24, ay); ctx.moveTo(xg + 24, ay); ctx.lineTo(xf - 8, ay); ctx.stroke();
    ctx.strokeStyle = decaduto ? c.bad : c.accent;
    ctx.strokeRect(xf - 6, ay - 12, 12, 24);
    ctx.fillText(t.fiala, xf, ay + 24);
    // il gatto (o i due gatti sovrapposti)
    const gx = bx + bw * 0.5, gy = by + bh * 0.6;
    if (p.aperta) {
      gatto(ctx, gx, gy, p.esito === 'vivo' ? '😺' : '👻', 1, 70);
    } else {
      // sovrapposizione: i due esiti sfumano uno nell'altro
      const osc = 0.5 + 0.5 * Math.sin(p.scuoti * 2.2);
      gatto(ctx, gx - 30, gy, '😺', 0.15 + 0.75 * (1 - P) * (0.7 + 0.3 * osc), 58);
      gatto(ctx, gx + 30, gy, '👻', 0.15 + 0.75 * P * (0.7 + 0.3 * (1 - osc)), 58);
      ctx.fillStyle = c.accent; ctx.font = 'bold 28px system-ui'; ctx.textAlign = 'center';
      ctx.fillText('?', gx, by + bh - 12);
    }
    ctx.restore();
    // --- lo stato quantistico ---
    {
      const { ctx, w: ws, h: hs } = ts;
      ctx.clearRect(0, 0, ws, hs);
      const sx = 12, sw = ws - 24;
      ctx.fillStyle = c.muted; ctx.font = '12px system-ui'; ctx.textAlign = 'left';
      ctx.fillText(t.sovrapp, sx, by - 10);
      ctx.fillStyle = c.text; ctx.font = '15px "Times New Roman", serif';
      const a = Math.sqrt(1 - P), b = Math.sqrt(P);
      const testo = p.aperta ? `|ψ⟩ = |${p.esito === 'vivo' ? t.vivo : t.morto}⟩` : `|ψ⟩ = ${a.toFixed(2)}|${t.vivo}⟩ + ${b.toFixed(2)}|${t.morto}⟩`;
      ctx.fillText(testo, sx, by + 14, sw);
      const barre = [[t.vivo, p.aperta ? (p.esito === 'vivo' ? 1 : 0) : 1 - P, c.ok], [t.morto, p.aperta ? (p.esito === 'morto' ? 1 : 0) : P, c.accent3]];
      barre.forEach(([nome, v, col], i) => {
        const y = by + 40 + i * 44;
        ctx.fillStyle = c.line; ctx.fillRect(sx, y, sw, 16);
        ctx.fillStyle = col; ctx.fillRect(sx, y, sw * v, 16);
        ctx.fillStyle = c.muted; ctx.font = '12px system-ui';
        ctx.fillText(`${nome}: ${t.prob} ${(v * 100).toFixed(0)}%`, sx, y + 32);
      });
      // statistica delle aperture
      const tot = p.vivi + p.morti;
      const y = by + 140;
      ctx.fillStyle = c.text; ctx.font = '13px system-ui';
      ctx.fillText(`${t.stat}: ${tot}`, sx, y);
      if (tot) {
        ctx.fillStyle = c.ok; ctx.fillText(`😺 ${p.vivi} (${((p.vivi / tot) * 100).toFixed(0)}%)`, sx, y + 22);
        ctx.fillStyle = c.accent3; ctx.fillText(`👻 ${p.morti} (${((p.morti / tot) * 100).toFixed(0)}%)`, sx, y + 42);
      }
      ctx.fillStyle = c.muted; ctx.font = '12px system-ui';
      ctx.fillText(`${t.teoria} ${t.dopo} ${p.attesa} ${t.min}: 👻 ${(prob(p.attesa) * 100).toFixed(0)}%`, sx, y + 66, sw);
    }
    out.innerHTML = p.aperta ? `<b>${p.esito === 'vivo' ? t.risVivo : t.risMorto}</b>` :
      `${t.sovrapp}: 😺 ${((1 - P) * 100).toFixed(0)}% · 👻 ${(P * 100).toFixed(0)}%`;
  }

  alRidimensionamento(box, () => { tl.adatta(); ts.adatta(); disegna(); });
  ciclo(box, (dt) => {
    p.scuoti += dt;
    // il tempo nella scatola scorre a 20 minuti al secondo fino al momento previsto per aprire
    if (!p.aperta && p.tempo < p.attesa) p.tempo = Math.min(p.attesa, p.tempo + dt * 20);
    disegna();
  });
}
