## Idea in breve

Il **bit** di un computer normale vale 0 oppure 1. Il **qubit** di un computer quantistico può stare in una **sovrapposizione** di 0 e 1, e più qubit possono essere legati dall'[entanglement](#/modulo/entanglement). Sfruttando l'interferenza tra le possibilità, alcuni calcoli diventano enormemente più veloci.

## Spiegazione

### Dal bit al qubit

Un qubit è un qualsiasi sistema quantistico con due stati, che si chiamano $|0\rangle$ e $|1\rangle$: lo spin di un elettrone (vedi [Stern-Gerlach](#/modulo/stern-gerlach)), la polarizzazione di un fotone, due livelli di energia di un atomo, una corrente in un circuito superconduttore. Il suo stato generale è

$$|\psi\rangle = \alpha\,|0\rangle + \beta\,|1\rangle$$

dove $\alpha$ e $\beta$ sono numeri complessi, le **ampiezze**.

### La misura

Quando si legge un qubit si ottiene sempre **0 o 1**, mai una via di mezzo: 0 con probabilità $|\alpha|^2$, 1 con probabilità $|\beta|^2$. Dopo la misura il qubit resta nello stato trovato, e la sovrapposizione è persa. Un solo qubit, quindi, non contiene "infinita informazione" leggibile: se ne può estrarre al massimo un bit.

### La sfera di Bloch

Ogni stato di un qubit si può disegnare come un punto sulla superficie di una sfera: $|0\rangle$ al polo nord, $|1\rangle$ al polo sud, le sovrapposizioni "metà e metà" sull'equatore. La latitudine dice le probabilità, la longitudine la **fase**, che non cambia le probabilità di una singola misura ma decide come le possibilità interferiscono.

### Le porte logiche quantistiche

Un programma quantistico è una sequenza di **porte**, che sulla sfera sono rotazioni:

- **X** scambia $|0\rangle$ e $|1\rangle$, come il NOT classico;
- **H** (Hadamard) trasforma $|0\rangle$ in una sovrapposizione al 50%; applicata due volte riporta a $|0\rangle$: è interferenza;
- **Z**, **S**, **T** cambiano solo la fase;
- con due qubit, la porta **CNOT** crea l'entanglement.

### Perché può essere più veloce

$n$ qubit vivono in uno spazio di $2^n$ possibilità: con 300 qubit sono più degli atomi dell'universo visibile. Ma il computer quantistico **non** prova tutte le soluzioni in parallelo e poi sceglie: la misura restituisce un solo risultato a caso. Il trucco degli algoritmi quantistici è far **interferire** le ampiezze in modo che quelle delle risposte sbagliate si cancellino e quella giusta si rinforzi.

- **Algoritmo di Shor (1994):** scompone numeri grandi in fattori primi in modo esponenzialmente più veloce, mettendo a rischio la crittografia oggi usata su internet.
- **Algoritmo di Grover (1996):** cerca in un elenco disordinato con $\sqrt{N}$ tentativi invece di $N$.
- **Simulazione di molecole e materiali:** probabilmente l'applicazione più utile, perché la natura stessa è quantistica.

### Il nemico: la decoerenza

I qubit sono fragilissimi. Ogni interazione con l'ambiente, calore, vibrazioni, campi elettrici, "misura" un po' il qubit e distrugge la sovrapposizione: è la stessa **decoerenza** che rende normale il [gatto di Schrödinger](#/modulo/gatto-schrodinger). Per questo i computer quantistici lavorano vicino allo zero assoluto e usano la **correzione degli errori**, che distribuisce un qubit "logico" su molti qubit fisici.

## Simulazione

{{simulazione}}

Prova a:

- premere **H** e poi **misurare** molte volte: circa metà 0 e metà 1;
- premere **H** due volte: torni a $|0\rangle$ con certezza, perché le due strade interferiscono;
- premere **H**, poi **Z**, poi **H**: arrivi a $|1\rangle$. La porta Z non ha cambiato le probabilità, ma la fase ha cambiato il risultato finale;
- trascinare la sfera per guardarla da un altro punto di vista.

:::approfondito

## Formule essenziali

Stato di un qubit sulla sfera di Bloch, con angoli $\theta$ e $\varphi$:

$$|\psi\rangle = \cos\frac{\theta}{2}\,|0\rangle + e^{i\varphi}\sin\frac{\theta}{2}\,|1\rangle$$

Probabilità di misura e normalizzazione:

$$P(0) = |\alpha|^2, \quad P(1) = |\beta|^2, \quad |\alpha|^2 + |\beta|^2 = 1$$

Porte di Hadamard e NOT come matrici:

$$H = \frac{1}{\sqrt2}\begin{pmatrix}1 & 1\\ 1 & -1\end{pmatrix}, \qquad X = \begin{pmatrix}0 & 1\\ 1 & 0\end{pmatrix}$$

:::

## Un po' di storia

- **1981**: Richard Feynman propone di usare sistemi quantistici per simulare la natura.
- **1985**: David Deutsch descrive il computer quantistico universale.
- **1994**: Peter Shor pubblica l'algoritmo di fattorizzazione.
- **1995**: Ignacio Cirac e Peter Zoller propongono i qubit con ioni intrappolati; nello stesso anno Peter Shor inventa la correzione quantistica degli errori.
- **2019**: Google annuncia il primo calcolo in cui un processore quantistico supera i supercomputer classici in un compito specifico.
- **2024–2025**: diversi gruppi mostrano qubit logici corretti che sbagliano meno dei qubit fisici di cui sono fatti.
