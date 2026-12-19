// Modello di simulazione: copia questo file nella cartella del nuovo modulo.
// La funzione predefinita riceve il riquadro in cui disegnare e la lingua ('it' o 'en').
import { lingua, colori, tela, comandi, cursore, pulsante, lettura, ciclo, alRidimensionamento } from '../../assets/sim-utils.js';

const T = {
  it: { freq: 'Frequenza', reset: 'Azzera' },
  en: { freq: 'Frequency', reset: 'Reset' },
};

export default function avvia(box, lang) {
  const t = lingua(T, lang);
  let f = 1;
  let tempo = 0;

  const tl = tela(box, 200);
  const c = comandi(box);
  cursore(c, { etichetta: t.freq, min: 0.5, max: 5, passo: 0.5, valore: f, onInput: (v) => { f = v; } });
  pulsante(c, t.reset, () => { tempo = 0; }, true);
  const out = lettura(box);

  function disegna() {
    const { ctx, w, h } = tl;
    const col = colori();
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = col.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      const y = h / 2 - Math.sin((x / w) * 2 * Math.PI * f - tempo * 3) * (h / 3);
      x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
    out.textContent = `t = ${tempo.toFixed(1)} s`;
  }

  alRidimensionamento(box, () => { tl.adatta(); disegna(); });
  ciclo(box, (dt) => { tempo += dt; disegna(); });
}
