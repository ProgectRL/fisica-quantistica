## In short

A cat shut in a box with a device that can kill it if an atom decays. According to quantum mechanics, as long as nobody looks, the atom is in a **superposition** of "decayed" and "not decayed". Is the cat then alive and dead at once? Schrödinger invented this thought experiment in 1935 precisely to show how absurd the question was.

## Explanation

### The thought experiment

The box holds a cat, a radioactive atom, a Geiger counter and a vial of poison. If the atom decays, the counter clicks, a hammer breaks the vial and the cat dies. After a time equal to the **half-life** the probability that the atom has decayed is exactly 50%.

Nobody has ever done this with a real cat: it is a **thought experiment**, a line of reasoning used to put a theory to the test.

### The problem

For a single atom quantum mechanics is perfectly clear: until it is measured, its state is a **superposition**

$$|\psi\rangle = \alpha\,|\text{not decayed}\rangle + \beta\,|\text{decayed}\rangle$$

where $|\alpha|^2$ and $|\beta|^2$ are the probabilities of the two outcomes. But the atom is connected to the counter, the counter to the vial, the vial to the cat. Applying the same rules to the whole chain puts the cat in a superposition of alive and dead too. Yet nobody has ever seen a cat that is "a bit alive and a bit dead": opening the box, you **always** find it in just one of the two states.

So where does the quantum world, with its superpositions, end, and where does the everyday world begin? This is the **measurement problem**, still debated today.

### The main answers

- **Copenhagen interpretation:** measurement makes the superposition "collapse" into one outcome. It does not say precisely what counts as a measurement.
- **Decoherence:** an object as large as a cat is constantly hit by air, light and heat. These interactions destroy, in a tiny fraction of a second, the delicate links between the two outcomes (the *coherences*). In practice the cat immediately behaves as alive **or** dead, though the theory does not say which.
- **Many worlds:** there is no collapse; every outcome happens, in different branches of reality that no longer communicate.
- **Spontaneous collapse theories:** the superposition breaks down by itself, faster the larger the object.

### Real (but small) cats

Today laboratories create **"cat states"**: superpositions of ever larger objects, such as light beams with millions of photons, molecules of thousands of atoms or tiny vibrating crystals. They are essential for [quantum computers](#/modulo/qubit), which work precisely with superpositions and must shield them from decoherence.

## Simulation

{{simulazione}}

Try to:

- wait for one half-life and open the box: the cat is alive about one time in two;
- repeat 100 times and compare the statistics with the prediction;
- wait much longer: almost always the atom has already decayed.

Every time you open the box you find **a single** outcome. The superposition only shows up in the probabilities.

:::approfondito

## Key formulas

Probability that the atom has decayed after a time $t$, with half-life $T_{1/2}$:

$$P(t) = 1 - 2^{-t/T_{1/2}}$$

State of the atom (and, according to the paradox, of the cat) before measurement:

$$|\psi(t)\rangle = \sqrt{1 - P(t)}\;|\text{alive}\rangle + \sqrt{P(t)}\;|\text{dead}\rangle$$

:::

## A bit of history

- **1935**: Einstein, Podolsky and Rosen publish the EPR paradox, the origin of [entanglement](#/modulo/entanglement). The same year Erwin Schrödinger, discussing it with Einstein by letter, proposes the cat.
- **1957**: Hugh Everett formulates the many-worlds interpretation.
- **1970s–80s**: Dieter Zeh and Wojciech Zurek develop the theory of decoherence.
- **1996**: Serge Haroche and David Wineland create the first "cats" with atoms and light (Nobel Prize 2012).
