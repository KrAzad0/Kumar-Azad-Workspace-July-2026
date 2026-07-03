import NoteLayout from '../../components/NoteLayout'
import { BlockTeX, TeX } from '../../components/Math'

export default function TunnelingNote() {
  return (
    <NoteLayout slug="tunneling" simSlug="tunneling">
      <p>
        Classically, a ball with less energy than a hill can never cross it. Quantum mechanically,
        it sometimes does. This is tunneling, and it's not a rare curiosity — it's how the sun
        fuses hydrogen, how scanning tunneling microscopes image single atoms, and how flash memory
        stores your files.
      </p>

      <h2>The rectangular barrier</h2>
      <p>
        Consider a particle of energy <TeX>E</TeX> incident on a barrier of height{' '}
        <TeX>{'V_0 > E'}</TeX> and width <TeX>a</TeX>:
      </p>
      <BlockTeX>
        {'V(x) = \\begin{cases} 0 & x < 0 \\\\ V_0 & 0 \\le x \\le a \\\\ 0 & x > a \\end{cases}'}
      </BlockTeX>
      <p>
        Classically forbidden means <TeX>{'E < V_0'}</TeX> inside the barrier, so the classical
        kinetic energy <TeX>{'E - V_0'}</TeX> would be negative. Quantum mechanically, the
        time-independent Schrödinger equation inside the barrier still has a valid solution — it's
        just an exponential instead of an oscillation:
      </p>
      <BlockTeX>{'\\psi(x) \\sim e^{\\pm\\kappa x}, \\qquad \\kappa = \\frac{\\sqrt{2m(V_0-E)}}{\\hbar}'}</BlockTeX>
      <p>
        The wavefunction doesn't stop at the wall; it decays exponentially through it. If the
        barrier is thin enough, a nonzero amplitude survives on the far side — meaning a nonzero
        probability the particle is transmitted.
      </p>

      <h2>Transmission probability</h2>
      <p>Matching <TeX>{'\\psi'}</TeX> and <TeX>{'\\psi\''}</TeX> at both boundaries gives the transmission coefficient</p>
      <BlockTeX>
        {'T = \\left[1 + \\frac{V_0^2 \\sinh^2(\\kappa a)}{4E(V_0-E)}\\right]^{-1}'}
      </BlockTeX>
      <p>
        For a wide or tall barrier (<TeX>{'\\kappa a \\gg 1'}</TeX>), this simplifies to the famous
        exponential suppression
      </p>
      <BlockTeX>{'T \\approx 16\\,\\frac{E}{V_0}\\left(1-\\frac{E}{V_0}\\right)e^{-2\\kappa a}'}</BlockTeX>
      <p>
        Tunneling probability drops exponentially with barrier width and with{' '}
        <TeX>{'\\sqrt{m(V_0-E)}'}</TeX> — which is why you never see a macroscopic ball tunnel
        through a hill (its mass is astronomically too large), but an electron regularly tunnels
        through a nanometer-scale insulating layer.
      </p>

      <h2>Watching a wave packet tunnel</h2>
      <p>
        A single momentum eigenstate isn't localized, so to see tunneling happen you need a
        wave packet: a superposition of momenta forming a localized, moving bump,
      </p>
      <BlockTeX>
        {'\\Psi(x,0) = \\left(\\frac{1}{2\\pi\\sigma^2}\\right)^{1/4} e^{-(x-x_0)^2/4\\sigma^2}\\, e^{ik_0 x}'}
      </BlockTeX>
      <p>
        The simulation evolves exactly this packet in time by numerically integrating the full
        time-dependent Schrödinger equation (see the Schrödinger Equation note for the
        Crank–Nicolson method used). Watch what happens as the packet hits the barrier: part of it
        reflects, and — if <TeX>{'E'}</TeX> is comparable to <TeX>{'V_0'}</TeX> and the barrier is
        thin — a smaller bump keeps moving forward on the far side. Both the reflected and
        transmitted pieces are genuinely part of the same wavefunction until you measure which side
        the particle ends up on.
      </p>
    </NoteLayout>
  )
}
