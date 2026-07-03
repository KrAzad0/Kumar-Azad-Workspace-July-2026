// Special functions used across the simulations: Hermite, associated Laguerre,
// associated Legendre / real spherical harmonics, and small numeric helpers.

export function factorial(n: number): number {
  let r = 1
  for (let i = 2; i <= n; i++) r *= i
  return r
}

function doubleFactorial(n: number): number {
  let r = 1
  for (let i = n; i > 0; i -= 2) r *= i
  return r
}

/** Physicists' Hermite polynomial H_n(x) via the standard three-term recurrence. */
export function hermite(n: number, x: number): number {
  if (n === 0) return 1
  if (n === 1) return 2 * x
  let hPrev = 1
  let hCurr = 2 * x
  for (let k = 2; k <= n; k++) {
    const hNext = 2 * x * hCurr - 2 * (k - 1) * hPrev
    hPrev = hCurr
    hCurr = hNext
  }
  return hCurr
}

/** Normalized quantum harmonic oscillator eigenfunction psi_n(x) with hbar = m = omega = 1. */
export function harmonicOscillatorPsi(n: number, x: number): number {
  const norm = 1 / Math.sqrt(2 ** n * factorial(n) * Math.sqrt(Math.PI))
  return norm * hermite(n, x) * Math.exp(-(x * x) / 2)
}

/** Generalized (associated) Laguerre polynomial L_n^k(x) via recurrence. */
export function assocLaguerre(n: number, k: number, x: number): number {
  if (n === 0) return 1
  if (n === 1) return 1 + k - x
  let lPrev = 1
  let lCurr = 1 + k - x
  for (let i = 2; i <= n; i++) {
    const lNext = ((2 * i - 1 + k - x) * lCurr - (i - 1 + k) * lPrev) / i
    lPrev = lCurr
    lCurr = lNext
  }
  return lCurr
}

/** Associated Legendre function P_l^m(x) for m >= 0 via the standard recurrence. */
export function assocLegendre(l: number, m: number, x: number): number {
  m = Math.abs(m)
  let pmm = 1
  if (m > 0) {
    const somx2 = Math.sqrt(Math.max(0, 1 - x * x))
    pmm = (m % 2 === 0 ? 1 : -1) * doubleFactorial(2 * m - 1) * somx2 ** m
  }
  if (l === m) return pmm
  let pmm1 = x * (2 * m + 1) * pmm
  if (l === m + 1) return pmm1
  let pll = 0
  for (let ll = m + 2; ll <= l; ll++) {
    pll = ((2 * ll - 1) * x * pmm1 - (ll - 1 + m) * pmm) / (ll - m)
    pmm = pmm1
    pmm1 = pll
  }
  return pll
}

/**
 * Real (tesseral) spherical harmonic, the convention used for atomic-orbital
 * visualizations (s, p_x, p_y, p_z, d_xy, ...). theta in [0, pi], phi in [0, 2*pi).
 */
export function realSphericalHarmonic(l: number, m: number, theta: number, phi: number): number {
  const am = Math.abs(m)
  const norm = Math.sqrt(((2 * l + 1) / (4 * Math.PI)) * (factorial(l - am) / factorial(l + am)))
  const legendre = assocLegendre(l, am, Math.cos(theta))
  if (m === 0) return norm * legendre
  if (m > 0) return Math.SQRT2 * norm * legendre * Math.cos(m * phi)
  return Math.SQRT2 * norm * legendre * Math.sin(am * phi)
}

/**
 * Unnormalized hydrogen radial function shape, R_nl(r) up to a positive constant,
 * with the Bohr radius set to 1. Rejection sampling only needs the correct shape.
 */
export function hydrogenRadialShape(n: number, l: number, r: number): number {
  const rho = (2 * r) / n
  return Math.exp(-rho / 2) * rho ** l * assocLaguerre(n - l - 1, 2 * l + 1, rho)
}
