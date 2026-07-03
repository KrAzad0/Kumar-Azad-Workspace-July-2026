import NoteLayout from '../../components/NoteLayout'
import { BlockTeX, TeX } from '../../components/Math'

export default function WaveParticleDuality() {
  return (
    <NoteLayout slug="wave-particle-duality" simSlug="double-slit">
      <p>
        By the early 20th century, two pillars of classical physics — particles as localized points
        of mass, and waves as spread-out disturbances that interfere — turned out to be two
        incomplete views of the same underlying reality.
      </p>

      <h2>Light behaves like a particle</h2>
      <p>
        The photoelectric effect showed that light knocks electrons out of a metal only above a
        threshold frequency, no matter how intense the light is. Einstein explained this by treating
        light as discrete quanta ("photons") carrying energy
      </p>
      <BlockTeX>{'E = h\\nu = \\hbar\\omega'}</BlockTeX>
      <p>
        where <TeX>{'h \\approx 6.626\\times 10^{-34}\\,\\text{J·s}'}</TeX> is Planck's constant and{' '}
        <TeX>{'\\hbar = h/2\\pi'}</TeX>. Intensity controls the <em>number</em> of photons, not the
        energy of each one — a purely wave picture of light cannot explain this.
      </p>

      <h2>Matter behaves like a wave</h2>
      <p>
        In 1924, de Broglie proposed the symmetric idea: every particle with momentum{' '}
        <TeX>p</TeX> has an associated wavelength
      </p>
      <BlockTeX>{'\\lambda = \\frac{h}{p}'}</BlockTeX>
      <p>
        This was confirmed by the Davisson–Germer experiment, where electrons fired at a nickel
        crystal produced a diffraction pattern — the signature of wave interference — even though
        electrons are detected one at a time, as discrete particles.
      </p>

      <h2>The double-slit experiment</h2>
      <p>
        Fire electrons one at a time through two narrow slits toward a screen. Each electron lands
        at a single point, like a particle. But after many electrons accumulate, the points build up
        an interference pattern of bright and dark fringes — the pattern you'd expect from a wave
        passing through <em>both</em> slits at once. Close one slit and the fringes disappear.
      </p>
      <p>
        Try this yourself in the <strong>Double-Slit</strong> simulation: single detections
        accumulate dot by dot, yet the emergent pattern is pure wave interference.
      </p>

      <h2>The wavefunction</h2>
      <p>
        Quantum mechanics resolves the paradox by describing a particle not by a trajectory, but by
        a complex-valued <strong>wavefunction</strong> <TeX>{'\\Psi(x, t)'}</TeX>. Max Born's
        statistical interpretation gives it physical meaning: the probability of finding the
        particle in a small interval <TeX>{'[x, x+dx]'}</TeX> at time <TeX>t</TeX> is
      </p>
      <BlockTeX>{'P(x,t)\\,dx = |\\Psi(x,t)|^2\\, dx'}</BlockTeX>
      <p>
        Because probabilities must sum to one, physically valid wavefunctions are normalized:
      </p>
      <BlockTeX>{'\\int_{-\\infty}^{\\infty} |\\Psi(x,t)|^2\\, dx = 1'}</BlockTeX>
      <p>
        Everything that follows in these notes — quantized energy levels, tunneling, atomic orbitals
        — is the consequence of finding the <TeX>{'\\Psi'}</TeX> that solves a wave equation
        (Schrödinger's) subject to the physical constraints of a given system.
      </p>
    </NoteLayout>
  )
}
