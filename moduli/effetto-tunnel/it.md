## Idea in breve

Una pallina che non ha abbastanza energia per superare una collina torna sempre indietro. Una particella quantistica no: ha una piccola probabilità di **comparire dall'altra parte** della barriera, come se ci fosse passata attraverso con un tunnel. È grazie a questo effetto che il Sole splende.

## Spiegazione

In meccanica quantistica una particella è descritta da un'onda, la funzione d'onda $\psi$. Quando l'onda incontra una barriera più alta della sua energia non si ferma di colpo: **dentro la barriera si smorza in modo esponenziale**, cioè diminuisce molto in fretta ma senza diventare mai esattamente zero.

Se la barriera è abbastanza sottile, quando l'onda arriva all'altro lato è ancora un po' viva e continua a propagarsi. Il quadrato della sua ampiezza dice la probabilità di trovare la particella oltre la barriera: è il **coefficiente di trasmissione** $T$.

- Più la barriera è **spessa**, più $T$ diminuisce, e lo fa in modo esponenziale: raddoppiare lo spessore può ridurre la probabilità di mille volte.
- Più la barriera è **alta** rispetto all'energia, più $T$ diminuisce.
- Particelle **più leggere** passano più facilmente: per questo il tunnel è importante per elettroni e protoni, e del tutto invisibile per una palla da tennis.

### Una particella alla volta

Ogni singola particella **o passa o rimbalza**: non se ne trova mai "mezza" dall'altra parte. Solo ripetendo l'esperimento molte volte si vede che la frazione di quelle che passano è proprio $T$. È lo stesso schema della [doppia fenditura](#/modulo/doppia-fenditura): l'onda decide le probabilità, la misura trova sempre una particella intera.

### Dove si incontra

- **Nel Sole:** due protoni si respingono fortemente. La loro energia termica non basterebbe a farli avvicinare tanto da fondersi, ma l'effetto tunnel attraversa la barriera elettrica e permette la fusione.
- **Decadimento alfa:** un nucleo pesante emette una particella alfa che "scappa" attraversando la barriera che la tratteneva. Spessori leggermente diversi danno tempi di dimezzamento che vanno da frazioni di secondo a miliardi di anni.
- **Microscopio a effetto tunnel (STM):** una punta sottilissima passa sopra una superficie; la corrente di tunnel cambia moltissimo con la distanza, così si possono "vedere" i singoli atomi.
- **Memorie flash** delle chiavette USB e dei telefoni: gli elettroni vengono intrappolati e liberati attraversando un sottile strato isolante.

## Simulazione

{{simulazione}}

Prova a:

- tenere l'energia **sotto** la barriera e aumentare lo spessore: guarda come l'onda dentro la barriera si smorza e come crolla la probabilità di passare;
- lanciare 50 particelle e confrontare la frazione misurata con la previsione;
- portare l'energia **sopra** la barriera: una pallina classica passerebbe sempre, l'onda invece in parte viene riflessa.

Nella simulazione si usano unità in cui $\hbar^2/2m = 1$.

:::approfondito

## Formule essenziali

Dentro la barriera ($E < V_0$) l'onda si smorza con costante

$$\kappa = \frac{\sqrt{2m\,(V_0 - E)}}{\hbar}, \qquad \psi(x) \propto e^{-\kappa x}$$

Per una barriera rettangolare di spessore $a$ il coefficiente di trasmissione esatto è

$$T = \left[\,1 + \frac{V_0^2 \sinh^2(\kappa a)}{4E\,(V_0 - E)}\right]^{-1}$$

e per barriere spesse ($\kappa a \gg 1$) vale circa

$$T \approx 16\,\frac{E}{V_0}\left(1 - \frac{E}{V_0}\right) e^{-2\kappa a}$$

:::

## Un po' di storia

- **1927**: Friedrich Hund nota l'effetto studiando le molecole.
- **1928**: George Gamow, e indipendentemente Ronald Gurney ed Edward Condon, spiegano il decadimento alfa con l'effetto tunnel.
- **1957**: Leo Esaki costruisce il diodo tunnel (premio Nobel 1973).
- **1981**: Gerd Binnig e Heinrich Rohrer inventano il microscopio a effetto tunnel (premio Nobel 1986).
- **2025**: il premio Nobel per la fisica va a John Clarke, Michel Devoret e John Martinis per aver osservato il tunnel quantistico in un circuito elettrico abbastanza grande da tenere in mano.
