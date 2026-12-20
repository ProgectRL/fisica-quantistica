## Idea in breve

Due particelle nate insieme possono restare **entangled** ("intrecciate"): finché nessuno le misura, nessuna delle due ha uno spin definito, eppure i risultati delle misure sono sempre correlati, anche a chilometri di distanza. John Bell ha dimostrato che queste correlazioni sono **troppo forti** per essere spiegate da istruzioni nascoste che le particelle si portano dietro. Gli esperimenti gli hanno dato ragione.

## Spiegazione

### La coppia di singoletto

Prendiamo due elettroni nello stato di **singoletto**: lo spin totale è zero. Alice misura lo spin del primo, Bob quello del secondo, ognuno lungo una direzione a sua scelta.

- Se misurano **lungo la stessa direzione**, i risultati sono sempre **opposti**: se Alice trova "su", Bob trova "giù".
- Il risultato di ciascuno, preso da solo, è **del tutto casuale** (50% e 50%).

### Il dubbio di Einstein

Einstein, Podolsky e Rosen (1935) conclusero che le particelle dovessero portare con sé dei "bigliettini" con le risposte già scritte: delle **variabili nascoste locali**. Così la correlazione non avrebbe nulla di misterioso, come due guanti separati in due scatole: se apri la tua e trovi il sinistro, sai subito che l'altro è il destro.

### Il teorema di Bell

Nel 1964 John Bell trovò il modo di mettere alla prova l'idea. Se Alice e Bob scelgono **angoli diversi**, qualsiasi modello a variabili nascoste locali deve rispettare una disuguaglianza. Nella forma CHSH, con due angoli per Alice ($a$, $a'$) e due per Bob ($b$, $b'$):

$$|S| \le 2$$

La meccanica quantistica prevede invece fino a $|S| = 2\sqrt 2 \approx 2{,}83$.

### Cosa *non* significa

L'entanglement **non permette di inviare messaggi** più veloci della luce: Alice da sola vede solo risultati casuali. La correlazione appare soltanto quando Alice e Bob confrontano i dati, con un canale normale. È però alla base della crittografia quantistica, del teletrasporto quantistico e dei computer quantistici.

## Simulazione

{{simulazione}}

Il grafico mostra la correlazione $E$ (da −1 = sempre opposti a +1 = sempre uguali) in funzione della differenza di angolo tra i rivelatori. La curva blu è la previsione quantistica, quella arancione un modello classico locale in cui ogni coppia nasce con una direzione nascosta comune.

Prova a misurare 10 000 coppie con gli **angoli ottimali** (0°, 90°, 45°, 135°): il modello classico si ferma a $|S| \approx 2$, la meccanica quantistica arriva a circa 2,83. Poi sposta gli angoli e cerca di far violare la disuguaglianza al modello classico: non ci riuscirai.

:::approfondito

## Formule essenziali

Stato di singoletto:

$$|\Psi^-\rangle = \frac{1}{\sqrt 2}\left(|{\uparrow}{\downarrow}\rangle - |{\downarrow}{\uparrow}\rangle\right)$$

Correlazione prevista con rivelatori ad angolo $a$ e $b$:

$$E(a,b) = -\cos(a-b)$$

Parametro CHSH:

$$S = E(a,b) - E(a,b') + E(a',b) + E(a',b')$$

Variabili nascoste locali: $|S|\le 2$. Meccanica quantistica: $|S| \le 2\sqrt 2$ (limite di Tsirelson).

:::

## Un po' di storia

- **1935**: Einstein, Podolsky e Rosen pubblicano il "paradosso EPR". Nello stesso anno Schrödinger conia il termine *Verschränkung* (entanglement).
- **1964**: John Bell dimostra il suo teorema.
- **1969**: Clauser, Horne, Shimony e Holt formulano la versione CHSH, adatta agli esperimenti.
- **1972**: Stuart Freedman e John Clauser osservano la prima violazione con fotoni.
- **1982**: Alain Aspect e collaboratori cambiano gli angoli mentre i fotoni sono in volo.
- **2015**: tre esperimenti (Delft, Vienna, NIST) chiudono insieme le principali "scappatoie".
- **2022**: Aspect, Clauser e Zeilinger ricevono il premio Nobel per la fisica.
