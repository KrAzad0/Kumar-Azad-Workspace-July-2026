import NoteLayout from '../../components/NoteLayout'
import { BlockTeX, TeX } from '../../components/Math'

export default function HarmonicOscillatorNote() {
  return (
    <NoteLayout slug="harmonic-oscillator" simSlug="harmonic-oscillator">
      <p>
        Almost any smooth potential looks like a parabola near a minimum — which is why the quantum
        harmonic oscillator (QHO) shows up everywhere: molecular vibrations, phonons in solids, and
        the quantized modes of the electromagnetic field itself.
      </p>

      <h2>The potential and the equation</h2>
      <p>
        A mass <TeX>m</TeX> on a spring of angular frequency <TeX>{'\\omega'}</TeX> has potential
        energy <TeX>{'V(x) = \\tfrac12 m\\omega^2 x^2'}</TeX>. The time-independent Schrödinger
        equation is
      </p>
      <BlockTeX>{'-\\frac{\\hbar^2}{2m}\\psi\'\'(x) + \\frac12 m\\omega^2 x^2\\,\\psi(x) = E\\,\\psi(x)'}</BlockTeX>

      <h2>Ladder operators</h2>
      <p>
        Rather than solving this directly as a differential equation, Dirac's algebraic trick
        defines the (non-Hermitian) raising and lowering operators
      </p>
      <BlockTeX>
        {'\\hat a = \\sqrt{\\frac{m\\omega}{2\\hbar}}\\left(\\hat x + \\frac{i\\hat p}{m\\omega}\\right), \\qquad \\hat a^\\dagger = \\sqrt{\\frac{m\\omega}{2\\hbar}}\\left(\\hat x - \\frac{i\\hat p}{m\\omega}\\right)'}
      </BlockTeX>
      <p>
        which satisfy <TeX>{'[\\hat a, \\hat a^\\dagger] = 1'}</TeX> and let us rewrite the
        Hamiltonian as <TeX>{'\\hat H = \\hbar\\omega\\left(\\hat a^\\dagger \\hat a + \\tfrac12\\right)'}</TeX>.
        Acting with <TeX>{'\\hat a^\\dagger'}</TeX> on an eigenstate produces the next state up the
        energy ladder; <TeX>{'\\hat a'}</TeX> produces the one below. The ladder must terminate at a
        ground state annihilated by <TeX>{'\\hat a'}</TeX>, which fixes the entire spectrum:
      </p>
      <BlockTeX>{'E_n = \\hbar\\omega\\left(n + \\frac12\\right), \\qquad n = 0, 1, 2, \\ldots'}</BlockTeX>

      <h2>Wavefunctions and zero-point energy</h2>
      <p>
        Solving directly gives wavefunctions built from Hermite polynomials{' '}
        <TeX>{'H_n'}</TeX> times a Gaussian:
      </p>
      <BlockTeX>
        {'\\psi_n(x) = \\frac{1}{\\sqrt{2^n n!}}\\left(\\frac{m\\omega}{\\pi\\hbar}\\right)^{1/4} H_n\\!\\left(\\sqrt{\\frac{m\\omega}{\\hbar}}x\\right) e^{-m\\omega x^2/2\\hbar}'}
      </BlockTeX>
      <p>
        Even the ground state has energy <TeX>{'E_0 = \\tfrac12\\hbar\\omega \\neq 0'}</TeX> — the
        oscillator can never sit motionless at the bottom of the well, again a manifestation of the
        uncertainty principle: perfectly definite position and zero momentum would violate{' '}
        <TeX>{'\\Delta x\\, \\Delta p \\geq \\hbar/2'}</TeX>.
      </p>

      <h2>Coherent states: recovering classical motion</h2>
      <p>
        A single energy eigenstate <TeX>{'\\psi_n'}</TeX> has a static, symmetric probability
        density — nothing like a swinging pendulum. But a specific superposition of many eigenstates,
        a <strong>coherent state</strong>, behaves almost classically: it's a Gaussian wave packet
        that oscillates back and forth with angular frequency <TeX>{'\\omega'}</TeX>, tracking{' '}
        <TeX>{'\\langle x(t)\\rangle = x_0\\cos(\\omega t)'}</TeX> just like Newton's equations
        predict, while its width breathes only slightly. This is the clearest bridge between quantum
        and classical mechanics you can watch directly — try it in the simulation.
      </p>
    </NoteLayout>
  )
}
