## In short

A photon enters a device where it can behave as a **wave** (taking two routes at once and interfering) or as a **particle** (taking one route only). What happens if you choose which experiment to run **while the photon is already on its way**? John Wheeler asked this in 1978. Experiments answer: the result always matches the choice, even when it comes later.

## Explanation

### The Mach–Zehnder interferometer

A photon meets a **beam splitter** (BS1), a half-silvered mirror that sends it half to the right and half upward. Two mirrors bring the two arms into a second beam splitter (BS2), with two detectors D1 and D2 at the output.

- **With BS2:** the two arms recombine and interfere. By tuning the path difference (the phase shift $\varphi$) the photon can be made to arrive **always** at D1. That is wave behaviour: the photon has "explored" both routes.
- **Without BS2:** each arm leads straight to a single detector. A click in D1 or D2 tells which route the photon took, and the two detectors fire 50% and 50%. That is particle behaviour.

### The delayed choice

It would seem that the photon, on reaching BS1, must "decide" whether to act as a wave (split) or as a particle (pick a route). Wheeler proposed inserting or removing BS2 **after** the photon has passed BS1, when that "decision" should already have been made.

The result: with BS2 put in at the last moment interference always shows up; with BS2 taken out at the last moment particle behaviour always shows up. The photon cannot have "known" in advance which experiment was waiting for it.

### Does the photon change the past?

No. The mistake is to picture the photon, before measurement, as **being** a wave or a particle with a well-defined history. Quantum mechanics does not assign the photon a path until the experiment is complete. As Bohr put it, no phenomenon is a phenomenon until it is an observed phenomenon. No information travels into the past: the choice only changes which question is put to nature.

### On a cosmic scale

Wheeler also imagined a gigantic version: light from a quasar billions of light-years away, bent by a galaxy acting as a lens, reaches Earth by two routes. Choosing today how to observe it decides whether we see interference between paths billions of years long. In 2018 an experiment used light from distant quasars to choose the settings of a [Bell test](#/modulo/entanglement).

## Simulation

{{simulazione}}

Try to:

- keep BS2 **always in** and change the phase: at 0° every photon goes to D1, at 180° every one to D2;
- keep BS2 **always out**: 50% and 50%, whatever the phase;
- switch to the **delayed choice**: the decision comes halfway through the journey, yet the "with BS2" photons show interference and the "without BS2" ones do not.

:::approfondito

## Key formulas

With BS2 the probabilities at the two detectors depend on the phase shift $\varphi$:

$$P(D_1) = \cos^2\frac{\varphi}{2}, \qquad P(D_2) = \sin^2\frac{\varphi}{2}$$

Without BS2:

$$P(D_1) = P(D_2) = \frac12$$

Fringe visibility $V$ and path knowledge $D$ (Englert, 1996): the more you know about the path, the less interference you see.

$$V^2 + D^2 \le 1$$

:::

## A bit of history

- **1978**: John Archibald Wheeler proposes the delayed-choice experiment.
- **1987**: first experiments with photons in laboratories in Maryland and Munich.
- **2007**: Vincent Jacques, Alain Aspect and colleagues carry out the ideal version, with BS2 inserted or removed by a fast random generator.
- **2017**: an Italian team at the University of Padua repeats the experiment by bouncing photons off satellites in orbit.
