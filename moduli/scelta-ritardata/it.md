## Idea in breve

Un fotone entra in un apparato dove può comportarsi da **onda** (passare da due strade insieme e interferire) o da **particella** (prendere una strada sola). Che cosa succede se si sceglie quale dei due esperimenti fare **quando il fotone è già in viaggio**? John Wheeler propose questa domanda nel 1978. Gli esperimenti rispondono: il risultato è sempre coerente con la scelta, anche se arriva dopo.

## Spiegazione

### L'interferometro di Mach-Zehnder

Un fotone incontra un **divisore di fascio** (BS1), uno specchio semitrasparente che lo manda per metà a destra e per metà in alto. Due specchi riportano i due bracci in un secondo divisore (BS2), con due rivelatori D1 e D2 all'uscita.

- **Con BS2:** i due bracci si ricombinano e interferiscono. Regolando la differenza di cammino (lo sfasamento $\varphi$) si può fare in modo che il fotone arrivi **sempre** in D1. È il comportamento da onda: il fotone ha "esplorato" entrambe le strade.
- **Senza BS2:** ogni braccio porta dritto a un solo rivelatore. Il clic di D1 o di D2 dice quale strada ha preso il fotone, e i due rivelatori scattano 50% e 50%. È il comportamento da particella.

### La scelta ritardata

Sembrerebbe che il fotone, arrivato a BS1, debba "decidere" se comportarsi da onda (dividersi) o da particella (prendere una strada). Wheeler propose di inserire o togliere BS2 **dopo** che il fotone ha superato BS1, quando quella "decisione" dovrebbe essere già presa.

Il risultato: con BS2 inserito all'ultimo momento si vede sempre l'interferenza; con BS2 tolto all'ultimo momento si vede sempre il comportamento da particella. Il fotone non può aver "saputo" in anticipo quale esperimento lo aspettava.

### Il fotone cambia il passato?

No. L'errore sta nell'immaginare che il fotone, prima della misura, **sia** un'onda o una particella con una storia ben definita. La meccanica quantistica non assegna al fotone un percorso finché l'esperimento non è completo. Come disse Bohr, nessun fenomeno è un fenomeno finché non è un fenomeno osservato. Nessuna informazione viaggia nel passato: la scelta cambia solo quale domanda si pone alla natura.

### Su scala cosmica

Wheeler immaginò anche una versione gigantesca: la luce di un quasar lontano miliardi di anni luce, deviata da una galassia che fa da lente, arriva sulla Terra da due strade. Scegliere oggi come osservarla decide se vedremo l'interferenza tra percorsi lunghi miliardi di anni. Nel 2018 un esperimento ha usato la luce di quasar lontani per scegliere le impostazioni di un [test di Bell](#/modulo/entanglement).

## Simulazione

{{simulazione}}

Prova a:

- tenere BS2 **sempre inserito** e cambiare lo sfasamento: a 0° tutti i fotoni vanno in D1, a 180° tutti in D2;
- tenere BS2 **sempre tolto**: 50% e 50%, qualunque sia lo sfasamento;
- passare alla **scelta ritardata**: la decisione arriva a metà del viaggio, eppure i fotoni "con BS2" mostrano interferenza e quelli "senza BS2" no.

:::approfondito

## Formule essenziali

Con BS2 le probabilità di arrivo ai due rivelatori dipendono dallo sfasamento $\varphi$:

$$P(D_1) = \cos^2\frac{\varphi}{2}, \qquad P(D_2) = \sin^2\frac{\varphi}{2}$$

Senza BS2:

$$P(D_1) = P(D_2) = \frac12$$

Visibilità delle frange $V$ e conoscenza del percorso $D$ (Englert, 1996): più si sa sul percorso, meno si vede l'interferenza.

$$V^2 + D^2 \le 1$$

:::

## Un po' di storia

- **1978**: John Archibald Wheeler propone l'esperimento a scelta ritardata.
- **1987**: primi esperimenti con fotoni nei laboratori di Maryland e Monaco.
- **2007**: Vincent Jacques, Alain Aspect e colleghi realizzano la versione ideale, con BS2 inserito o tolto da un generatore casuale veloce.
- **2017**: un gruppo italiano dell'Università di Padova ripete l'esperimento facendo rimbalzare i fotoni sui satelliti in orbita.
