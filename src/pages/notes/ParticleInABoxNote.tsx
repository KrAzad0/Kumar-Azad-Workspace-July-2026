import NoteLayout from '../../components/NoteLayout'
import { BlockTeX, TeX } from '../../components/Math'

export default function ParticleInABoxNote() {
  return (
    <NoteLayout slug="particle-in-a-box" simSlug="particle-in-a-box">
      <p>
        The infinite square well — a particle trapped between two impenetrable walls — is the
        "hydrogen atom" of introductory quantum mechanics: simple enough to solve by hand, yet it
        already contains the essential physics of confinement and quantization.
      </p>

      <h2>Setting up the problem</h2>
      <p>Confine a particle of mass <TeX>m</TeX> to <TeX>{'0 < x < L'}</TeX> with</p>
      <BlockTeX>
        {'V(x) = \\begin{cases} 0 & 0 < x < L \\\\ \\infty & \\text{otherwise} \\end{cases}'}
      </BlockTeX>
      <p>
        Infinite potential walls force <TeX>{'\\psi(0) = \\psi(L) = 0'}</TeX>: the wavefunction
        cannot leak outside the box. Inside, <TeX>V=0</TeX>, so the time-independent Schrödinger
        equation reduces to
      </p>
      <BlockTeX>{'-\\frac{\\hbar^2}{2m}\\psi\'\'(x) = E\\psi(x)'}</BlockTeX>
      <p>whose general solution is a combination of sines and cosines — exactly like a vibrating string pinned at both ends.</p>

      <h2>Quantization from boundary conditions</h2>
      <p>
        Applying <TeX>{'\\psi(0)=0'}</TeX> eliminates the cosine term, leaving{' '}
        <TeX>{'\\psi(x) = A\\sin(kx)'}</TeX>. Applying <TeX>{'\\psi(L)=0'}</TeX> requires{' '}
        <TeX>{'\\sin(kL)=0'}</TeX>, so <TeX>{'kL = n\\pi'}</TeX> for a positive integer{' '}
        <TeX>n</TeX>. Normalizing gives the stationary states
      </p>
      <BlockTeX>{'\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\,\\sin\\!\\left(\\frac{n\\pi x}{L}\\right), \\qquad n = 1, 2, 3, \\ldots'}</BlockTeX>
      <p>with quantized energies</p>
      <BlockTeX>{'E_n = \\frac{n^2\\pi^2\\hbar^2}{2mL^2}'}</BlockTeX>
      <p>
        Notice what produced the quantization: nothing but the boundary conditions. There was no
        extra assumption bolted on — discreteness is a structural consequence of confining a wave.
      </p>

      <h2>Key features</h2>
      <ul>
        <li>
          <strong>Zero-point energy.</strong> The lowest allowed energy is <TeX>{'E_1 = \\pi^2\\hbar^2/2mL^2 > 0'}</TeX>,
          not zero. A confined particle can never be perfectly at rest — a direct consequence of the uncertainty principle.
        </li>
        <li>
          <strong>Nodes.</strong> State <TeX>{'\\psi_n'}</TeX> has <TeX>{'n-1'}</TeX> internal nodes
          (points where the wavefunction, and hence the probability of finding the particle, is exactly zero).
        </li>
        <li>
          <strong>Orthonormality.</strong> The states satisfy{' '}
          <TeX>{'\\int_0^L \\psi_m^*\\psi_n\\,dx = \\delta_{mn}'}</TeX>, so they form a complete basis:
          any wavefunction in the box can be written as a superposition <TeX>{'\\sum_n c_n\\psi_n(x)'}</TeX>.
        </li>
      </ul>

      <h2>Superpositions and quantum beats</h2>
      <p>
        Prepare the particle in a mix of two eigenstates, <TeX>{'\\Psi = \\tfrac{1}{\\sqrt2}(\\psi_1 e^{-iE_1t/\\hbar} + \\psi_2 e^{-iE_2t/\\hbar})'}</TeX>.
        Unlike a single eigenstate, <TeX>{'|\\Psi|^2'}</TeX> now oscillates in time — the probability
        density sloshes back and forth across the box at the beat frequency{' '}
        <TeX>{'\\omega_{21} = (E_2-E_1)/\\hbar'}</TeX>. This is the simplest example of genuine
        quantum dynamics, and you can build it live in the simulation by mixing any two (or more)
        energy levels.
      </p>
    </NoteLayout>
  )
}
