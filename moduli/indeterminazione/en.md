## In short

You cannot know, at the same time and with arbitrary precision, **where** a particle is and **how fast** it is moving. It is not a limitation of instruments: it is a property of waves. A wave squeezed into one spot is made of many different wavelengths, and therefore of many different momenta.

## Explanation

In quantum mechanics a particle is described by a wave function $\psi(x)$. Its square $|\psi(x)|^2$ tells where the particle is likely to be found. The same particle can also be described "in momentum", by a function $\phi(p)$: the two descriptions are linked by the **Fourier transform**, the same mathematical tool that breaks a sound into its notes.

- A pure, very long note has **a single frequency** but lasts "everywhere" in time.
- A sharp click is **localised** in time but contains **every frequency**.

Particles work the same way: a wave packet that is narrow in $x$ is wide in $p$, and vice versa. The widths, measured by the standard deviation $\sigma$, cannot both be small: their product is at least $\hbar/2$. A **Gaussian** packet hits exactly this minimum.

### The packet spreads

A free particle with some uncertainty in momentum also has some uncertainty in velocity. As time passes the "fast" and "slow" parts drift apart and the packet **spreads out**, while the momentum distribution stays exactly the same. The narrower the packet at the start, the faster it spreads.

### It is not a measurement "disturbance"

Heisenberg explained the principle with a microscope that kicks the electron while illuminating it. The picture helps but is incomplete: the uncertainty is there even without measuring, because a particle **does not possess** a definite position and momentum at the same time.

## Simulation

{{simulazione}}

Try to:

- squeeze $\sigma_x$: the momentum plot widens, and the product stays at 0.5;
- start the clock: the packet moves, gets lower and wider; its momentum does not change;
- start with a very narrow packet: it spreads much faster.

The simulation uses units where $\hbar = 1$ and the mass is 1.

:::approfondito

## Key formulas

Uncertainty relation (Kennard, 1927):

$$\sigma_x\,\sigma_p \ge \frac{\hbar}{2}$$

Gaussian packet of width $\sigma_x$:

$$|\psi(x)|^2 = \frac{1}{\sqrt{2\pi}\,\sigma_x}\, e^{-x^2/2\sigma_x^2}, \qquad \sigma_p = \frac{\hbar}{2\sigma_x}$$

Spreading in time of a free particle of mass $m$:

$$\sigma_x(t) = \sigma_x(0)\sqrt{1 + \left(\frac{\hbar\, t}{2m\,\sigma_x(0)^2}\right)^2}$$

General form for two observables $A$ and $B$ (Robertson, 1929):

$$\sigma_A\,\sigma_B \ge \frac{1}{2}\left|\langle [A,B] \rangle\right|, \qquad [x,p] = i\hbar$$

:::

## A bit of history

- **1927**: Werner Heisenberg publishes his paper on the principle, with the gamma-ray microscope example.
- **1927**: Earle Kennard proves the precise form $\sigma_x\sigma_p \ge \hbar/2$.
- **1929**: Howard Robertson generalises it to any pair of non-commuting quantities.
- The principle explains why atoms do not collapse: an electron squeezed too close to the nucleus would have too large a momentum, and therefore too much kinetic energy.
