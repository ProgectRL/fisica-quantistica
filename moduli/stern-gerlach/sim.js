// Simulazione: fino a tre apparati di Stern-Gerlach in fila.
// Dopo ogni magnete si tiene solo il fascio "su" (+) e lo si manda al successivo.
// Regola quantistica per spin 1/2: se l'atomo è "su" lungo l'angolo φ,
// la probabilità di trovarlo "su" lungo θ è cos²((θ − φ)/2).
import { lingua, colori, tela, comandi, cursore, scelta, pulsante, lettura, alRidimensionamento } from '../../assets/sim-utils.js';

const T = {
  it: {
    preset: 'Esperimento', magneti: 'Numero di magneti', angolo: (i) => `Angolo magnete ${i}`,
    invia: (n) => (n === 1 ? 'Invia 1 atomo' : `Invia ${n} atomi`), reset: 'Azzera', forno: 'Forno',
    su: 'su (+)', giu: 'giù (−)', bloccato: 'bloccato',
    presets: [['z', 'Un magnete lungo Z'], ['zz', 'Z poi di nuovo Z'], ['zx', 'Z poi X'], ['zxz', 'Z, poi X, poi di nuovo Z'], ['libero', 'Libero (scegli gli angoli)']],
    nota: {
      z: 'Un solo magnete: metà degli atomi va su, metà giù. Mai valori intermedi.',
      zz: 'Gli atomi già "su" lungo Z restano tutti "su": la misura è ripetibile.',
      zx: 'Misurare lungo X dopo Z dà di nuovo 50% e 50%: sapere Z non dice nulla su X.',
      zxz: 'Sorpresa: dopo la misura lungo X, lo spin lungo Z è di nuovo casuale. La misura X ha cancellato l\'informazione su Z.',
      libero: 'Con un angolo θ tra due magneti, la frazione che passa "su" è cos²(θ/2).',
    },
    atomi: 'Atomi inviati',
  },
  en: {
    preset: 'Experiment', magneti: 'Number of magnets', angolo: (i) => `Magnet ${i} angle`,
    invia: (n) => (n === 1 ? 'Send 1 atom' : `Send ${n} atoms`), reset: 'Reset', forno: 'Oven',
    su: 'up (+)', giu: 'down (−)', bloccato: 'blocked',
    presets: [['z', 'One magnet along Z'], ['zz', 'Z then Z again'], ['zx', 'Z then X'], ['zxz', 'Z, then X, then Z again'], ['libero', 'Free (choose the angles)']],
    nota: {
      z: 'A single magnet: half the atoms go up, half go down. Never anything in between.',
      zz: 'Atoms already "up" along Z all stay "up": the measurement is repeatable.',
      zx: 'Measuring along X after Z gives 50% and 50% again: knowing Z tells nothing about X.',
      zxz: 'Surprise: after the X measurement, spin along Z is random again. Measuring X erased the information about Z.',
      libero: 'With an angle θ between two magnets, the fraction that goes "up" is cos²(θ/2).',
    },
    atomi: 'Atoms sent',
  },
};

const PRESET = { z: [0], zz: [0, 0], zx: [0, 90], zxz: [0, 90, 0] };

export default function avvia(box, lang) {
  const t = lingua(T, lang);
  let angoli = [0, 90, 0];
  let n = 2;
  let conteggi; // per ogni magnete: [su, giù]
  let inviati = 0;
  let presetAttuale = 'zx';

  const tl = tela(box, 260);
  const c1 = comandi(box);
  scelta(c1, t.preset, t.presets, presetAttuale, (v) => applicaPreset(v));
  const selN = scelta(c1, t.magneti, [['1', '1'], ['2', '2'], ['3', '3']], String(n), (v) => { n = Number(v); presetAttuale = 'libero'; azzera(); });
  const cursori = [1, 2, 3].map((i) => cursore(c1, {
    etichetta: t.angolo(i), min: 0, max: 180, passo: 5, valore: angoli[i - 1], formato: (v) => v + '°',
    onInput: (v) => { angoli[i - 1] = v; presetAttuale = 'libero'; azzera(); },
  }));
  const c2 = comandi(box);
  pulsante(c2, t.invia(1), () => invia(1));
  pulsante(c2, t.invia(100), () => invia(100));
  pulsante(c2, t.invia(1000), () => invia(1000));
  pulsante(c2, t.reset, azzera, true);
  const out = lettura(box);

  function applicaPreset(v) {
    presetAttuale = v;
    if (PRESET[v]) {
      n = PRESET[v].length;
      PRESET[v].forEach((a, i) => { angoli[i] = a; });
      selN.value = String(n);
      cursori.forEach((c, i) => { c.valore = angoli[i]; });
    }
    azzera();
  }

  function invia(k) {
    for (let j = 0; j < k; j++) {
      inviati++;
      // atomo dal forno: spin orientato a caso (fascio non polarizzato)
      let stato = null; // angolo lungo cui l'atomo è "su", null = non polarizzato
      for (let i = 0; i < n; i++) {
        const theta = angoli[i];
        const pSu = stato === null ? 0.5 : Math.cos(((theta - stato) * Math.PI / 180) / 2) ** 2;
        if (Math.random() < pSu) {
          conteggi[i][0]++;
          stato = theta; // ora è "su" lungo θ
        } else {
          conteggi[i][1]++;
          break; // il fascio "giù" viene bloccato
        }
      }
    }
    disegna();
  }

  function azzera() {
    conteggi = [[0, 0], [0, 0], [0, 0]];
    inviati = 0;
    cursori.forEach((c, i) => { c.input.disabled = i >= n; });
    disegna();
  }

  function disegna() {
    const { ctx, w, h } = tl;
    const c = colori();
    ctx.clearRect(0, 0, w, h);
    ctx.font = '12px system-ui';
    ctx.textAlign = 'center';
    const y0 = h / 2;
    const passo = (w - 90) / n;
    // forno
    ctx.fillStyle = c.line;
    ctx.fillRect(8, y0 - 22, 50, 44);
    ctx.fillStyle = c.text;
    ctx.fillText(t.forno, 33, y0 + 4);
    let xPrec = 58;
    for (let i = 0; i < n; i++) {
      const xm = 70 + i * passo + passo * 0.25;
      const bw = Math.min(90, passo * 0.38);
      // fascio in ingresso
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(xPrec, y0); ctx.lineTo(xm, y0); ctx.stroke();
      // magnete
      ctx.fillStyle = c.card;
      ctx.strokeStyle = c.accent2;
      ctx.lineWidth = 2;
      ctx.fillRect(xm, y0 - 40, bw, 80);
      ctx.strokeRect(xm, y0 - 40, bw, 80);
      ctx.fillStyle = c.accent2;
      ctx.fillText(`SG ${angoli[i]}°`, xm + bw / 2, y0 - 46);
      // freccia che indica l'orientamento del campo
      const ang = angoli[i] * Math.PI / 180;
      ctx.strokeStyle = c.accent2;
      ctx.beginPath();
      ctx.moveTo(xm + bw / 2 - 14 * Math.sin(ang), y0 + 14 * Math.cos(ang));
      ctx.lineTo(xm + bw / 2 + 14 * Math.sin(ang), y0 - 14 * Math.cos(ang));
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(xm + bw / 2 + 14 * Math.sin(ang), y0 - 14 * Math.cos(ang), 3, 0, 2 * Math.PI);
      ctx.fillStyle = c.accent2; ctx.fill();
      // uscite
      const xo = xm + bw;
      const tot = conteggi[i][0] + conteggi[i][1];
      const [su, giu] = conteggi[i];
      const pct = (v) => (tot ? Math.round((v / tot) * 100) + '%' : '–');
      ctx.lineWidth = 2 + 6 * (tot ? su / tot : 0.5);
      ctx.strokeStyle = c.ok;
      ctx.beginPath(); ctx.moveTo(xo, y0); ctx.lineTo(xo + passo * 0.3, y0 - 55); ctx.stroke();
      ctx.lineWidth = 2 + 6 * (tot ? giu / tot : 0.5);
      ctx.strokeStyle = c.bad;
      ctx.beginPath(); ctx.moveTo(xo, y0); ctx.lineTo(xo + passo * 0.3, y0 + 55); ctx.stroke();
      ctx.fillStyle = c.ok;
      ctx.fillText(`${t.su}: ${su} (${pct(su)})`, xo + passo * 0.3, y0 - 64);
      ctx.fillStyle = c.bad;
      ctx.fillText(`${t.giu}: ${giu} (${pct(giu)})`, xo + passo * 0.3, y0 + 76);
      // blocco sul fascio giù
      ctx.fillStyle = c.muted;
      ctx.fillRect(xo + passo * 0.3 - 4, y0 + 52, 8, 10);
      ctx.fillText(t.bloccato, xo + passo * 0.3, y0 + 92);
      // il fascio su prosegue verso il magnete successivo
      if (i < n - 1) {
        ctx.strokeStyle = c.ok;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(xo + passo * 0.3, y0 - 55); ctx.lineTo(xo + passo * 0.42, y0); ctx.stroke();
        xPrec = xo + passo * 0.42;
      }
    }
    out.innerHTML = `${t.atomi}: <b>${inviati}</b> · ${t.nota[presetAttuale]}`;
  }

  alRidimensionamento(box, () => { tl.adatta(); disegna(); });
  applicaPreset(presetAttuale);
}
