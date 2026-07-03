import { hydrogenRadialShape, realSphericalHarmonic } from './special'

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
  // Estimate the peak density with a coarse random scan.
  let maxDensity = 1e-12
  const scanSamples = 4000
  for (let i = 0; i < scanSamples; i++) {
    const x = (Math.random() * 2 - 1) * rMax
    const y = (Math.random() * 2 - 1) * rMax
    const z = (Math.random() * 2 - 1) * rMax
    const psi = hydrogenPsi(n, l, m, x, y, z)
    const density = psi * psi
    if (density > maxDensity) maxDensity = density
  }
  maxDensity *= 1.3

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
    if (Math.random() * maxDensity < density) {
      points.push({ x, y, z, sign: psi >= 0 ? 1 : -1 })
    }
  }
  return points
}
