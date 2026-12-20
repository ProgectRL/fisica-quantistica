## In short

**No two electrons can be in the same quantum state.** This simple rule, found by Wolfgang Pauli in 1925, explains why atoms have shells of electrons, why the periodic table exists, why matter is solid and cannot be squeezed forever, and even why some dead stars do not collapse.

## Explanation

### The four quantum numbers

In an atom the state of each electron is described by four numbers:

| Symbol | Name | Values | Meaning |
|---|---|---|---|
| $n$ | principal | 1, 2, 3, … | the shell (energy and size) |
| $\ell$ | orbital | 0 … $n-1$ (s, p, d, f) | the shape of the orbital |
| $m_\ell$ | magnetic | $-\ell$ … $+\ell$ | its orientation |
| $m_s$ | spin | $+\tfrac12$ or $-\tfrac12$ | the [spin](#/modulo/stern-gerlach), up or down |

Pauli's principle says that **no two electrons share all four numbers**. So each orbital (same $n$, $\ell$, $m_\ell$) holds at most **two electrons, with opposite spins**.

### How an atom fills up

Adding electrons one at a time, each goes into the lowest-energy free state:

1. subshell order: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, … (Madelung rule);
2. within a subshell, electrons first take different orbitals with the same spin, then pair up (Hund's rule).

When a shell is full you get a **noble gas** (helium, neon, argon, krypton), which is very stable. Sodium's extra electron, alone in the next shell, is easy to remove: that is why alkali metals are so reactive. All of chemistry starts here.

### Fermions and bosons

The principle applies to every particle with half-integer spin, the **fermions** (electrons, protons, neutrons, quarks). Particles with integer spin, the **bosons** (such as photons), can instead pile into the same state: this is what makes lasers and Bose–Einstein condensates possible.

### All the way to the stars

In a **white dwarf** electrons are packed so tightly that, unable to all sit in the lowest states, they exert a huge pressure (*degeneracy pressure*) that holds the star up against gravity. In **neutron stars** neutrons do the same.

## Simulation

{{simulazione}}

Move the slider from hydrogen (Z = 1) to krypton (Z = 36) and watch the orbitals fill up. Look at chromium (24) and copper (29), which are exceptions. Then **switch off the Pauli principle** and see what would happen.

:::approfondito

## Key formulas

Maximum number of electrons in shell $n$:

$$N_{\max} = 2n^2 \quad (2,\ 8,\ 18,\ 32,\ \dots)$$

For two identical fermions the wave function changes sign when the particles are swapped:

$$\psi(x_1, x_2) = -\,\psi(x_2, x_1)$$

If both fermions were in the same state $\phi$, we would get $\psi = \phi(x_1)\phi(x_2) - \phi(x_2)\phi(x_1) = 0$: the state does not exist. That is the exclusion principle.

:::

## A bit of history

- **1925**: Wolfgang Pauli states the principle to explain the structure of atomic spectra, introducing a fourth "two-valued" quantum number. Soon after, Uhlenbeck and Goudsmit identify it with spin.
- **1926**: Enrico Fermi and Paul Dirac develop the statistics of particles that obey the principle (Fermi–Dirac statistics): *fermions* are named after Fermi.
- **1930**: Subrahmanyan Chandrasekhar computes the maximum mass of a white dwarf, about 1.4 solar masses.
- **1940**: Pauli proves the spin–statistics theorem: half-integer spin implies exclusion.
- **1945**: Pauli receives the Nobel Prize in Physics.
