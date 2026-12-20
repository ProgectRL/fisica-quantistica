// Simulazione: esperimento a scelta ritardata di Wheeler in un interferometro di Mach-Zehnder.
// Con il secondo divisore di fascio (BS2) i due percorsi si ricombinano: interferenza,
// P(D1) = cos²(φ/2). Senza BS2 ogni rivelatore indica un percorso: 50% e 50%.
// Nella modalità "ritardata" si decide se inserire BS2 quando il fotone ha già superato BS1.
import { lingua, colori, tela, comandi, scelta, cursore, pulsante, lettura, ciclo, alRidimensionamento } from '../../assets/sim-utils.js';

const T = {
  it: {
    modo: 'Secondo divisore BS2', modi: [['si', 'Sempre inserito'], ['no', 'Sempre tolto'], ['ritardo', 'Scelta a caso, a fotone già partito']],
    fase: 'Sfasamento φ tra i due bracci', vel: 'Fotoni al secondo', azzera: 'Azzera', uno: 'Invia 1 fotone',
    con: 'Con BS2 (ricombinati)', senza: 'Senza BS2 (percorso noto)', sorgente: 'sorgente',
    scelto: 'Scelta fatta ora: BS2', inserito: 'inserito', tolto: 'tolto',
    spiega: 'Con BS2 il fotone si comporta da onda (passa da entrambi i bracci); senza, da particella (un braccio solo). La scelta arriva quando il fotone ha già superato BS1, eppure i risultati sono sempre coerenti con la scelta.',
  },
  en: {
    modo: 'Second beam splitter BS2', modi: [['si', 'Always in'], ['no', 'Always out'], ['ritardo', 'Random choice, after the photon has left']],
    fase: 'Phase shift φ between the arms', vel: 'Photons per second', azzera: 'Reset', uno: 'Send 1 photon',
    con: 'With BS2 (recombined)', senza: 'Without BS2 (path known)', sorgente: 'source',
    scelto: 'Choice made now: BS2', inserito: 'in', tolto: 'out',
    spiega: 'With BS2 the photon behaves as a wave (it takes both arms); without it, as a particle (one arm only). The choice is made after the photon has passed BS1, yet the results always match the choice.',
  },
};

export default function avvia(box, lang) {
  const t = lingua(T, lang);
  const p = { modo: 'ritardo', fase: 0, rate: 3 };
  // conteggi[con/senza][D1/D2]
  let cnt = { con: [0, 0], senza: [0, 0] };
  let fotoni = []; // { s: progresso 0..1, bs2: bool | null, esito }
  let accumulo = 0, avviso = '', avvisoT = 0;

  const tl = tela(box, 280);
  const c1 = comandi(box);
  scelta(c1, t.modo, t.modi, p.modo, (v) => { p.modo = v; });
  cursore(c1, { etichetta: t.fase, min: 0, max: 360, passo: 5, valore: p.fase, formato: (v) => v + '°', onInput: (v) => { p.fase = v; } });
  cursore(c1, { etichetta: t.vel, min: 0, max: 20, passo: 1, valore: p.rate, onInput: (v) => { p.rate = v; } });
  const c2 = comandi(box);
  pulsante(c2, t.uno, () => lancia());
  pulsante(c2, t.azzera, () => { cnt = { con: [0, 0], senza: [0, 0] }; }, true);
  const out = lettura(box);

  function lancia() {
    fotoni.push({ s: 0, bs2: p.modo === 'ritardo' ? null : p.modo === 'si', esito: null, braccio: Math.random() < 0.5 ? 0 : 1 });
  }

  // geometria: S → BS1 (in basso a sinistra), specchi, BS2 (in alto a destra), D1 a destra, D2 in alto
  function geo(w, h) {
    const m = 40;
    return {
      S: [14, h - m], BS1: [m + 60, h - m], M1: [w - m - 120, h - m], M2: [m + 60, m + 20], BS2: [w - m - 120, m + 20],
      D1: [w - 40, m + 20], D2: [w - m - 120, 14],
    };
  }

  const lerp = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];

  function disegna() {
    const { ctx, w, h } = tl;
    const c = colori();
    const g = geo(w, h);
    ctx.clearRect(0, 0, w, h);
    // percorsi
    ctx.strokeStyle = c.line; ctx.lineWidth = 2;
    const linea = (a, b) => { ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); };
    linea(g.S, g.BS1); linea(g.BS1, g.M1); linea(g.M1, g.BS2); linea(g.BS1, g.M2); linea(g.M2, g.BS2); linea(g.BS2, g.D1); linea(g.BS2, g.D2);
    // specchi e divisori
    const specchio = (pt, col, tratteggio = false) => {
      ctx.save(); ctx.translate(...pt); ctx.rotate(-Math.PI / 4);
      ctx.strokeStyle = col; ctx.lineWidth = 4; if (tratteggio) ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(16, 0); ctx.stroke(); ctx.restore();
    };
    specchio(g.BS1, c.accent);
    specchio(g.M1, c.muted); specchio(g.M2, c.muted);
    const bs2Ora = p.modo === 'si' ? true : p.modo === 'no' ? false : null;
    specchio(g.BS2, bs2Ora === false ? c.line : c.accent, bs2Ora === null);
    ctx.fillStyle = c.muted; ctx.font = '11px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('BS1', g.BS1[0], g.BS1[1] + 26); ctx.fillText('BS2', g.BS2[0] - 26, g.BS2[1] + 4);
    ctx.fillText(t.sorgente, g.S[0] + 18, g.S[1] + 26);
    // sfasatore sul braccio superiore
    const ph = lerp(g.M2, g.BS2, 0.5);
    ctx.strokeStyle = c.accent2; ctx.strokeRect(ph[0] - 10, ph[1] - 12, 20, 24);
    ctx.fillStyle = c.accent2; ctx.fillText(`φ=${p.fase}°`, ph[0], ph[1] + 28);
    // rivelatori
    const riv = (pt, nome, k) => {
      ctx.fillStyle = c.card; ctx.strokeStyle = c.ok; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(pt[0], pt[1], 12, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      ctx.fillStyle = c.ok; ctx.font = 'bold 11px system-ui'; ctx.fillText(nome, pt[0], pt[1] + 4);
    };
    riv(g.D1, 'D1', 0); riv(g.D2, 'D2', 1);
    // fotoni: prima di BS1 un punto; dopo, due "metà d'onda" su entrambi i bracci
    for (const f of fotoni) {
      const pts = [];
      if (f.s < 0.15) pts.push([lerp(g.S, g.BS1, f.s / 0.15), 1]);
      else if (f.s < 0.85) {
        const u = (f.s - 0.15) / 0.7;
        const braccio = (A, B) => (u < 0.5 ? lerp(g.BS1, A, u / 0.5) : lerp(A, g.BS2, (u - 0.5) / 0.5));
        // senza BS2 (scelta già fatta) il fotone si comporta da particella: un braccio solo
        if (f.bs2 === false && (p.modo === 'no' || u >= 0.5)) pts.push([braccio(f.braccio === 0 ? g.M1 : g.M2), 1]);
        else pts.push([braccio(g.M1), 0.6], [braccio(g.M2), 0.6]);
      } else if (f.esito !== null) {
        const u = (f.s - 0.85) / 0.15;
        pts.push([lerp(g.BS2, f.esito === 0 ? g.D1 : g.D2, u), 1]);
      }
      for (const [pt, a] of pts) {
        ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(pt[0], pt[1], 6, 0, 2 * Math.PI);
        ctx.fillStyle = c.accent2; ctx.shadowColor = c.accent2; ctx.shadowBlur = 14; ctx.fill(); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
      }
    }
    if (avvisoT > 0) {
      ctx.fillStyle = c.accent2; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center';
      ctx.fillText(avviso, (g.BS1[0] + g.M1[0]) / 2, h / 2 + 4);
    }
  }

  function tabella() {
    const r = (nome, v) => {
      const tot = v[0] + v[1];
      const pc = (x) => (tot ? Math.round((x / tot) * 100) + '%' : '–');
      return `${nome}: D1 <b>${v[0]}</b> (${pc(v[0])}) · D2 <b>${v[1]}</b> (${pc(v[1])})`;
    };
    out.innerHTML = `${r(t.con, cnt.con)}<br>${r(t.senza, cnt.senza)}<br>${t.spiega}`;
  }

  alRidimensionamento(box, () => { tl.adatta(); disegna(); });
  ciclo(box, (dt) => {
    accumulo += dt * p.rate;
    while (accumulo >= 1) { accumulo -= 1; lancia(); }
    avvisoT -= dt;
    for (const f of fotoni) {
      const prima = f.s;
      f.s += dt * 0.45;
      // la scelta ritardata avviene a metà del percorso, quando il fotone è già oltre BS1
      if (f.bs2 === null && prima < 0.5 && f.s >= 0.5) {
        f.bs2 = Math.random() < 0.5;
        avviso = `${t.scelto} ${f.bs2 ? t.inserito : t.tolto}`; avvisoT = 0.8;
      }
      if (f.esito === null && f.s >= 0.85) {
        if (f.bs2) f.esito = Math.random() < Math.cos((p.fase * Math.PI / 180) / 2) ** 2 ? 0 : 1;
        else f.esito = f.braccio === 0 ? 1 : 0; // senza BS2: braccio in basso → D2, braccio in alto → D1
      }
    }
    fotoni = fotoni.filter((f) => {
      if (f.s < 1) return true;
      cnt[f.bs2 ? 'con' : 'senza'][f.esito]++;
      return false;
    });
    disegna();
    tabella();
  });
}
