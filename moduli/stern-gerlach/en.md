## In short

A beam of silver atoms is sent through a non-uniform magnetic field. If atoms were tiny magnets pointing in random directions, the beam would spread into a **continuous band**. Instead it splits into **just two spots**. The quantity responsible, **spin**, can take only two values: "up" or "down".

## Explanation

A silver atom has a single "unpaired" electron in its outer shell, and that electron behaves like a tiny magnet with a **magnetic moment**. A magnetic field whose strength changes through space (a *gradient*) pushes the magnet up or down depending on its orientation.

**Classical prediction:** random orientations → deflections of every size → a band.

**Result:** two separate spots. Along whichever direction you measure, the electron's spin is only $+\hbar/2$ or $-\hbar/2$.

### Measurements in a row

The most surprising part comes when several devices are lined up and only the "up" beam is kept each time:

| Sequence | Result | Lesson |
|---|---|---|
| Z → Z | 100% up | The measurement is repeatable: the state has been "prepared". |
| Z → X | 50% and 50% | Knowing spin along Z says nothing about X. |
| Z → X → Z | 50% and 50% | Measuring along X **erased** the information about Z. |

Spin along Z and spin along X are **incompatible** quantities, like position and momentum in the [uncertainty principle](#/modulo/indeterminazione): they cannot both have a definite value at the same time.

## Simulation

{{simulazione}}

Pick an experiment from the menu and send atoms. Then try **free** mode: with an angle $\theta$ between two magnets, the fraction that goes "up" is $\cos^2(\theta/2)$. At 90° it is half, at 180° it is zero.

:::approfondito

## Key formulas

Force on a magnetic moment $\mu_z$ in a non-uniform field:

$$F_z = \mu_z \frac{\partial B_z}{\partial z}$$

Possible values of the electron spin along any axis:

$$S_z = \pm \frac{\hbar}{2}$$

The "up along X" state written in the Z basis (a superposition):

$$|{+x}\rangle = \frac{1}{\sqrt 2}\left(|{+z}\rangle + |{-z}\rangle\right)$$

Probability of going "up" in a magnet rotated by $\theta$ relative to the previous one:

$$P(+) = \cos^2\frac{\theta}{2}$$

:::

## A bit of history

- **1922**: in Frankfurt, Otto Stern and Walther Gerlach observe the splitting of the silver beam. Gerlach sends Niels Bohr a postcard with a photo of the two spots, congratulating him on his theory.
- At first the result was read as "space quantisation" of orbital angular momentum. In fact silver has zero orbital momentum: the effect is due to spin.
- The story goes that the silver traces on the plate were nearly invisible and only showed up thanks to sulfur in the smoke of Stern's cheap cigars, which blackened them.
- **1925**: George Uhlenbeck and Samuel Goudsmit propose electron spin.
- **1943**: Otto Stern receives the Nobel Prize in Physics.
