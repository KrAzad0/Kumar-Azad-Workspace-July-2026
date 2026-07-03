import { Complex, cAdd, cMul, cScale, solveComplexTridiagonal } from './complex'

/**
 * Crank-Nicolson integrator for the 1D time-dependent Schrödinger equation
 *   i * dpsi/dt = -1/2 d^2psi/dx^2 + V(x) psi      (hbar = m = 1)
 * Unconditionally stable and norm-preserving, which is what lets us run it
 * live at animation-frame rates without the wavefunction blowing up.
 */
export class Schrodinger1D {
  readonly n: number
  readonly dx: number
  readonly x: Float64Array
  V: Float64Array
  psi: Complex[]

  constructor(xMin: number, xMax: number, n: number, V: (x: number) => number) {
    this.n = n
    this.x = new Float64Array(n)
    this.dx = (xMax - xMin) / (n - 1)
    for (let i = 0; i < n; i++) this.x[i] = xMin + i * this.dx
    this.V = new Float64Array(n)
    for (let i = 0; i < n; i++) this.V[i] = V(this.x[i])
    this.psi = new Array(n)
    for (let i = 0; i < n; i++) this.psi[i] = [0, 0]
  }

  setPotential(V: (x: number) => number) {
    for (let i = 0; i < this.n; i++) this.V[i] = V(this.x[i])
  }

  /** Initialize a normalized Gaussian wave packet with central momentum k0. */
  setGaussianPacket(x0: number, sigma: number, k0: number) {
    const norm = 1 / (2 * Math.PI * sigma * sigma) ** 0.25
    let sumProb = 0
    for (let i = 0; i < this.n; i++) {
      const x = this.x[i]
      const envelope = norm * Math.exp(-((x - x0) ** 2) / (4 * sigma * sigma))
      const re = envelope * Math.cos(k0 * x)
      const im = envelope * Math.sin(k0 * x)
      this.psi[i] = [re, im]
      sumProb += re * re + im * im
    }
    const scale = 1 / Math.sqrt(sumProb * this.dx)
    for (let i = 0; i < this.n; i++) this.psi[i] = cScale(this.psi[i], scale)
  }

  probability(): Float64Array {
    const p = new Float64Array(this.n)
    for (let i = 0; i < this.n; i++) p[i] = this.psi[i][0] ** 2 + this.psi[i][1] ** 2
    return p
  }

  totalProbability(): number {
    let s = 0
    const p = this.probability()
    for (let i = 0; i < this.n; i++) s += p[i]
    return s * this.dx
  }

  step(dt: number) {
    const n = this.n
    const dx2 = this.dx * this.dx
    // Off-diagonal of H is -1/(2 dx^2); A = I + i*dt/2*H, B = I - i*dt/2*H.
    const offA: Complex = [0, -dt / (4 * dx2)]
    const offB: Complex = [0, dt / (4 * dx2)]

    const a: Complex[] = new Array(n)
    const b: Complex[] = new Array(n)
    const c: Complex[] = new Array(n)
    const d: Complex[] = new Array(n)

    for (let i = 0; i < n; i++) {
      const hDiag = 1 / dx2 + this.V[i]
      const aDiag: Complex = [1, (dt / 2) * hDiag]
      const bDiagRhs: Complex = [1, -(dt / 2) * hDiag]

      a[i] = i > 0 ? offA : [0, 0]
      b[i] = aDiag
      c[i] = i < n - 1 ? offA : [0, 0]

      let rhs = cMul(bDiagRhs, this.psi[i])
      if (i > 0) rhs = cAdd(rhs, cMul(offB, this.psi[i - 1]))
      if (i < n - 1) rhs = cAdd(rhs, cMul(offB, this.psi[i + 1]))
      d[i] = rhs
    }

    this.psi = solveComplexTridiagonal(a, b, c, d)
    // Hard wall boundaries: the domain should be wide enough that this rarely matters.
    this.psi[0] = [0, 0]
    this.psi[n - 1] = [0, 0]
  }
}
