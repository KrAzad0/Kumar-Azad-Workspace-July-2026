import NoteLayout from '../../components/NoteLayout'
import { BlockTeX, TeX } from '../../components/Math'

export default function UncertaintyNote() {
  return (
    <NoteLayout slug="uncertainty" simSlug="uncertainty">
      <p>
        The uncertainty principle is often mis-described as a statement about clumsy measuring
        instruments disturbing a system. It's really a mathematical fact about waves: a wave that
        is sharply localized in space is necessarily spread out in wavelength, and vice versa.
        Quantum mechanics inherits this fact because momentum is encoded as a wavelength.
      </p>

      <h2>Position and momentum space</h2>
      <p>
        Every wavefunction <TeX>{'\\psi(x)'}</TeX> has a momentum-space twin{' '}
        <TeX>{'\\phi(p)'}</TeX> obtained by a Fourier transform:
      </p>
      <BlockTeX>{'\\phi(p) = \\frac{1}{\\sqrt{2\\pi\\hbar}}\\int_{-\\infty}^{\\infty} \\psi(x)\\, e^{-ipx/\\hbar}\\, dx'}</BlockTeX>
      <p>
        with <TeX>{'|\\phi(p)|^2'}</TeX> giving the probability density for measuring momentum{' '}
        <TeX>p</TeX>, exactly parallel to <TeX>{'|\\psi(x)|^2'}</TeX> for position. Position and
        momentum are two representations of the <em>same</em> physical state.
      </p>

      <h2>The Gaussian wave packet</h2>
      <p>A normalized Gaussian centered at the origin with width <TeX>{'\\sigma'}</TeX>,</p>
      <BlockTeX>{'\\psi(x) = \\left(\\frac{1}{2\\pi\\sigma^2}\\right)^{1/4} e^{-x^2/4\\sigma^2}'}</BlockTeX>
      <p>is one of the few wavefunctions whose Fourier transform has the same functional form:</p>
      <BlockTeX>{'\\phi(p) = \\left(\\frac{2\\sigma^2}{\\pi\\hbar^2}\\right)^{1/4} e^{-\\sigma^2 p^2/\\hbar^2}'}</BlockTeX>
      <p>
        Squeeze <TeX>{'\\sigma'}</TeX> down to localize the particle in space, and the momentum-space
        Gaussian automatically widens. There's no way to make both narrow at once — it's a built-in
        property of the Fourier transform, not a limitation of any device.
      </p>

      <h2>The inequality</h2>
      <p>
        Defining the standard deviations <TeX>{'\\Delta x = \\sqrt{\\langle x^2\\rangle - \\langle x\\rangle^2}'}</TeX>{' '}
        and similarly for <TeX>{'\\Delta p'}</TeX>, the Cauchy–Schwarz inequality applied to{' '}
        <TeX>{'\\psi'}</TeX> and its derivative yields the general result, for any state:
      </p>
      <BlockTeX>{'\\Delta x\\,\\Delta p \\;\\geq\\; \\frac{\\hbar}{2}'}</BlockTeX>
      <p>
        The Gaussian wave packet is special because it's the <em>unique</em> shape that saturates
        this bound exactly, <TeX>{'\\Delta x\\Delta p = \\hbar/2'}</TeX> — it is the "most classical"
        quantum state, which is also why it reappears as the coherent state of the harmonic
        oscillator and the shape used to model localized particles in the tunneling simulation.
      </p>

      <h2>It's a general phenomenon</h2>
      <p>
        The same logic applies to any pair of operators that don't commute. For a general pair{' '}
        <TeX>{'\\hat A, \\hat B'}</TeX>, the Robertson uncertainty relation states
      </p>
      <BlockTeX>{'\\Delta A\\, \\Delta B \\;\\geq\\; \\frac{1}{2}\\left|\\langle [\\hat A,\\hat B]\\rangle\\right|'}</BlockTeX>
      <p>
        Since <TeX>{'[\\hat x, \\hat p] = i\\hbar'}</TeX>, this reduces to{' '}
        <TeX>{'\\Delta x\\Delta p \\geq \\hbar/2'}</TeX> as a special case. Energy and time obey an
        analogous relation, <TeX>{'\\Delta E\\, \\Delta t \\gtrsim \\hbar/2'}</TeX>, which explains
        why very short-lived excited states have intrinsically broadened energy levels.
      </p>
    </NoteLayout>
  )
}
