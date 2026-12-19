## In short

Electrons are fired, **one at a time**, at a wall with two narrow slits. Each electron leaves a single dot on the screen, just as a tiny ball would. Yet after thousands of arrivals the dots draw **bright and dark fringes**, the signature of a wave that goes through both slits and interferes with itself. If you add a detector to find out *which* slit each electron goes through, the fringes vanish.

> Richard Feynman called it "a phenomenon which is impossible to explain in any classical way, and which has in it the heart of quantum mechanics".

## Explanation

**With balls** (classical physics) we would expect two piles on the screen, one behind each slit.

**With waves** (water waves or light) the two slits act as two sources. Where crests add up there is a maximum; where a crest meets a trough they cancel. Interference fringes appear.

**With electrons** both things happen at once:

1. each electron lands at **one precise point**, like a particle;
2. where it lands is **random**, but the probability follows the interference pattern, like a wave.

Quantum mechanics describes the electron with a **wave function** $\psi$. At the slits the wave function splits into two parts, $\psi_1$ and $\psi_2$, which add up. The probability of finding the electron at a point is the squared modulus of the sum, and that is where the interference term comes from.

**The role of measurement.** If a detector records which slit the electron goes through, the two alternatives are no longer indistinguishable: probabilities add like they do for balls and the fringes disappear. No violent "kick" is needed: it is enough that which-path information is available in principle.

## Simulation

{{simulazione}}

Try to:

- keep the rate low and watch dots appear at random until the fringes emerge by themselves;
- change the **slit separation**: the further apart, the narrower the fringes;
- change the **wavelength**: shorter (blue) waves give denser fringes;
- switch on the **detector**: the fringes vanish and only the single-slit "bell" remains.

## Key formulas

de Broglie wavelength of a particle with momentum $p$:

$$\lambda = \frac{h}{p}$$

Superposition and arrival probability:

$$P(x) = |\psi_1(x) + \psi_2(x)|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\mathrm{Re}\left(\psi_1^*\psi_2\right)$$

The last term is the interference. With the detector on it disappears, leaving $P(x) = |\psi_1|^2 + |\psi_2|^2$.

Position of the bright fringes (slit separation $d$, screen at distance $L$):

$$x_n \approx n\,\frac{\lambda L}{d}, \qquad n = 0, \pm 1, \pm 2, \dots$$

## A bit of history

- **1801**: Thomas Young shows the interference of light through two slits, evidence of its wave nature.
- **1924**: Louis de Broglie proposes that matter also has a wavelength, $\lambda = h/p$.
- **1927**: Davisson and Germer observe electron diffraction from a nickel crystal.
- **1961**: Claus Jönsson performs the double slit with electrons.
- **1974**: in Bologna, Pier Giorgio Merli, Gian Franco Missiroli and Giulio Pozzi obtain the interference pattern with **one electron at a time**.
- **1989**: Akira Tonomura (Hitachi) repeats the experiment with a video of single electrons building up.
- **1999**: Anton Zeilinger's group in Vienna observes interference of fullerene molecules $\mathrm{C_{60}}$, made of 60 atoms.
