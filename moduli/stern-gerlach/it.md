## Idea in breve

Si fa passare un fascio di atomi d'argento in un campo magnetico non uniforme. Se gli atomi fossero piccole calamite orientate a caso, il fascio si allargherebbe in una **striscia continua**. Invece si divide in **due soli punti**. La grandezza responsabile, lo **spin**, può assumere solo due valori: "su" o "giù".

## Spiegazione

Un atomo d'argento ha un solo elettrone "spaiato" nel guscio più esterno, e quell'elettrone si comporta come una minuscola calamita con un **momento magnetico**. Un campo magnetico che cambia intensità nello spazio (un *gradiente*) spinge la calamita verso l'alto o verso il basso a seconda di come è orientata.

**Previsione classica:** orientazioni a caso → deviazioni di tutte le misure possibili → una striscia.

**Risultato:** due macchie separate. Lungo qualunque direzione si misuri, lo spin dell'elettrone vale solo $+\hbar/2$ o $-\hbar/2$.

### Misure in sequenza

La parte più sorprendente arriva mettendo più apparati in fila e tenendo, ogni volta, solo il fascio "su":

| Sequenza | Risultato | Cosa insegna |
|---|---|---|
| Z → Z | 100% su | La misura è ripetibile: lo stato è stato "preparato". |
| Z → X | 50% e 50% | Conoscere lo spin lungo Z non dice nulla su X. |
| Z → X → Z | 50% e 50% | La misura lungo X ha **cancellato** l'informazione su Z. |

Lo spin lungo Z e lo spin lungo X sono grandezze **incompatibili**, come posizione e quantità di moto nel [principio di indeterminazione](#/modulo/indeterminazione): non possono avere un valore definito nello stesso momento.

## Simulazione

{{simulazione}}

Scegli un esperimento dal menu e invia gli atomi. Poi prova la modalità **libera**: con un angolo $\theta$ tra due magneti, la frazione che passa "su" è $\cos^2(\theta/2)$. A 90° è metà, a 180° è zero.

:::approfondito

## Formule essenziali

Forza su un momento magnetico $\mu_z$ in un campo non uniforme:

$$F_z = \mu_z \frac{\partial B_z}{\partial z}$$

Valori possibili dello spin dell'elettrone lungo qualsiasi asse:

$$S_z = \pm \frac{\hbar}{2}$$

Stato "su" lungo X scritto nella base di Z (sovrapposizione):

$$|{+x}\rangle = \frac{1}{\sqrt 2}\left(|{+z}\rangle + |{-z}\rangle\right)$$

Probabilità di passare "su" in un magnete ruotato di $\theta$ rispetto al precedente:

$$P(+) = \cos^2\frac{\theta}{2}$$

:::

## Un po' di storia

- **1922**: a Francoforte Otto Stern e Walther Gerlach osservano la separazione del fascio d'argento. Gerlach manda a Niels Bohr una cartolina con la foto delle due macchie e le congratulazioni per la sua teoria.
- All'inizio il risultato viene interpretato come "quantizzazione spaziale" del momento angolare orbitale. In realtà l'argento ha momento orbitale nullo: l'effetto è dovuto allo spin.
- Si racconta che le tracce d'argento sulla lastra fossero quasi invisibili e siano apparse grazie allo zolfo del fumo dei sigari economici di Stern, che le annerì.
- **1925**: George Uhlenbeck e Samuel Goudsmit propongono lo spin dell'elettrone.
- **1943**: Otto Stern riceve il premio Nobel per la fisica.
