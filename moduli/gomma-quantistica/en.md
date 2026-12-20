## In short

In the [double slit](#/modulo/doppia-fenditura) the interference fringes vanish if you can tell which slit the particle went through. The **quantum eraser** shows that simply **erasing** that information brings them back. It does not matter whether anyone actually looks: what matters is whether the information exists, anywhere in the universe.

## Explanation

### Marking the path

Light is sent, one photon at a time, onto a double slit. On its own, fringes appear on the screen. Now a **horizontal** polariser (H) goes in front of the left slit and a **vertical** one (V) in front of the right slit. The photon's polarisation becomes a label: H means "went left", V "went right".

The fringes **vanish**, even if nobody measures the polarisation. It is enough that, in principle, someone could. The two possibilities have become distinguishable and can no longer interfere.

### Erasing the label

A third polariser, tilted at **45°**, is placed in front of the screen. It lets through half of the H photons and half of the V photons, but those that come out all have the **same** 45° polarisation: there is no longer any way to tell which slit they came from. The label is erased, and the fringes **return**.

With the polariser at **−45°** they return too, but shifted by half a step: where there was a maximum there is now a minimum. Adding up the photons from both cases gives back the pattern without fringes: no information appears out of nowhere.

### What it teaches

Interference does not depend on a mechanical "disturbance" by the measurement: the polarisers do not push the photons around. It depends only on the **information** available about the path. This is Bohr's principle of **complementarity**: wave behaviour and knowledge of the path exclude each other.

### The twin-photon version

In the most famous versions the label is not on the photon itself but on an **entangled twin** (see [entanglement](#/modulo/entanglement)) travelling elsewhere. Whether to erase or read the information is decided by measuring the twin, even **after** the first photon has hit the screen. Fringes only appear when the photons are sorted according to the twin's results, and that requires comparing data over an ordinary channel: which is why no message can be sent into the past. It is a close relative of the [delayed choice](#/modulo/scelta-ritardata).

## Simulation

{{simulazione}}

Try the three setups in order:

1. no markers: fringes appear;
2. H and V markers: the fringes vanish;
3. markers plus eraser: at 45° the fringes come back; at −45° they turn into "anti-fringes"; at 0° or 90° the eraser lets only one kind of photon through, so it **reads** the label instead of erasing it, and there are no fringes.

:::approfondito

## Key formulas

Amplitudes from the two slits $\psi_1(x)$ and $\psi_2(x)$, with polarisations $|H\rangle$ and $|V\rangle$:

$$\Psi(x) = \psi_1(x)\,|H\rangle + \psi_2(x)\,|V\rangle$$

Without the eraser $H$ and $V$ are orthogonal and the terms do not interfere:

$$I(x) = |\psi_1|^2 + |\psi_2|^2$$

With a polariser at angle $\theta$:

$$I_\theta(x) = \left|\cos\theta\,\psi_1(x) + \sin\theta\,\psi_2(x)\right|^2$$

which at $\theta = \pm 45°$ gives fringes and anti-fringes: $I_{\pm} = \tfrac12\,|\psi_1 \pm \psi_2|^2$.

:::

## A bit of history

- **1982**: Marlan Scully and Kai Drühl propose the quantum eraser.
- **1991**: Scully, Berthold-Georg Englert and Herbert Walther describe a version with atoms.
- **2000**: Yoon-Ho Kim and colleagues carry out the delayed-choice quantum eraser with twin photons.
- **2002**: Stephen Walborn and colleagues carry out the polariser version simulated here.
