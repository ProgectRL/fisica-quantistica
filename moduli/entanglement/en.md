## In short

Two particles born together can stay **entangled**: until someone measures them, neither has a definite spin, yet the measurement results are always correlated, even kilometres apart. John Bell proved that these correlations are **too strong** to be explained by hidden instructions carried by the particles. Experiments proved him right.

## Explanation

### The singlet pair

Take two electrons in the **singlet** state: total spin zero. Alice measures the spin of the first, Bob that of the second, each along a direction of their choice.

- If they measure **along the same direction**, the results are always **opposite**: if Alice finds "up", Bob finds "down".
- Each result on its own is **completely random** (50% and 50%).

### Einstein's doubt

Einstein, Podolsky and Rosen (1935) concluded that the particles must carry "notes" with the answers already written: **local hidden variables**. The correlation would then be no mystery at all, like a pair of gloves split into two boxes: open yours, find the left one, and you instantly know the other is the right one.

### Bell's theorem

In 1964 John Bell found a way to test the idea. If Alice and Bob choose **different angles**, any local hidden-variable model must satisfy an inequality. In the CHSH form, with two angles for Alice ($a$, $a'$) and two for Bob ($b$, $b'$):

$$|S| \le 2$$

Quantum mechanics instead predicts up to $|S| = 2\sqrt 2 \approx 2.83$.

### What it does *not* mean

Entanglement **cannot be used to send messages** faster than light: Alice alone only sees random results. The correlation only shows up when Alice and Bob compare their data over an ordinary channel. It is, however, the basis of quantum cryptography, quantum teleportation and quantum computers.

## Simulation

{{simulazione}}

The chart shows the correlation $E$ (from −1 = always opposite to +1 = always equal) against the angle difference between the detectors. The blue curve is the quantum prediction; the orange one is a local classical model in which every pair is born with a shared hidden direction.

Try measuring 10,000 pairs with the **optimal angles** (0°, 90°, 45°, 135°): the classical model stops at $|S| \approx 2$, quantum mechanics reaches about 2.83. Then move the angles and try to make the classical model violate the inequality: you won't manage.

:::approfondito

## Key formulas

Singlet state:

$$|\Psi^-\rangle = \frac{1}{\sqrt 2}\left(|{\uparrow}{\downarrow}\rangle - |{\downarrow}{\uparrow}\rangle\right)$$

Predicted correlation with detectors at angles $a$ and $b$:

$$E(a,b) = -\cos(a-b)$$

CHSH parameter:

$$S = E(a,b) - E(a,b') + E(a',b) + E(a',b')$$

Local hidden variables: $|S|\le 2$. Quantum mechanics: $|S| \le 2\sqrt 2$ (Tsirelson's bound).

:::

## A bit of history

- **1935**: Einstein, Podolsky and Rosen publish the "EPR paradox". The same year Schrödinger coins the term *Verschränkung* (entanglement).
- **1964**: John Bell proves his theorem.
- **1969**: Clauser, Horne, Shimony and Holt write the CHSH version, suited to experiments.
- **1972**: Stuart Freedman and John Clauser observe the first violation with photons.
- **1982**: Alain Aspect and colleagues switch the angles while the photons are in flight.
- **2015**: three experiments (Delft, Vienna, NIST) close the main "loopholes" at once.
- **2022**: Aspect, Clauser and Zeilinger receive the Nobel Prize in Physics.
