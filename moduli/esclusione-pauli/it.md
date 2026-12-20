## Idea in breve

**Due elettroni non possono trovarsi nello stesso stato quantico.** Questa semplice regola, scoperta da Wolfgang Pauli nel 1925, spiega perché gli atomi hanno gusci di elettroni, perché esiste la tavola periodica, perché la materia è solida e non si comprime all'infinito, e perfino perché certe stelle morte non collassano.

## Spiegazione

### I quattro numeri quantici

In un atomo lo stato di ogni elettrone è descritto da quattro numeri:

| Simbolo | Nome | Valori | Che cosa indica |
|---|---|---|---|
| $n$ | principale | 1, 2, 3, … | il guscio (energia e dimensione) |
| $\ell$ | orbitale | 0 … $n-1$ (s, p, d, f) | la forma dell'orbitale |
| $m_\ell$ | magnetico | $-\ell$ … $+\ell$ | l'orientamento |
| $m_s$ | di spin | $+\tfrac12$ o $-\tfrac12$ | lo [spin](#/modulo/stern-gerlach), su o giù |

Il principio di Pauli dice che **non esistono due elettroni con tutti e quattro i numeri uguali**. Quindi in ogni orbitale (stessi $n$, $\ell$, $m_\ell$) ci stanno al massimo **due elettroni, con spin opposto**.

### Come si riempie un atomo

Aggiungendo elettroni uno alla volta, ciascuno va nello stato libero di energia più bassa:

1. ordine dei sottolivelli: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, … (regola di Madelung);
2. dentro un sottolivello, gli elettroni occupano prima orbitali diversi con lo stesso spin, poi si appaiano (regola di Hund).

Quando un guscio è pieno si ottiene un **gas nobile** (elio, neon, argon, kripton), molto stabile. L'elettrone in più del sodio, solo nel guscio successivo, è facile da strappare: per questo i metalli alcalini sono così reattivi. Tutta la chimica nasce da qui.

### Fermioni e bosoni

Il principio vale per tutte le particelle con spin semintero, i **fermioni** (elettroni, protoni, neutroni, quark). Le particelle con spin intero, i **bosoni** (come i fotoni), al contrario possono accumularsi nello stesso stato: è ciò che rende possibili il laser e i condensati di Bose-Einstein.

### Fino alle stelle

In una **nana bianca** gli elettroni sono così compressi che, non potendo occupare tutti gli stati più bassi, esercitano una pressione enorme (*pressione di degenerazione*) che regge la stella contro la gravità. Nelle **stelle di neutroni** lo stesso fanno i neutroni.

## Simulazione

{{simulazione}}

Muovi il cursore da idrogeno (Z = 1) a kripton (Z = 36) e guarda come si riempiono gli orbitali. Osserva il cromo (24) e il rame (29), che fanno eccezione. Poi **disattiva il principio di Pauli** e guarda cosa succederebbe.

:::approfondito

## Formule essenziali

Numero massimo di elettroni in un guscio $n$:

$$N_{\max} = 2n^2 \quad (2,\ 8,\ 18,\ 32,\ \dots)$$

Per due fermioni identici la funzione d'onda cambia segno se si scambiano le particelle:

$$\psi(x_1, x_2) = -\,\psi(x_2, x_1)$$

Se i due fermioni fossero nello stesso stato $\phi$, si avrebbe $\psi = \phi(x_1)\phi(x_2) - \phi(x_2)\phi(x_1) = 0$: lo stato non esiste. Ecco il principio di esclusione.

:::

## Un po' di storia

- **1925**: Wolfgang Pauli formula il principio per spiegare la struttura degli spettri atomici, introducendo un quarto numero quantico "a due valori". Poco dopo Uhlenbeck e Goudsmit lo identificano con lo spin.
- **1926**: Enrico Fermi e Paul Dirac sviluppano la statistica delle particelle che obbediscono al principio (statistica di Fermi-Dirac): da Fermi prendono il nome i *fermioni*.
- **1930**: Subrahmanyan Chandrasekhar calcola la massa massima di una nana bianca, circa 1,4 masse solari.
- **1940**: Pauli dimostra il teorema spin-statistica: spin semintero implica esclusione.
- **1945**: Pauli riceve il premio Nobel per la fisica.
