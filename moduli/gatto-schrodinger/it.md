## Idea in breve

Un gatto chiuso in una scatola con un meccanismo che lo può uccidere se un atomo decade. Secondo la meccanica quantistica, finché nessuno guarda, l'atomo è in una **sovrapposizione** di "decaduto" e "non decaduto". Allora anche il gatto è vivo e morto insieme? Schrödinger inventò questo esperimento mentale nel 1935 proprio per mostrare quanto la domanda fosse assurda.

## Spiegazione

### L'esperimento mentale

Nella scatola ci sono un gatto, un atomo radioattivo, un contatore Geiger e una fiala di veleno. Se l'atomo decade, il contatore scatta, un martelletto rompe la fiala e il gatto muore. Dopo un tempo pari al **tempo di dimezzamento** la probabilità che l'atomo sia decaduto è esattamente del 50%.

Nessuno ha mai fatto l'esperimento con un gatto vero: è un **esperimento mentale**, un ragionamento che serve a mettere alla prova una teoria.

### Il problema

Per un singolo atomo la meccanica quantistica è chiarissima: finché non lo si misura, il suo stato è una **sovrapposizione**

$$|\psi\rangle = \alpha\,|\text{non decaduto}\rangle + \beta\,|\text{decaduto}\rangle$$

dove $|\alpha|^2$ e $|\beta|^2$ sono le probabilità dei due esiti. Ma l'atomo è collegato al contatore, il contatore alla fiala, la fiala al gatto. Se si applicano le stesse regole a tutta la catena, anche il gatto finisce in una sovrapposizione di vivo e morto. Nessuno però ha mai visto un gatto "un po' vivo e un po' morto": aprendo la scatola lo si trova **sempre** in uno solo dei due stati.

Dove finisce allora il mondo quantistico, con le sue sovrapposizioni, e dove comincia il mondo di tutti i giorni? È il **problema della misura**, ancora oggi discusso.

### Le risposte principali

- **Interpretazione di Copenaghen:** la misura fa "collassare" la sovrapposizione in uno dei due esiti. Non dice però con precisione che cosa sia una misura.
- **Decoerenza:** un oggetto grande come un gatto urta continuamente aria, luce e calore. Queste interazioni distruggono in una frazione infinitesima di secondo i legami delicati tra i due esiti (le *coerenze*). In pratica il gatto si comporta subito come vivo **oppure** morto, anche se la teoria non spiega quale dei due.
- **Molti mondi:** non c'è nessun collasso; tutti gli esiti avvengono, in rami diversi della realtà che non comunicano più tra loro.
- **Teorie del collasso spontaneo:** la sovrapposizione si rompe da sola, più in fretta quanto più l'oggetto è grande.

### Gatti veri (ma piccoli)

Oggi in laboratorio si creano **"stati di gatto"**: sovrapposizioni di oggetti sempre più grandi, come fasci di luce con milioni di fotoni, molecole di migliaia di atomi o piccoli cristalli che vibrano. Sono fondamentali per i [computer quantistici](#/modulo/qubit), che lavorano proprio con sovrapposizioni e devono proteggerle dalla decoerenza.

## Simulazione

{{simulazione}}

Prova a:

- aspettare un tempo pari al tempo di dimezzamento e aprire: il gatto è vivo circa una volta su due;
- ripetere 100 volte e confrontare la statistica con la previsione;
- aspettare molto più a lungo: quasi sempre l'atomo è già decaduto.

Ogni volta che apri la scatola trovi **un solo** esito. La sovrapposizione si vede solo nelle probabilità.

:::approfondito

## Formule essenziali

Probabilità che l'atomo sia decaduto dopo un tempo $t$, con tempo di dimezzamento $T_{1/2}$:

$$P(t) = 1 - 2^{-t/T_{1/2}}$$

Stato dell'atomo (e, secondo il paradosso, del gatto) prima della misura:

$$|\psi(t)\rangle = \sqrt{1 - P(t)}\;|\text{vivo}\rangle + \sqrt{P(t)}\;|\text{morto}\rangle$$

:::

## Un po' di storia

- **1935**: Einstein, Podolsky e Rosen pubblicano il paradosso EPR, origine dell'[entanglement](#/modulo/entanglement). Nello stesso anno Erwin Schrödinger, discutendone per lettera con Einstein, propone il gatto.
- **1957**: Hugh Everett formula l'interpretazione a molti mondi.
- **Anni '70–'80**: Dieter Zeh e Wojciech Zurek sviluppano la teoria della decoerenza.
- **1996**: Serge Haroche e David Wineland realizzano i primi "gatti" con atomi e luce (premio Nobel 2012).
