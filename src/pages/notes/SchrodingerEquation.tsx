import NoteLayout from '../../components/NoteLayout'
import { BlockTeX, TeX } from '../../components/Math'

export default function SchrodingerEquation() {
  return (
    <NoteLayout slug="schrodinger-equation" simSlug="tunneling">
      <p>
        If a particle is described by a wavefunction, we need an equation that tells us how that
        wavefunction evolves in time. That equation was written down by Erwin Schrödinger in 1926,
        and every simulation on this site is, at its core, a numerical solution of it.
      </p>

      <h2>The time-dependent Schrödinger equation</h2>
      <p>For a particle of mass <TeX>m</TeX> moving in one dimension under a potential <TeX>{'V(x)'}</TeX>:</p>
      <BlockTeX>
        {'i\\hbar\\,\\frac{\\partial \\Psi(x,t)}{\\partial t} = -\\frac{\\hbar^2}{2m}\\frac{\\partial^2 \\Psi(x,t)}{\\partial x^2} + V(x)\\,\\Psi(x,t)'}
      </BlockTeX>
      <p>
        The right-hand side is the action of the <strong>Hamiltonian operator</strong>{' '}
        <TeX>{'\\hat H = \\hat T + \\hat V'}</TeX>: a kinetic term built from the momentum operator{' '}
        <TeX>{'\\hat p = -i\\hbar\\,\\partial_x'}</TeX>, plus the potential energy. Compactly,
      </p>
      <BlockTeX>{'i\\hbar\\,\\partial_t \\Psi = \\hat H \\Psi'}</BlockTeX>

      <h2>Stationary states</h2>
      <p>
        When <TeX>V</TeX> doesn't depend on time, we can separate variables:{' '}
        <TeX>{'\\Psi(x,t) = \\psi(x)\\,e^{-iEt/\\hbar}'}</TeX>. Substituting in gives the{' '}
        <strong>time-independent Schrödinger equation</strong>, an eigenvalue problem for the
        Hamiltonian:
      </p>
      <BlockTeX>
        {'-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi(x)}{dx^2} + V(x)\\,\\psi(x) = E\\,\\psi(x)'}
      </BlockTeX>
      <p>
        Solutions <TeX>{'\\psi_n(x)'}</TeX> exist only for special values of <TeX>E</TeX> — the{' '}
        <strong>energy eigenvalues</strong> — whenever the particle is confined by a potential. This
        is the mathematical origin of quantized energy levels: they are boundary-value problems in
        disguise, exactly the same kind of quantization you get from the allowed standing-wave
        frequencies of a guitar string.
      </p>
      <p>
        States of definite energy are called <strong>stationary states</strong> because their
        probability density is constant in time:
      </p>
      <BlockTeX>{'|\\Psi_n(x,t)|^2 = |\\psi_n(x)|^2\\,|e^{-iE_n t/\\hbar}|^2 = |\\psi_n(x)|^2'}</BlockTeX>
      <p>
        The phase factor <TeX>{'e^{-iE_n t/\\hbar}'}</TeX> still matters, though: superpose two
        different stationary states and the cross term oscillates at the beat frequency{' '}
        <TeX>{'(E_2 - E_1)/\\hbar'}</TeX>, producing genuine time-dependent motion of the probability
        density. You can see this directly in the Infinite Square Well and Harmonic Oscillator
        simulations.
      </p>

      <h2>General solutions and superposition</h2>
      <p>
        Because the Schrödinger equation is linear, any solution can be built from a superposition
        of stationary states:
      </p>
      <BlockTeX>{'\\Psi(x,t) = \\sum_n c_n\\, \\psi_n(x)\\, e^{-iE_n t/\\hbar}'}</BlockTeX>
      <p>
        with <TeX>{'|c_n|^2'}</TeX> giving the probability of measuring energy <TeX>{'E_n'}</TeX>.
        This is how a localized wave packet — which is not an energy eigenstate — is constructed and
        propagated numerically in the Quantum Tunneling simulation.
      </p>

      <h2>Solving it numerically: Crank–Nicolson</h2>
      <p>
        The tunneling simulation doesn't use an analytic formula; it integrates the PDE directly.
        Discretizing space into <TeX>N</TeX> points and using the implicit Crank–Nicolson scheme,
      </p>
      <BlockTeX>
        {'\\left(I + \\frac{i\\Delta t}{2\\hbar}\\hat H\\right)\\Psi^{n+1} = \\left(I - \\frac{i\\Delta t}{2\\hbar}\\hat H\\right)\\Psi^{n}'}
      </BlockTeX>
      <p>
        turns each time step into a tridiagonal complex linear system, solved with the Thomas
        algorithm. This scheme is <em>unconditionally stable</em> and exactly conserves total
        probability <TeX>{'\\int|\\Psi|^2 dx'}</TeX> — essential for running a live simulation at 60
        frames per second without it diverging.
      </p>
    </NoteLayout>
  )
}
