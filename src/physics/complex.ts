// Minimal complex-number helpers, kept as tuples [re, im] to avoid allocation churn
// in the per-frame numerical solvers.

export type Complex = [number, number]

export function cAdd(a: Complex, b: Complex): Complex {
  return [a[0] + b[0], a[1] + b[1]]
}
export function cSub(a: Complex, b: Complex): Complex {
  return [a[0] - b[0], a[1] - b[1]]
}
export function cMul(a: Complex, b: Complex): Complex {
  return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]
}
export function cDiv(a: Complex, b: Complex): Complex {
  const d = b[0] * b[0] + b[1] * b[1]
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]
}
export function cScale(a: Complex, s: number): Complex {
  return [a[0] * s, a[1] * s]
}
export function cAbs2(a: Complex): number {
  return a[0] * a[0] + a[1] * a[1]
}
export function cExpI(theta: number): Complex {
  return [Math.cos(theta), Math.sin(theta)]
}

/**
 * Thomas algorithm for a tridiagonal complex linear system.
 * a: sub-diagonal (a[0] unused), b: diagonal, c: super-diagonal (c[n-1] unused), d: RHS.
 * All arrays length n. Solves in place and returns the solution (overwrites d's buffer).
 */
export function solveComplexTridiagonal(
  a: Complex[],
  b: Complex[],
  c: Complex[],
  d: Complex[],
): Complex[] {
  const n = b.length
  const cPrime: Complex[] = new Array(n)
  const dPrime: Complex[] = new Array(n)

  cPrime[0] = cDiv(c[0], b[0])
  dPrime[0] = cDiv(d[0], b[0])

  for (let i = 1; i < n; i++) {
    const denom = cSub(b[i], cMul(a[i], cPrime[i - 1]))
    cPrime[i] = i < n - 1 ? cDiv(c[i], denom) : [0, 0]
    dPrime[i] = cDiv(cSub(d[i], cMul(a[i], dPrime[i - 1])), denom)
  }

  const x: Complex[] = new Array(n)
  x[n - 1] = dPrime[n - 1]
  for (let i = n - 2; i >= 0; i--) {
    x[i] = cSub(dPrime[i], cMul(cPrime[i], x[i + 1]))
  }
  return x
}
