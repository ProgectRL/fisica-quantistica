## Idea in breve

Non si possono conoscere, nello stesso momento e con precisione arbitraria, **dove si trova** una particella e **quanto velocemente si muove**. Non è un limite degli strumenti: è una proprietà delle onde. Un'onda molto concentrata in un punto è fatta da tante lunghezze d'onda diverse, e quindi da tante quantità di moto diverse.

## Spiegazione

In meccanica quantistica una particella è descritta da una funzione d'onda $\psi(x)$. Il quadrato $|\psi(x)|^2$ dice dove è probabile trovarla. La stessa particella si può descrivere anche "in quantità di moto", con una funzione $\phi(p)$: le due descrizioni sono legate dalla **trasformata di Fourier**, lo stesso strumento matematico che scompone un suono nelle sue note.

- Una nota pura e lunghissima ha **una sola frequenza** ma dura "ovunque" nel tempo.
- Un colpo secco (un clic) è **localizzato** nel tempo ma contiene **tutte le frequenze**.

Per le particelle è lo stesso: un pacchetto d'onda stretto in $x$ è largo in $p$, e viceversa. Le larghezze, misurate con la deviazione standard $\sigma$, non possono essere entrambe piccole: il loro prodotto è almeno $\hbar/2$. Il pacchetto **gaussiano** raggiunge esattamente questo minimo.

### Il pacchetto si allarga

Una particella libera con una certa incertezza sulla quantità di moto ha anche un'incertezza sulla velocità. Col passare del tempo le parti "veloci" e quelle "lente" si separano e il pacchetto **si allarga**, mentre la distribuzione delle quantità di moto resta identica. Più il pacchetto è stretto all'inizio, più in fretta si allarga.

### Non è un "disturbo" della misura

Heisenberg spiegò il principio immaginando un microscopio che, illuminando l'elettrone, gli dà un colpo. L'immagine è utile ma incompleta: l'indeterminazione c'è anche senza misurare, perché una particella **non possiede** contemporaneamente posizione e quantità di moto definite.

## Simulazione

{{simulazione}}

Prova a:

- stringere $\sigma_x$: il grafico della quantità di moto si allarga, e il prodotto resta 0,5;
- avviare il tempo: il pacchetto si sposta, si abbassa e si allarga; la quantità di moto non cambia;
- partire con un pacchetto molto stretto: si allarga molto più in fretta.

Nella simulazione si usano unità in cui $\hbar = 1$ e la massa vale 1.

:::approfondito

## Formule essenziali

Relazione di indeterminazione (Kennard, 1927):

$$\sigma_x\,\sigma_p \ge \frac{\hbar}{2}$$

Pacchetto gaussiano di larghezza $\sigma_x$:

$$|\psi(x)|^2 = \frac{1}{\sqrt{2\pi}\,\sigma_x}\, e^{-x^2/2\sigma_x^2}, \qquad \sigma_p = \frac{\hbar}{2\sigma_x}$$

Allargamento nel tempo di una particella libera di massa $m$:

$$\sigma_x(t) = \sigma_x(0)\sqrt{1 + \left(\frac{\hbar\, t}{2m\,\sigma_x(0)^2}\right)^2}$$

Forma generale per due osservabili $A$ e $B$ (Robertson, 1929):

$$\sigma_A\,\sigma_B \ge \frac{1}{2}\left|\langle [A,B] \rangle\right|, \qquad [x,p] = i\hbar$$

:::

## Un po' di storia

- **1927**: Werner Heisenberg pubblica l'articolo sul principio, con l'esempio del microscopio a raggi gamma.
- **1927**: Earle Kennard dimostra la forma precisa $\sigma_x\sigma_p \ge \hbar/2$.
- **1929**: Howard Robertson la generalizza a qualsiasi coppia di grandezze che non commutano.
- Il principio spiega perché l'atomo non collassa: un elettrone confinato troppo vicino al nucleo avrebbe una quantità di moto, e quindi un'energia cinetica, troppo grande.
