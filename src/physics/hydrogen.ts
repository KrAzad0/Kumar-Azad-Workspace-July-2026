import { hydrogenRadialShape, realSphericalHarmonic } from './special'

/**
 * Upper bound on |psi_nlm|^2 over the sampling box, computed as
 * max(radial^2) * max(angular^2) on cheap 1D/2D grids. This is a valid bound
 * (the true max of a product is at most the product of the per-factor maxima)
 * and, unlike a random scan over the full 3D cube, it doesn't miss sharp
 * peaks near r = 0 that occupy a vanishingly small fraction of the box volume.
 */
function maxDensityBound(n: number, l: number, m: number, rMax: number): number {
  let maxRadial2 = 0
  const rSteps = 2000
  for (let i = 0; i <= rSteps; i++) {
    const r = (i / rSteps) * rMax
    const rad = hydrogenRadialShape(n, l, r)
    maxRadial2 = Math.max(maxRadial2, rad * rad)
  }

  let maxAngular2 = 0
  const thetaSteps = 90
  const phiSteps = 180
  for (let i = 0; i <= thetaSteps; i++) {
    const theta = (i / thetaSteps) * Math.PI
    for (let j = 0; j < phiSteps; j++) {
      const phi = (j / phiSteps) * 2 * Math.PI
      const y = realSphericalHarmonic(l, m, theta, phi)
      maxAngular2 = Math.max(maxAngular2, y * y)
    }
  }

  // Small margin for grid discretization, since the continuous maxima can fall
  // slightly between sampled grid points.
  return maxRadial2 * maxAngular2 * 1.15
}

/** Signed wavefunction amplitude (unnormalized shape) at a Cartesian point, a0 = 1. */
export function hydrogenPsi(n: number, l: number, m: number, x: number, y: number, z: number): number {
  const r = Math.sqrt(x * x + y * y + z * z)
  if (r < 1e-9) return 0
  const theta = Math.acos(z / r)
  const phi = Math.atan2(y, x)
  return hydrogenRadialShape(n, l, r) * realSphericalHarmonic(l, m, theta, phi)
}

export interface OrbitalPoint {
  x: number
  y: number
  z: number
  sign: 1 | -1
}

/**
 * Rejection-samples points in 3D space with density proportional to |psi_nlm|^2.
 * Because we sample uniformly in Cartesian (x,y,z), no extra r^2 Jacobian is needed —
 * the geometry of the box already supplies the spherical volume element.
 */
export function sampleOrbital(n: number, l: number, m: number, count: number): OrbitalPoint[] {
  const rMax = 2.2 * n * n + 5
  let maxDensity = maxDensityBound(n, l, m, rMax)

  const points: OrbitalPoint[] = []
  const maxAttempts = count * 600
  let attempts = 0
  while (points.length < count && attempts < maxAttempts) {
    attempts++
    const x = (Math.random() * 2 - 1) * rMax
    const y = (Math.random() * 2 - 1) * rMax
    const z = (Math.random() * 2 - 1) * rMax
    const psi = hydrogenPsi(n, l, m, x, y, z)
    const density = psi * psi
    // Belt-and-suspenders: if a sample ever beats the analytic bound (grid
    // discretization miss), raise it so later samples stay correctly weighted.
    if (density > maxDensity) maxDensity = density * 1.05
    if (Math.random() * maxDensity < density) {
      points.push({ x, y, z, sign: psi >= 0 ? 1 : -1 })
    }
  }
  return points
}
