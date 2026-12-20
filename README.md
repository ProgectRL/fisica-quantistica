# ⚛️ Fisica quantistica · Quantum physics

App web che spiega la meccanica quantistica e i suoi esperimenti, con testi in italiano e inglese e simulazioni interattive.
Funziona su GitHub Pages senza alcuna compilazione: solo HTML, CSS e JavaScript.

*A web app explaining quantum mechanics and its experiments, in Italian and English, with interactive simulations. Runs on GitHub Pages with no build step. English instructions are at the bottom.*

## Moduli disponibili

Nell'ordine del percorso guidato:

| Modulo | Tipo | Livello |
|---|---|---|
| 💡 Effetto fotoelettrico | esperimento | base |
| 🌈 Spettri atomici e modello di Bohr | esperimento | base |
| 🌊 Doppia fenditura | esperimento | base |
| 🎯 Principio di indeterminazione | teoria | base |
| 🚇 Effetto tunnel | teoria | intermedio |
| 🧲 Stern-Gerlach | esperimento | intermedio |
| 🚫 Principio di esclusione di Pauli | teoria | intermedio |
| 🐈 Il gatto di Schrödinger | teoria | intermedio |
| 💻 Qubit e computer quantistici | teoria | intermedio |
| 🔗 Entanglement e disuguaglianze di Bell | esperimento | avanzato |
| 🧽 Gomma quantistica | esperimento | avanzato |
| ⏳ Esperimento a scelta ritardata | esperimento | avanzato |

Oltre ai moduli: **percorso guidato** con quiz e progressi salvati nel browser, **glossario** (i termini nei testi si aprono con un tocco), **linea del tempo** dal 1801 a oggi, lettura **semplice** (senza formule) o **approfondita**, tema **scuro al neon** o **chiaro**, e in ogni simulazione i pulsanti **rallenta**, **pausa** e **schermo intero**.

## Come è fatta

```
index.html            pagina unica
moduli.json           indice dei moduli e ordine del percorso guidato
glossario.json        termini del glossario (IT/EN)
linea-tempo.json      eventi della linea del tempo (IT/EN)
assets/
  app.js              navigazione, lingua, Markdown e formule
  sim-utils.js        strumenti comuni per le simulazioni (canvas, cursori, pulsanti…)
  style.css           aspetto (tema scuro al neon e tema chiaro)
  vendor/             marked (Markdown) e KaTeX (formule), inclusi nel progetto
moduli/
  doppia-fenditura/
    it.md             testo in italiano
    en.md             testo in inglese
    sim.js            simulazione (facoltativa)
    quiz.json         domande del quiz finale (facoltativo)
    copertina.svg     illustrazione per la home (facoltativa, 320×160)
  _modello/           modello da copiare per un nuovo modulo
```

## Aggiungere un modulo (teoria o esperimento)

1. Copia la cartella `moduli/_modello` e rinominala, per esempio `moduli/effetto-tunnel`.
   Il nome della cartella è l'identificativo del modulo: solo lettere minuscole, numeri e trattini.
2. Scrivi i testi in `it.md` e `en.md`. Si usa il Markdown normale, più:
   - formule tra `$...$` (in linea) o `$$...$$` (a sé);
   - `{{simulazione}}` nel punto in cui deve comparire la simulazione;
   - collegamenti ad altri moduli con `[testo](#/modulo/id-del-modulo)`;
   - le parti con la matematica tra una riga `:::approfondito` e una riga `:::`: nella lettura «semplice» vengono nascoste.
3. Se c'è una simulazione, modifica `sim.js`. Deve esportare una funzione predefinita
   `export default function avvia(box, lang) { ... }` che disegna dentro `box`.
   Se non serve, cancella `sim.js` e metti `"simulazione": false`.
4. Scrivi il quiz in `quiz.json`: per ogni lingua un elenco di domande con `d` (domanda), `r` (risposte), `ok` (posizione della risposta giusta, da 0) e `perche` (spiegazione). Le risposte vengono mescolate a ogni tentativo.
5. Aggiungi una voce in `moduli.json`, nell'elenco `moduli`, e inserisci l'id in una delle sezioni di `percorso`:

```json
{
  "id": "effetto-tunnel",
  "tipo": "esperimento",
  "livello": "intermedio",
  "icona": "🚇",
  "simulazione": true,
  "copertina": "copertina.svg",
  "quiz": true,
  "titolo": { "it": "Effetto tunnel", "en": "Quantum tunnelling" },
  "sommario": { "it": "Una particella attraversa una barriera che classicamente non potrebbe superare.", "en": "A particle crosses a barrier it classically could not." },
  "collegati": ["indeterminazione"],
  "prima": ["doppia-fenditura"]
}
```

`tipo` è `teoria` o `esperimento`; `livello` è `base`, `intermedio` o `avanzato`; `prima` elenca i moduli da leggere prima (compaiono come «Prima leggi»).
L'ordine delle voci in `moduli.json` è l'ordine in cui compaiono nel menu.

## Provarla sul proprio computer

Il browser non carica i file se si apre `index.html` con un doppio clic: serve un piccolo server.

```bash
python3 -m http.server 8000
```

poi apri http://localhost:8000.

## Installarla come app

È una PWA: si installa dal browser, senza passare dagli store, e funziona anche offline.
- **Android (Chrome)**: pulsante «Installa» in alto, oppure menu ⋮ → «Installa app».
- **iPhone/iPad (Safari)**: Condividi → «Aggiungi alla schermata Home».
- **Computer (Chrome/Edge)**: icona di installazione nella barra degli indirizzi.

Il file `sw.js` salva l'app e tutti i moduli elencati in `moduli.json`. Gli aggiornamenti arrivano da soli alla visita successiva. Se cambi la struttura dei file, aumenta `VERSIONE` in `sw.js`.

## Pubblicazione

Il sito è pubblicato con GitHub Pages dal ramo `main`, cartella principale. Ogni modifica caricata su `main` va online in un paio di minuti.

---

## English: adding a module

1. Copy `moduli/_modello` to `moduli/<your-id>` (lowercase letters, digits and hyphens).
2. Write `it.md` and `en.md` in Markdown. Use `$...$` / `$$...$$` for formulas, `{{simulazione}}` where the simulation goes, and `[text](#/modulo/other-id)` to link modules. Wrap the mathematical parts between a `:::approfondito` line and a `:::` line: they are hidden in "simple" reading mode.
3. Optionally edit `sim.js`, which must `export default function avvia(box, lang)`, and write `quiz.json` (see `_modello`).
4. Add an entry to `moduli.json` (see the example above) and put its id in one of the `percorso` sections. `tipo` is `teoria` (theory) or `esperimento` (experiment); `livello` is `base`, `intermedio` or `avanzato`.

Run locally with `python3 -m http.server 8000`.

## Licenze

Codice e testi: MIT. Librerie incluse: [marked](https://github.com/markedjs/marked) (MIT) e [KaTeX](https://katex.org) (MIT), con le rispettive licenze in `assets/vendor/`.
