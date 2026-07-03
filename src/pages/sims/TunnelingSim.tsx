import { useEffect, useRef, useState } from 'react'
import SimLayout from '../../components/SimLayout'
import { Button, Panel, Slider } from '../../components/ui'
import { TeX } from '../../components/Math'
import { useAnimationFrame } from '../../hooks/useAnimationFrame'
import { useResizeCanvas } from '../../hooks/useCanvas'
import { Schrodinger1D } from '../../physics/schrodingerSolver'

const N = 320
const X_MIN = -30
const X_MAX = 30
const DT = 0.045

export default function TunnelingSim() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const { width, height } = useResizeCanvas(canvasRef)

  const [k0, setK0] = useState(1.4)
  const [V0, setV0] = useState(1.2)
  const [barrierWidth, setBarrierWidth] = useState(2.5)
  const [speed, setSpeed] = useState(1)
  const [playing, setPlaying] = useState(true)

  const solverRef = useRef<Schrodinger1D | null>(null)
  const paramsRef = useRef({ V0, barrierWidth })
  paramsRef.current = { V0, barrierWidth }

  const potential = (x: number) =>
    Math.abs(x) < paramsRef.current.barrierWidth / 2 ? paramsRef.current.V0 : 0

  const resetPacket = (solver: Schrodinger1D, k: number) => {
    solver.setGaussianPacket(-15, 2.2, k)
  }

  useEffect(() => {
    const solver = new Schrodinger1D(X_MIN, X_MAX, N, potential)
    resetPacket(solver, k0)
    solverRef.current = solver
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    solverRef.current?.setPotential(potential)
  }, [V0, barrierWidth])

  useEffect(() => {
    const solver = solverRef.current
    if (solver) resetPacket(solver, k0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k0])

  useAnimationFrame((dt) => {
    const solver = solverRef.current
    if (!solver) return
    if (playing) {
      const substeps = 3
      for (let s = 0; s < substeps; s++) solver.step(DT * speed)
    }
    draw()
  }, true)

  function draw() {
    const canvas = canvasRef.current
    const solver = solverRef.current
    if (!canvas || !solver || width === 0) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, width, height)

    const padX = 20
    const padTop = 16
    const padBottom = 30
    const plotW = width - padX * 2
    const plotH = height - padTop - padBottom
    const baseline = padTop + plotH

    const E = (k0 * k0) / 2
    const vMax = Math.max(V0, E) * 1.5 + 0.5
    const yForV = (v: number) => baseline - (v / vMax) * plotH
    const xToPx = (i: number) => padX + (i / (N - 1)) * plotW

    // barrier
    const bw = barrierWidth
    const bx0 = padX + ((-bw / 2 - X_MIN) / (X_MAX - X_MIN)) * plotW
    const bx1 = padX + ((bw / 2 - X_MIN) / (X_MAX - X_MIN)) * plotW
    ctx.fillStyle = 'rgba(148,163,184,0.18)'
    ctx.fillRect(bx0, yForV(V0), bx1 - bx0, baseline - yForV(V0))
    ctx.strokeStyle = 'rgba(148,163,184,0.55)'
    ctx.lineWidth = 1.5
    ctx.strokeRect(bx0, yForV(V0), bx1 - bx0, baseline - yForV(V0))

    // energy line
    ctx.setLineDash([5, 4])
    ctx.strokeStyle = 'rgba(250,204,21,0.8)'
    ctx.beginPath()
    ctx.moveTo(padX, yForV(E))
    ctx.lineTo(padX + plotW, yForV(E))
    ctx.stroke()
    ctx.setLineDash([])
    ctx.fillStyle = '#facc15'
    ctx.font = '11px Inter, sans-serif'
    ctx.fillText(`E = ${E.toFixed(2)}`, padX + 4, yForV(E) - 6)
    ctx.fillStyle = '#94a3b8'
    ctx.fillText(`V₀ = ${V0.toFixed(2)}`, bx0 + 4, yForV(V0) - 6)

    // probability density
    const prob = solver.probability()
    let maxProb = 1e-9
    for (let i = 0; i < N; i++) maxProb = Math.max(maxProb, prob[i])
    ctx.beginPath()
    ctx.moveTo(xToPx(0), baseline)
    for (let i = 0; i < N; i++) {
      ctx.lineTo(xToPx(i), baseline - (prob[i] / maxProb) * plotH * 0.92)
    }
    ctx.lineTo(xToPx(N - 1), baseline)
    ctx.closePath()
    const grad = ctx.createLinearGradient(0, padTop, 0, baseline)
    grad.addColorStop(0, 'rgba(125,211,252,0.55)')
    grad.addColorStop(1, 'rgba(125,211,252,0.05)')
    ctx.fillStyle = grad
    ctx.fill()
    ctx.strokeStyle = 'rgba(125,211,252,0.95)'
    ctx.lineWidth = 1.75
    ctx.stroke()

    // baseline axis
    ctx.strokeStyle = '#1c2540'
    ctx.beginPath()
    ctx.moveTo(padX, baseline)
    ctx.lineTo(padX + plotW, baseline)
    ctx.stroke()

    // live stats
    const dx = solver.dx
    let reflected = 0
    let transmitted = 0
    let inside = 0
    const rightEdge = bw / 2
    const leftEdge = -bw / 2
    for (let i = 0; i < N; i++) {
      const x = solver.x[i]
      if (x < leftEdge) reflected += prob[i]
      else if (x > rightEdge) transmitted += prob[i]
      else inside += prob[i]
    }
    reflected *= dx
    transmitted *= dx
    inside *= dx

    if (statsRef.current) {
      statsRef.current.innerHTML = `
        <div class="flex justify-between"><span class="text-slate-400">Left of barrier</span><span class="font-mono text-accent2">${(reflected * 100).toFixed(1)}%</span></div>
        <div class="flex justify-between"><span class="text-slate-400">In barrier</span><span class="font-mono text-slate-300">${(inside * 100).toFixed(1)}%</span></div>
        <div class="flex justify-between"><span class="text-slate-400">Right of barrier</span><span class="font-mono text-accent">${(transmitted * 100).toFixed(1)}%</span></div>
      `
    }
  }

  const handleReset = () => {
    const solver = solverRef.current
    if (solver) resetPacket(solver, k0)
  }

  return (
    <SimLayout
      slug="tunneling"
      noteSlug="tunneling"
      controls={
        <div className="flex flex-col gap-6">
          <Slider label="Wave packet energy E" value={(k0 * k0) / 2} min={0.1} max={4} step={0.05} onChange={(e) => setK0(Math.sqrt(2 * e))} />
          <Slider label="Barrier height V₀" value={V0} min={0} max={5} step={0.05} onChange={setV0} />
          <Slider label="Barrier width" value={barrierWidth} min={0.3} max={6} step={0.1} onChange={setBarrierWidth} />
          <Slider label="Simulation speed" value={speed} min={0.2} max={2.5} step={0.05} onChange={setSpeed} />

          <div className="flex gap-2">
            <Button onClick={() => setPlaying((p) => !p)}>{playing ? 'Pause' : 'Play'}</Button>
            <Button variant="ghost" onClick={handleReset}>
              Fire packet
            </Button>
          </div>

          <Panel className="text-xs">
            <p className="mb-2 font-semibold text-slate-300">Live probability</p>
            <div ref={statsRef} className="flex flex-col gap-1" />
          </Panel>

          <Panel className="text-xs leading-relaxed text-slate-400">
            <p>
              Set <TeX>{'E < V_0'}</TeX> for classic tunneling through a classically forbidden
              region. Try <TeX>{'E > V_0'}</TeX> to see quantum reflection — a wave can bounce off a
              barrier even when a classical particle would sail right over it.
            </p>
          </Panel>
        </div>
      }
    >
      <canvas ref={canvasRef} className="h-[480px] w-full" />
    </SimLayout>
  )
}
