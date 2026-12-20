## Idea in breve

Un gas caldo non emette luce di tutti i colori, ma solo **alcune righe colorate precise**, diverse per ogni elemento: sono la sua impronta digitale. Niels Bohr capì nel 1913 il perché: l'elettrone nell'atomo può stare solo su certi **livelli di energia**, e quando salta da uno più alto a uno più basso emette un fotone con l'energia esatta della differenza.

## Spiegazione

### Le righe spettrali

Se si fa passare la luce di una lampada a idrogeno attraverso un prisma, invece dell'arcobaleno continuo si vedono quattro righe nel visibile: rossa, azzurra, blu e viola. Il sodio dà una doppia riga gialla, il neon tante righe rosse e arancioni. Ogni elemento ha le sue, sempre le stesse.

Gli astronomi usano proprio queste righe per sapere **di che cosa sono fatte le stelle**: l'elio fu scoperto nel Sole, nel 1868, prima che sulla Terra.

### Il problema dell'atomo classico

Nel modello di Rutherford l'elettrone gira attorno al nucleo come un pianeta. Ma una carica che gira emette onde elettromagnetiche e perde energia: secondo la fisica classica l'elettrone dovrebbe cadere a spirale sul nucleo in un centomiliardesimo di secondo, emettendo luce di tutti i colori. Gli atomi invece sono stabili ed emettono righe.

### L'idea di Bohr

Bohr propose tre regole nuove:

1. L'elettrone può stare solo su certe **orbite permesse**, numerate da $n = 1, 2, 3, \dots$, e lì non perde energia.
2. Ogni orbita ha un'energia precisa $E_n$. La più bassa, $n = 1$, è lo **stato fondamentale**.
3. Quando l'elettrone salta da un livello più alto a uno più basso emette **un fotone** con energia uguale alla differenza: $h\nu = E_i - E_f$. Per salire deve assorbirne uno con la stessa energia.

Poiché i livelli sono pochi e precisi, anche i fotoni possibili sono pochi e precisi: ecco le righe.

### Le serie

I salti che finiscono sullo stesso livello formano una **serie**:

- verso $n = 1$: **serie di Lyman**, nell'ultravioletto;
- verso $n = 2$: **serie di Balmer**, le quattro righe visibili;
- verso $n = 3$: **serie di Paschen**, nell'infrarosso.

### Oltre Bohr

Il modello di Bohr funziona perfettamente per l'idrogeno ma non per gli atomi con più elettroni. La meccanica quantistica moderna sostituisce le orbite con **orbitali**, nuvole di probabilità descritte dalla funzione d'onda, ma conserva l'idea centrale: i livelli di energia sono **quantizzati**. Come gli elettroni riempiono quei livelli lo spiega il [principio di esclusione di Pauli](#/modulo/esclusione-pauli).

## Simulazione

{{simulazione}}

Prova a:

- far saltare l'elettrone da 3 a 2, da 4 a 2, da 5 a 2 e da 6 a 2: sono le quattro righe di Balmer, tutte visibili;
- provare i salti che finiscono su $n = 1$: le righe sono nell'ultravioletto, invisibili all'occhio;
- accendere il **gas caldo**: tanti salti a caso costruiscono lo spettro completo dell'idrogeno.

:::approfondito

## Formule essenziali

Livelli di energia dell'atomo di idrogeno:

$$E_n = -\frac{13{,}6\ \text{eV}}{n^2}$$

Energia e lunghezza d'onda del fotone emesso nel salto da $n_i$ a $n_f$:

$$h\nu = E_{n_i} - E_{n_f}, \qquad \frac{1}{\lambda} = R_H\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)$$

con la costante di Rydberg $R_H \approx 1{,}097 \times 10^{7}\ \text{m}^{-1}$.

Raggio delle orbite di Bohr: $r_n = n^2 a_0$, con $a_0 \approx 0{,}053$ nm.

:::

## Un po' di storia

- **1814**: Joseph von Fraunhofer scopre righe scure nello spettro del Sole.
- **1859**: Gustav Kirchhoff e Robert Bunsen mostrano che ogni elemento ha le sue righe.
- **1885**: Johann Balmer trova la formula delle righe visibili dell'idrogeno.
- **1911**: Ernest Rutherford scopre il nucleo atomico.
- **1913**: Niels Bohr pubblica il suo modello (premio Nobel 1922).
- **1914**: James Franck e Gustav Hertz confermano che gli atomi assorbono energia solo a pacchetti precisi.
