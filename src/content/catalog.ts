export interface CatalogEntry {
  slug: string
  title: string
  eyebrow: string
  description: string
}

export const notes: CatalogEntry[] = [
  {
    slug: 'wave-particle-duality',
    title: 'Wave–Particle Duality & the Wavefunction',
    eyebrow: 'Lecture 1',
    description:
      'From photons to electrons: why quantum objects need a complex wavefunction, and what |ψ|² means physically.',
  },
  {
    slug: 'schrodinger-equation',
    title: 'The Schrödinger Equation',
    eyebrow: 'Lecture 2',
    description:
      'Deriving the time-dependent and time-independent Schrödinger equations, stationary states, and energy eigenvalues.',
  },
  {
    slug: 'particle-in-a-box',
    title: 'The Infinite Square Well',
    eyebrow: 'Lecture 3',
    description: 'Quantized energy levels from boundary conditions alone — the simplest exactly solvable system.',
  },
  {
    slug: 'harmonic-oscillator',
    title: 'The Quantum Harmonic Oscillator',
    eyebrow: 'Lecture 4',
    description: 'Ladder operators, Hermite polynomials, zero-point energy, and the bridge to quantum field theory.',
  },
  {
    slug: 'tunneling',
    title: 'Barriers & Quantum Tunneling',
    eyebrow: 'Lecture 5',
    description: 'How wavefunctions leak through classically forbidden regions — and why the sun shines because of it.',
  },
  {
    slug: 'uncertainty',
    title: 'The Uncertainty Principle',
    eyebrow: 'Lecture 6',
    description: 'Fourier transforms, conjugate variables, and why Δx·Δp ≥ ħ/2 is a property of waves, not measurement error.',
  },
  {
    slug: 'hydrogen-atom',
    title: 'The Hydrogen Atom',
    eyebrow: 'Lecture 7',
    description: 'Separation of variables in spherical coordinates, quantum numbers n, l, m, and the shapes of atomic orbitals.',
  },
]

export const sims: CatalogEntry[] = [
  {
    slug: 'particle-in-a-box',
    title: 'Infinite Square Well',
    eyebrow: 'Simulation',
    description: 'Explore eigenstates and superpositions in a 1D box in real time.',
  },
  {
    slug: 'harmonic-oscillator',
    title: 'Harmonic Oscillator',
    eyebrow: 'Simulation',
    description: 'Watch a coherent state slosh back and forth like a classical pendulum.',
  },
  {
    slug: 'tunneling',
    title: 'Quantum Tunneling',
    eyebrow: 'Simulation',
    description: 'A live Crank–Nicolson solver fires a wave packet at a tunable potential barrier.',
  },
  {
    slug: 'double-slit',
    title: 'Double-Slit Experiment',
    eyebrow: 'Simulation',
    description: 'Watch single-particle detections build up an interference pattern one dot at a time.',
  },
  {
    slug: 'uncertainty',
    title: 'Uncertainty Principle',
    eyebrow: 'Simulation',
    description: 'Squeeze a wave packet in position space and watch its momentum spread fight back.',
  },
  {
    slug: 'hydrogen-atom',
    title: 'Hydrogen Orbitals',
    eyebrow: 'Simulation',
    description: 'A rotatable 3D point cloud of |ψ_nlm|² for any n, l, m you choose.',
  },
]
