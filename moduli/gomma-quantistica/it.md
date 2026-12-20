## Idea in breve

Nella [doppia fenditura](#/modulo/doppia-fenditura) le frange d'interferenza spariscono se si può sapere da quale fenditura è passata la particella. La **gomma quantistica** mostra che basta **cancellare** quell'informazione per farle ricomparire. Non conta che qualcuno guardi davvero: conta se l'informazione esiste, da qualche parte nell'universo.

## Spiegazione

### Marcare il percorso

Si manda luce, un fotone alla volta, su una doppia fenditura. Senza altro, sullo schermo si formano le frange. Ora davanti alla fenditura di sinistra si mette un polarizzatore **orizzontale** (H) e davanti a quella di destra uno **verticale** (V). La polarizzazione del fotone diventa un'etichetta: H vuol dire "è passato a sinistra", V "è passato a destra".

Le frange **spariscono**, anche se nessuno misura la polarizzazione. Basta che, in linea di principio, si possa farlo. Le due possibilità sono diventate distinguibili e non possono più interferire.

### Cancellare l'etichetta

Davanti allo schermo si aggiunge un terzo polarizzatore, inclinato a **45°**. Lascia passare metà dei fotoni H e metà dei fotoni V, ma quelli che escono hanno tutti la **stessa** polarizzazione a 45°: non c'è più modo di sapere da quale fenditura venissero. L'etichetta è cancellata, e le frange **tornano**.

Con il polarizzatore a **−45°** tornano anche, ma spostate di mezzo passo: dove prima c'era un massimo ora c'è un minimo. Sommando i fotoni dei due casi si ottiene di nuovo la figura senza frange: nessuna informazione si crea dal nulla.

### Che cosa insegna

L'interferenza non dipende da un "disturbo" meccanico della misura: i polarizzatori non spostano i fotoni. Dipende solo dall'**informazione** disponibile sul percorso. Questo è il principio di **complementarità** di Bohr: comportamento ondulatorio e conoscenza del percorso si escludono a vicenda.

### La versione con fotoni gemelli

Nelle versioni più famose l'etichetta non è sul fotone stesso, ma su un suo **gemello entangled** (vedi [entanglement](#/modulo/entanglement)), che viaggia altrove. Si decide se cancellare o leggere l'informazione misurando il gemello, anche **dopo** che il primo fotone ha già colpito lo schermo. Le frange compaiono solo quando si selezionano i fotoni in base ai risultati del gemello, e questo richiede di confrontare i dati con un canale normale: per questo non si può mandare nessun messaggio nel passato. È parente stretto della [scelta ritardata](#/modulo/scelta-ritardata).

## Simulazione

{{simulazione}}

Prova le tre configurazioni nell'ordine:

1. nessun marcatore: compaiono le frange;
2. marcatori H e V: le frange spariscono;
3. marcatori più gomma: con l'angolo a 45° le frange tornano; a −45° diventano "anti-frange"; a 0° o 90° la gomma lascia passare un solo tipo di fotone, cioè **legge** l'etichetta invece di cancellarla, e le frange non ci sono.

:::approfondito

## Formule essenziali

Ampiezze dalle due fenditure $\psi_1(x)$ e $\psi_2(x)$, con polarizzazioni $|H\rangle$ e $|V\rangle$:

$$\Psi(x) = \psi_1(x)\,|H\rangle + \psi_2(x)\,|V\rangle$$

Senza gomma $H$ e $V$ sono ortogonali e i termini non interferiscono:

$$I(x) = |\psi_1|^2 + |\psi_2|^2$$

Con un polarizzatore all'angolo $\theta$:

$$I_\theta(x) = \left|\cos\theta\,\psi_1(x) + \sin\theta\,\psi_2(x)\right|^2$$

che a $\theta = \pm 45°$ dà frange e anti-frange: $I_{\pm} = \tfrac12\,|\psi_1 \pm \psi_2|^2$.

:::

## Un po' di storia

- **1982**: Marlan Scully e Kai Drühl propongono la gomma quantistica.
- **1991**: Scully, Berthold-Georg Englert e Herbert Walther ne descrivono una versione con atomi.
- **2000**: Yoon-Ho Kim e colleghi realizzano la gomma quantistica a scelta ritardata con fotoni gemelli.
- **2002**: Stephen Walborn e colleghi realizzano la versione con polarizzatori simulata qui.
