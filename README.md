# Quantum Playground

An interactive quantum mechanics site: seven lecture notes and six real-time simulations, built
from scratch with React, TypeScript, Canvas, and Three.js. Every simulation runs genuine numerics
in the browser — no backend, no canned animations.

## What's inside

**Lecture notes** — wave–particle duality, the Schrödinger equation, the infinite square well, the
harmonic oscillator, quantum tunneling, the uncertainty principle, and the hydrogen atom, with
KaTeX-rendered derivations.

**Simulations**

- **Infinite square well** — live superpositions of box eigenstates
- **Harmonic oscillator** — eigenstates and coherent-state (classical-limit) wave packets
- **Quantum tunneling** — a Crank–Nicolson finite-difference solver integrates the full
  time-dependent Schrödinger equation against a tunable potential barrier
- **Double-slit experiment** — single-particle detections build up an interference pattern
- **Uncertainty principle** — Gaussian and chirped wave packets in position/momentum space
- **Hydrogen orbitals** — a rotatable 3D point cloud of |ψ<sub>nlm</sub>|² via rejection sampling

## Development

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build to dist/
npm run preview  # preview the production build
```

## Deployment

Pushing to `main` builds the site and deploys it to GitHub Pages via
`.github/workflows/deploy.yml`. Enable Pages in the repository settings with source
"GitHub Actions" for this to take effect.
