// Simulazione: riempimento degli orbitali atomici da Z = 1 a Z = 36.
// Con il principio di Pauli: al massimo 2 elettroni (spin opposti) per orbitale.
// Senza: tutti gli elettroni scenderebbero nell'orbitale 1s.
import { lingua, comandi, cursore, spunta, pulsante, lettura } from '../../assets/sim-utils.js';

const T = {
  it: {
    z: 'Numero atomico Z', pauli: 'Principio di Pauli attivo', piu: '+1 elettrone', meno: '−1 elettrone',
    config: 'Configurazione', energia: 'energia crescente ↑', eccezione: 'Eccezione: conviene avere il sottolivello d mezzo pieno o pieno, quindi un elettrone passa da 4s a 3d.',
    senza: 'Senza Pauli tutti gli elettroni starebbero nello stato più basso, 1s. Niente gusci, niente legami chimici, niente tavola periodica.',
    gasNobile: 'Gas nobile: tutti i gusci occupati sono pieni, l\'atomo è molto stabile e poco reattivo.',
    nomi: ['Idrogeno', 'Elio', 'Litio', 'Berillio', 'Boro', 'Carbonio', 'Azoto', 'Ossigeno', 'Fluoro', 'Neon', 'Sodio', 'Magnesio', 'Alluminio', 'Silicio', 'Fosforo', 'Zolfo', 'Cloro', 'Argon', 'Potassio', 'Calcio', 'Scandio', 'Titanio', 'Vanadio', 'Cromo', 'Manganese', 'Ferro', 'Cobalto', 'Nichel', 'Rame', 'Zinco', 'Gallio', 'Germanio', 'Arsenico', 'Selenio', 'Bromo', 'Kripton'],
  },
  en: {
    z: 'Atomic number Z', pauli: 'Pauli principle on', piu: '+1 electron', meno: '−1 electron',
    config: 'Configuration', energia: 'increasing energy ↑', eccezione: 'Exception: a half-filled or full d subshell is favoured, so one electron moves from 4s to 3d.',
    senza: 'Without Pauli every electron would sit in the lowest state, 1s. No shells, no chemical bonds, no periodic table.',
    gasNobile: 'Noble gas: every occupied shell is full, so the atom is very stable and unreactive.',
    nomi: ['Hydrogen', 'Helium', 'Lithium', 'Beryllium', 'Boron', 'Carbon', 'Nitrogen', 'Oxygen', 'Fluorine', 'Neon', 'Sodium', 'Magnesium', 'Aluminium', 'Silicon', 'Phosphorus', 'Sulfur', 'Chlorine', 'Argon', 'Potassium', 'Calcium', 'Scandium', 'Titanium', 'Vanadium', 'Chromium', 'Manganese', 'Iron', 'Cobalt', 'Nickel', 'Copper', 'Zinc', 'Gallium', 'Germanium', 'Arsenic', 'Selenium', 'Bromine', 'Krypton'],
  },
};

const SIMBOLI = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr'];
// Ordine di riempimento (regola di Madelung) fino al Kripton
const SOTTOLIVELLI = [['1s', 1], ['2s', 1], ['2p', 3], ['3s', 1], ['3p', 3], ['4s', 1], ['3d', 5], ['4p', 3]];
const GAS_NOBILI = [2, 10, 18, 36];
const APICI = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const apice = (n) => String(n).split('').map((d) => APICI[d]).join('');

/** Elettroni per sottolivello, con le due eccezioni Cr e Cu. */
function riempi(Z) {
  const occ = {};
  let resto = Z;
  for (const [nome, orb] of SOTTOLIVELLI) {
    const k = Math.min(resto, 2 * orb);
    occ[nome] = k;
    resto -= k;
  }
  if (Z === 24 || Z === 29) { occ['4s'] = 1; occ['3d'] += 1; }
  return occ;
}

/** Regola di Hund: prima un elettrone "su" in ogni orbitale, poi i "giù". */
function frecce(k, orb) {
  return Array.from({ length: orb }, (_, i) => (i < k ? '↑' : '') + (i + orb < k ? '↓' : ''));
}

export default function avvia(box, lang) {
  const t = lingua(T, lang);
  let Z = 8;
  let pauli = true;

  const vista = document.createElement('div');
  vista.style.cssText = 'display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start';
  box.appendChild(vista);
  const c1 = comandi(box);
  const cz = cursore(c1, { etichetta: t.z, min: 1, max: 36, valore: Z, onInput: (v) => { Z = v; disegna(); } });
  pulsante(c1, t.meno, () => { Z = Math.max(1, Z - 1); cz.valore = Z; disegna(); }, true);
  pulsante(c1, t.piu, () => { Z = Math.min(36, Z + 1); cz.valore = Z; disegna(); });
  spunta(c1, t.pauli, pauli, (v) => { pauli = v; disegna(); });
  const out = lettura(box);

  function scatola(contenuto, evid) {
    return `<span style="display:inline-flex;justify-content:center;align-items:center;width:34px;height:34px;margin:1px;border:2px solid var(${evid ? '--accent2' : '--line'});border-radius:6px;font-size:18px;letter-spacing:-2px;color:var(--accent)">${contenuto}</span>`;
  }

  function disegna() {
    const occ = pauli ? riempi(Z) : { '1s': Z };
    const ordine = [...SOTTOLIVELLI].reverse(); // energia più alta in alto
    let livelli = '';
    for (const [nome, orb] of ordine) {
      const k = occ[nome] || 0;
      let caselle;
      if (!pauli && nome === '1s') {
        caselle = scatola(`<span style="font-size:12px;letter-spacing:0">${'↑'.repeat(Math.min(Z, 6))}${Z > 6 ? '…' : ''} ×${Z}</span>`, true).replace('width:34px', 'width:auto;padding:0 6px');
      } else {
        caselle = frecce(k, orb).map((f) => scatola(f, f.length === 1)).join('');
      }
      livelli += `<div style="display:flex;align-items:center;gap:10px;margin:2px 0"><b style="width:28px">${nome}</b>${caselle}</div>`;
    }
    const conf = Object.entries(occ).filter(([, k]) => k > 0)
      .sort((a, b) => SOTTOLIVELLI.findIndex((s) => s[0] === a[0]) - SOTTOLIVELLI.findIndex((s) => s[0] === b[0]))
      .map(([n, k]) => n + apice(k)).join(' ');
    vista.innerHTML =
      `<div style="min-width:110px;text-align:center;padding:14px;border:2px solid var(--accent);border-radius:12px">
         <div style="font-size:.8rem;color:var(--muted)">${Z}</div>
         <div style="font-size:2.4rem;font-weight:700">${SIMBOLI[Z - 1]}</div>
         <div style="font-size:.85rem">${t.nomi[Z - 1]}</div>
       </div>
       <div><div style="font-size:.8rem;color:var(--muted)">${t.energia}</div>${livelli}</div>`;
    let nota = '';
    if (!pauli) nota = `<span class="bad">${t.senza}</span>`;
    else if (Z === 24 || Z === 29) nota = t.eccezione;
    else if (GAS_NOBILI.includes(Z)) nota = t.gasNobile;
    out.innerHTML = `${t.config}: <b>${conf}</b>${nota ? '<br>' + nota : ''}`;
  }

  disegna();
}
