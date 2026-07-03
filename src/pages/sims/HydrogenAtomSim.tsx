import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import SimLayout from '../../components/SimLayout'
import { Panel, Slider } from '../../components/ui'
import { TeX } from '../../components/Math'
import { sampleOrbital } from '../../physics/hydrogen'

const ORBITAL_LABELS = ['s', 'p', 'd', 'f']

export default function HydrogenAtomSim() {
  const containerRef = useRef<HTMLDivElement>(null)
  const threeRef = useRef<{
    renderer: THREE.WebGLRenderer
    scene: THREE.Scene
    camera: THREE.PerspectiveCamera
    controls: OrbitControls
    points: THREE.Points | null
  } | null>(null)

  const [n, setN] = useState(3)
  const [l, setL] = useState(2)
  const [m, setM] = useState(0)
  const [pointCount, setPointCount] = useState(7000)
  const [computing, setComputing] = useState(false)

  const lMax = n - 1
  const mMax = l

  // init three.js scene once
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000)
    camera.position.set(0, 0, 40)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.08
    controls.autoRotate = true
    controls.autoRotateSpeed = 0.6

    threeRef.current = { renderer, scene, camera, controls, points: null }

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth
      const h = container.clientHeight
      if (w === 0 || h === 0) return
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    })
    ro.observe(container)

    let raf = 0
    const animate = () => {
      controls.update()
      renderer.render(scene, camera)
      raf = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      controls.dispose()
      renderer.dispose()
      container.removeChild(renderer.domElement)
      threeRef.current = null
    }
  }, [])

  // clamp l, m to valid ranges when n or l changes
  useEffect(() => {
    if (l > lMax) setL(lMax)
  }, [n, l, lMax])
  useEffect(() => {
    if (Math.abs(m) > mMax) setM(0)
  }, [l, m, mMax])

  // rebuild point cloud
  useEffect(() => {
    const ctx = threeRef.current
    if (!ctx) return
    const safeL = Math.min(l, lMax)
    const safeM = Math.max(-safeL, Math.min(safeL, m))
    setComputing(true)

    const id = requestAnimationFrame(() => {
      const sampled = sampleOrbital(n, safeL, safeM, pointCount)
      const positions = new Float32Array(sampled.length * 3)
      const colors = new Float32Array(sampled.length * 3)
      const posColor = new THREE.Color('#7dd3fc')
      const negColor = new THREE.Color('#f472b6')
      const scale = 1.6
      sampled.forEach((p, i) => {
        positions[i * 3] = p.x * scale
        positions[i * 3 + 1] = p.y * scale
        positions[i * 3 + 2] = p.z * scale
        const c = p.sign > 0 ? posColor : negColor
        colors[i * 3] = c.r
        colors[i * 3 + 1] = c.g
        colors[i * 3 + 2] = c.b
      })

      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
      const material = new THREE.PointsMaterial({
        size: 0.35,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      })

      if (ctx.points) {
        ctx.scene.remove(ctx.points)
        ctx.points.geometry.dispose()
        ;(ctx.points.material as THREE.Material).dispose()
      }
      const points = new THREE.Points(geometry, material)
      ctx.scene.add(points)
      ctx.points = points
      setComputing(false)
    })
    return () => cancelAnimationFrame(id)
  }, [n, l, m, pointCount, lMax])

  return (
    <SimLayout
      slug="hydrogen-atom"
      noteSlug="hydrogen-atom"
      controls={
        <div className="flex flex-col gap-6">
          <Slider label="Principal number n" value={n} min={1} max={4} step={1} onChange={(v) => setN(Math.round(v))} />
          <Slider label="Angular momentum ℓ" value={l} min={0} max={lMax} step={1} onChange={(v) => setL(Math.round(v))} />
          <Slider label="Magnetic number m" value={m} min={-mMax} max={mMax} step={1} onChange={(v) => setM(Math.round(v))} />
          <Slider label="Point count" value={pointCount} min={2000} max={15000} step={500} onChange={(v) => setPointCount(Math.round(v))} />

          <Panel className="text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Orbital</span>
              <span className="font-mono text-accent">
                {n}
                {ORBITAL_LABELS[Math.min(l, lMax)] ?? 'ℓ'}
                {m !== 0 ? ` (m=${m})` : ''}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Status</span>
              <span className="font-mono text-slate-300">{computing ? 'sampling…' : `${pointCount} points`}</span>
            </div>
          </Panel>

          <Panel className="text-xs leading-relaxed text-slate-400">
            <p>Drag to rotate, scroll to zoom. Dot density is literally proportional to <TeX>{'|\\psi_{n\\ell m}|^2'}</TeX>.</p>
            <p className="mt-2">
              <span className="text-accent">Cyan</span> = positive lobe, <span className="text-accent3">pink</span> = negative
              lobe of the real orbital wavefunction.
            </p>
          </Panel>
        </div>
      }
    >
      <div ref={containerRef} className="h-[480px] w-full overflow-hidden rounded-xl" />
    </SimLayout>
  )
}
