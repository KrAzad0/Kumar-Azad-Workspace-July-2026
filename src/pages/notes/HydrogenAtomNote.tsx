import NoteLayout from '../../components/NoteLayout'
import { BlockTeX, TeX } from '../../components/Math'

export default function HydrogenAtomNote() {
  return (
    <NoteLayout slug="hydrogen-atom" simSlug="hydrogen-atom">
      <p>
        The hydrogen atom is the crown jewel of exactly solvable quantum mechanics: a single
        electron bound to a proton by the Coulomb potential, solved fully analytically, correctly
        predicting every line of the hydrogen spectrum and giving atomic orbitals their familiar
        s, p, d shapes.
      </p>

      <h2>The Coulomb problem</h2>
      <p>
        In spherical coordinates <TeX>{'(r,\\theta,\\phi)'}</TeX> centered on the proton, the electron
        feels potential <TeX>{'V(r) = -e^2/4\\pi\\varepsilon_0 r'}</TeX>. The time-independent
        Schrödinger equation is solved by <strong>separation of variables</strong>,
      </p>
      <BlockTeX>{'\\psi_{n\\ell m}(r,\\theta,\\phi) = R_{n\\ell}(r)\\, Y_\\ell^m(\\theta,\\phi)'}</BlockTeX>
      <p>
        splitting one hard 3D PDE into an angular equation solved by spherical harmonics{' '}
        <TeX>{'Y_\\ell^m'}</TeX>, and a radial equation solved by associated Laguerre polynomials.
      </p>

      <h2>Three quantum numbers</h2>
      <p>Solving each equation subject to normalizability forces three integers to appear:</p>
      <ul>
        <li>
          <strong>Principal quantum number </strong><TeX>{'n = 1, 2, 3, \\ldots'}</TeX> — sets the
          energy and the overall size/number of radial nodes.
        </li>
        <li>
          <strong>Orbital angular momentum </strong><TeX>{'\\ell = 0, 1, \\ldots, n-1'}</TeX> — the
          magnitude of angular momentum, <TeX>{'L = \\hbar\\sqrt{\\ell(\\ell+1)}'}</TeX>. Chemists
          label <TeX>{'\\ell = 0,1,2,3'}</TeX> as s, p, d, f.
        </li>
        <li>
          <strong>Magnetic quantum number </strong><TeX>{'m = -\\ell, \\ldots, \\ell'}</TeX> — the
          projection of angular momentum along the <TeX>z</TeX> axis, <TeX>{'L_z = m\\hbar'}</TeX>.
        </li>
      </ul>

      <h2>Energy levels</h2>
      <p>
        Remarkably, the energy depends only on <TeX>n</TeX> — the famous Bohr formula falls straight
        out of the full 3D treatment:
      </p>
      <BlockTeX>{'E_n = -\\frac{13.6\\ \\text{eV}}{n^2}'}</BlockTeX>
      <p>
        This <TeX>{'\\ell'}</TeX>-independence ("accidental" degeneracy) is special to the{' '}
        <TeX>{'1/r'}</TeX> Coulomb potential — it does not happen for other central potentials, and
        traces back to a hidden extra symmetry (the Laplace–Runge–Lenz vector, if you want to go
        further).
      </p>

      <h2>Orbital shapes</h2>
      <p>
        What chemists draw as "electron cloud" shapes are surfaces of constant probability density{' '}
        <TeX>{'|\\psi_{n\\ell m}|^2'}</TeX>:
      </p>
      <ul>
        <li><TeX>{'\\ell=0'}</TeX> (s): spherically symmetric, no angular dependence at all.</li>
        <li><TeX>{'\\ell=1'}</TeX> (p): dumbbell-shaped lobes along an axis, with a nodal plane through the origin.</li>
        <li><TeX>{'\\ell=2'}</TeX> (d): four-lobed cloverleaf patterns (for most <TeX>m</TeX>), with two nodal planes.</li>
      </ul>
      <p>
        The 3D simulation renders these directly: it samples points in space with probability
        proportional to <TeX>{'|\\psi_{n\\ell m}|^2'}</TeX> using rejection sampling, so the density
        of dots you see <em>is</em> literally the probability density of finding the electron there
        — not an artist's approximation.
      </p>
      <p>
        Note the real, sign-alternating orbitals shown (<TeX>{'p_x, p_y, p_z'}</TeX>, etc.) are
        equal-energy combinations of the complex <TeX>{'Y_\\ell^m'}</TeX> eigenstates — still valid
        stationary states of the same energy, and the ones actually used to build chemical bonds.
      </p>
    </NoteLayout>
  )
}
