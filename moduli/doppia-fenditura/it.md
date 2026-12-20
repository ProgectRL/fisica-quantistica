## Idea in breve

Si sparano elettroni, **uno alla volta**, contro una parete con due fessure sottili. Ogni elettrone lascia sullo schermo un singolo puntino, come farebbe una pallina. Ma dopo migliaia di arrivi i puntini disegnano delle **frange chiare e scure**, la firma di un'onda che passa da entrambe le fessure e interferisce con sé stessa. Se però si mette un rivelatore per sapere *da quale* fessura passa ogni elettrone, le frange spariscono.

> Richard Feynman lo chiamava «un fenomeno impossibile da spiegare in modo classico, che contiene il cuore della meccanica quantistica».

## Spiegazione

Richard Feynman spiegava l'esperimento in tre tempi, e la simulazione qui sotto li ripropone tutti e tre: basta scegliere che cosa sparare.

**1. Con i proiettili** (o le palline). Ogni proiettile passa da **una sola** fessura e arriva tutto intero, in un punto. Sullo schermo si formano due mucchi, uno dietro ogni fessura, e la distribuzione totale è semplicemente la **somma** delle due: $P_{12} = P_1 + P_2$. Nessuna frangia.

**2. Con le onde d'acqua.** L'onda passa da **entrambe** le fessure, che diventano due nuove sorgenti. Dove le creste si incontrano l'onda si rinforza, dove una cresta incontra un ventre si annulla: compaiono le frange d'interferenza. L'energia arriva in modo **continuo**, con un'intensità che può avere qualsiasi valore. Qui non si sommano le intensità ma le **altezze** delle onde, e poi si fa il quadrato.

**3. Con gli elettroni** succedono entrambe le cose insieme:

1. ogni elettrone arriva in **un punto preciso**, come una particella;
2. il punto in cui arriva è **casuale**, ma la probabilità segue la figura d'interferenza, come un'onda.

La meccanica quantistica descrive l'elettrone con una **funzione d'onda** $\psi$. Passando dalle fessure, la funzione d'onda si divide in due parti, $\psi_1$ e $\psi_2$, che si sommano. La probabilità di trovare l'elettrone in un punto è il quadrato del modulo della somma, e lì compare il termine d'interferenza.

**Il ruolo della misura.** Se un rivelatore registra da quale fessura passa l'elettrone, le due possibilità non sono più indistinguibili: le probabilità si sommano come per le palline e le frange scompaiono. Non serve un "disturbo" violento: basta che l'informazione sul percorso sia, in linea di principio, disponibile.

## Simulazione

{{simulazione}}

Prova a:

- confrontare le tre versioni dal menu **«Che cosa spariamo?»**: i proiettili fanno due mucchi, le onde d'acqua fanno frange continue, gli elettroni arrivano a puntini ma disegnano le frange;
- lasciare la velocità bassa e guardare i puntini comparire a caso, finché le frange emergono da sole;
- cambiare la **distanza tra le fessure**: più sono lontane, più le frange si stringono;
- cambiare la **lunghezza d'onda**: onde più corte (blu) danno frange più fitte;
- accendere il **rivelatore**: le frange spariscono e rimane solo la "campana" di una singola fessura.

:::approfondito

## Formule essenziali

Lunghezza d'onda di de Broglie di una particella con quantità di moto $p$:

$$\lambda = \frac{h}{p}$$

Sovrapposizione e probabilità di arrivo:

$$P(x) = |\psi_1(x) + \psi_2(x)|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\mathrm{Re}\left(\psi_1^*\psi_2\right)$$

L'ultimo termine è l'interferenza. Con il rivelatore acceso sparisce e resta $P(x) = |\psi_1|^2 + |\psi_2|^2$.

Posizione delle frange chiare (distanza fessure $d$, schermo a distanza $L$):

$$x_n \approx n\,\frac{\lambda L}{d}, \qquad n = 0, \pm 1, \pm 2, \dots$$

:::

## Un po' di storia

- **1801**: Thomas Young mostra l'interferenza della luce con due fenditure, prova della sua natura ondulatoria.
- **1924**: Louis de Broglie propone che anche la materia abbia una lunghezza d'onda, $\lambda = h/p$.
- **1927**: Davisson e Germer osservano la diffrazione degli elettroni da un cristallo di nichel.
- **1961**: Claus Jönsson realizza la doppia fenditura con elettroni.
- **1974**: a Bologna Pier Giorgio Merli, Gian Franco Missiroli e Giulio Pozzi ottengono la figura d'interferenza con **un elettrone alla volta**.
- **1989**: Akira Tonomura (Hitachi) ripete l'esperimento con una ripresa video dell'accumulo dei singoli elettroni.
- **1999**: il gruppo di Anton Zeilinger a Vienna osserva l'interferenza di molecole di fullerene $\mathrm{C_{60}}$, fatte di 60 atomi.
