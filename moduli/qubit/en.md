## In short

The **bit** in an ordinary computer is either 0 or 1. The **qubit** in a quantum computer can be in a **superposition** of 0 and 1, and several qubits can be linked by [entanglement](#/modulo/entanglement). By exploiting interference between the possibilities, some calculations become enormously faster.

## Explanation

### From bit to qubit

A qubit is any quantum system with two states, called $|0\rangle$ and $|1\rangle$: the spin of an electron (see [Stern–Gerlach](#/modulo/stern-gerlach)), the polarisation of a photon, two energy levels of an atom, a current in a superconducting circuit. Its general state is

$$|\psi\rangle = \alpha\,|0\rangle + \beta\,|1\rangle$$

where $\alpha$ and $\beta$ are complex numbers, the **amplitudes**.

### Measurement

Reading a qubit always gives **0 or 1**, never something in between: 0 with probability $|\alpha|^2$, 1 with probability $|\beta|^2$. After the measurement the qubit stays in the state found, and the superposition is lost. So a single qubit does not hold "infinite information" you can read: you can get at most one bit out of it.

### The Bloch sphere

Every state of a qubit can be drawn as a point on the surface of a sphere: $|0\rangle$ at the north pole, $|1\rangle$ at the south pole, the "half and half" superpositions on the equator. Latitude gives the probabilities, longitude the **phase**, which does not change the probabilities of a single measurement but decides how the possibilities interfere.

### Quantum logic gates

A quantum program is a sequence of **gates**, which on the sphere are rotations:

- **X** swaps $|0\rangle$ and $|1\rangle$, like the classical NOT;
- **H** (Hadamard) turns $|0\rangle$ into a 50% superposition; applied twice it brings you back to $|0\rangle$: that is interference;
- **Z**, **S**, **T** change only the phase;
- with two qubits, the **CNOT** gate creates entanglement.

### Why it can be faster

$n$ qubits live in a space of $2^n$ possibilities: with 300 qubits that is more than the atoms in the visible universe. But a quantum computer does **not** try every solution in parallel and then pick one: measurement returns a single random result. The trick of quantum algorithms is to make the amplitudes **interfere** so that those of the wrong answers cancel out and the right one is reinforced.

- **Shor's algorithm (1994):** factors large numbers exponentially faster, threatening the encryption used on the internet today.
- **Grover's algorithm (1996):** searches an unsorted list in $\sqrt{N}$ tries instead of $N$.
- **Simulating molecules and materials:** probably the most useful application, since nature itself is quantum.

### The enemy: decoherence

Qubits are extremely fragile. Every interaction with the environment, heat, vibrations, electric fields, "measures" the qubit a little and destroys the superposition: the same **decoherence** that makes [Schrödinger's cat](#/modulo/gatto-schrodinger) ordinary. That is why quantum computers run close to absolute zero and use **error correction**, spreading one "logical" qubit over many physical qubits.

## Simulation

{{simulazione}}

Try to:

- press **H** and then **measure** many times: roughly half 0 and half 1;
- press **H** twice: you are back at $|0\rangle$ with certainty, because the two routes interfere;
- press **H**, then **Z**, then **H**: you end up at $|1\rangle$. The Z gate did not change the probabilities, but the phase changed the final result;
- drag the sphere to look at it from another angle.

:::approfondito

## Key formulas

State of a qubit on the Bloch sphere, with angles $\theta$ and $\varphi$:

$$|\psi\rangle = \cos\frac{\theta}{2}\,|0\rangle + e^{i\varphi}\sin\frac{\theta}{2}\,|1\rangle$$

Measurement probabilities and normalisation:

$$P(0) = |\alpha|^2, \quad P(1) = |\beta|^2, \quad |\alpha|^2 + |\beta|^2 = 1$$

Hadamard and NOT gates as matrices:

$$H = \frac{1}{\sqrt2}\begin{pmatrix}1 & 1\\ 1 & -1\end{pmatrix}, \qquad X = \begin{pmatrix}0 & 1\\ 1 & 0\end{pmatrix}$$

:::

## A bit of history

- **1981**: Richard Feynman proposes using quantum systems to simulate nature.
- **1985**: David Deutsch describes the universal quantum computer.
- **1994**: Peter Shor publishes the factoring algorithm.
- **1995**: Ignacio Cirac and Peter Zoller propose trapped-ion qubits; the same year Peter Shor invents quantum error correction.
- **2019**: Google announces the first calculation in which a quantum processor beats classical supercomputers at a specific task.
- **2024–2025**: several groups show error-corrected logical qubits that make fewer mistakes than the physical qubits they are built from.
