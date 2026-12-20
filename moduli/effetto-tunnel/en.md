## In short

A ball without enough energy to climb a hill always rolls back. A quantum particle does not: it has a small probability of **turning up on the other side** of the barrier, as if it had gone through a tunnel. This effect is the reason the Sun shines.

## Explanation

In quantum mechanics a particle is described by a wave, the wavefunction $\psi$. When the wave meets a barrier higher than its energy it does not stop dead: **inside the barrier it decays exponentially**, shrinking very fast but never becoming exactly zero.

If the barrier is thin enough, the wave is still slightly alive when it reaches the far side, and it carries on. The square of its amplitude gives the probability of finding the particle beyond the barrier: the **transmission coefficient** $T$.

- The **thicker** the barrier, the smaller $T$, and it drops exponentially: doubling the thickness can cut the probability a thousandfold.
- The **higher** the barrier compared with the energy, the smaller $T$.
- **Lighter** particles get through more easily: that is why tunnelling matters for electrons and protons and is utterly invisible for a tennis ball.

### One particle at a time

Each particle either **gets through or bounces back**: you never find "half" a particle on the other side. Only by repeating the experiment many times do you see that the fraction getting through is exactly $T$. It is the same pattern as in the [double slit](#/modulo/doppia-fenditura): the wave sets the probabilities, the measurement always finds a whole particle.

### Where you meet it

- **In the Sun:** two protons repel each other strongly. Their thermal energy would not bring them close enough to fuse, but tunnelling through the electric barrier makes fusion possible.
- **Alpha decay:** a heavy nucleus emits an alpha particle that escapes by tunnelling through the barrier holding it in. Slightly different barriers give half-lives ranging from fractions of a second to billions of years.
- **Scanning tunnelling microscope (STM):** an extremely sharp tip scans a surface; the tunnelling current changes enormously with distance, so single atoms can be "seen".
- **Flash memory** in USB sticks and phones: electrons are trapped and released by tunnelling through a thin insulating layer.

## Simulation

{{simulazione}}

Try to:

- keep the energy **below** the barrier and increase the thickness: watch the wave decay inside the barrier and the probability of getting through collapse;
- fire 50 particles and compare the measured fraction with the prediction;
- raise the energy **above** the barrier: a classical ball would always get through, while the wave is partly reflected.

The simulation uses units where $\hbar^2/2m = 1$.

:::approfondito

## Key formulas

Inside the barrier ($E < V_0$) the wave decays with constant

$$\kappa = \frac{\sqrt{2m\,(V_0 - E)}}{\hbar}, \qquad \psi(x) \propto e^{-\kappa x}$$

For a rectangular barrier of thickness $a$ the exact transmission coefficient is

$$T = \left[\,1 + \frac{V_0^2 \sinh^2(\kappa a)}{4E\,(V_0 - E)}\right]^{-1}$$

and for thick barriers ($\kappa a \gg 1$) it is roughly

$$T \approx 16\,\frac{E}{V_0}\left(1 - \frac{E}{V_0}\right) e^{-2\kappa a}$$

:::

## A bit of history

- **1927**: Friedrich Hund notices the effect while studying molecules.
- **1928**: George Gamow, and independently Ronald Gurney and Edward Condon, explain alpha decay through tunnelling.
- **1957**: Leo Esaki builds the tunnel diode (Nobel Prize 1973).
- **1981**: Gerd Binnig and Heinrich Rohrer invent the scanning tunnelling microscope (Nobel Prize 1986).
- **2025**: the Nobel Prize in Physics goes to John Clarke, Michel Devoret and John Martinis for observing quantum tunnelling in an electric circuit big enough to hold in your hand.
