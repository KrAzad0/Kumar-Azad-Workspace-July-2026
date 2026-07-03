import { useRef, useState } from 'react'
import SimLayout from '../../components/SimLayout'
import { Button, Panel, Slider } from '../../components/ui'
import { TeX } from '../../components/Math'
import { useAnimationFrame } from '../../hooks/useAnimationFrame'
import { useResizeCanvas } from '../../hooks/useCanvas'
import { harmonicOscillatorPsi } from '../../physics/special'

const N_GRID = 420
const X_RANGE = 7

type Mode = 'stationary' | 'coherent'

export default function HarmonicOscillatorSim() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { width, height } = useResizeCanvas(canvasRef)
  const [mode, setMode] = useState<Mode>('coherent')
  const [n, setN] = useState(2)
  const [x0, setX0] = useState(2.5)
  const [speed, setSpeed] = useState(0.7)
  const [playing, setPlaying] = useState(true)
  const tRef = useRef(0)

  useAnimationFrame((dt) => {
    if (playing) tRef.current += dt * speed
    draw()
  }, true)

  function draw() {
    const canvas = canvasRef.current
    if (!canvas || width === 0) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, width, height)

    const padX = 24
    const plotW = width - padX * 2
    const upperY0 = 20
    const upperH = height * 0.48
    const lowerY0 = upperY0 + upperH + 22
    const lowerH = height - lowerY0 - 32

    const t = tRef.current
    const re = new Float64Array(N_GRID)
    const im = new Float64Array(N_GRID)
    const prob = new Float64Array(N_GRID)
    const xs = new Float64Array(N_GRID)
    let maxAmp = 1e-9
    let maxProb = 1e-9

    if (mode === 'stationary') {
      const E = n + 0.5
      for (let i = 0; i < N_GRID; i++) {
        const x = -X_RANGE + (i / (N_GRID - 1)) * 2 * X_RANGE
        xs[i] = x
        const psi = harmonicOscillatorPsi(n, x)
        const phase = -E * t
        re[i] = psi * Math.cos(phase)
        im[i] = psi * Math.sin(phase)
        prob[i] = psi * psi
        maxAmp = Math.max(maxAmp, Math.abs(psi))
        maxProb = Math.max(maxProb, prob[i])
      }
    } else {
      const xc = x0 * Math.cos(t)
      const pc = -x0 * Math.sin(t)
      const globalPhase = -t / 2 - (xc * pc) / 2
      const norm = Math.pow(Math.PI, -0.25)
      for (let i = 0; i < N_GRID; i++) {
        const x = -X_RANGE + (i / (N_GRID - 1)) * 2 * X_RANGE
        xs[i] = x
        const envelope = norm * Math.exp(-0.5 * (x - xc) ** 2)
        const phase = pc * x + globalPhase
        re[i] = envelope * Math.cos(phase)
        im[i] = envelope * Math.sin(phase)
        prob[i] = envelope * envelope
        maxAmp = Math.max(maxAmp, envelope)
        maxProb = Math.max(maxProb, prob[i])
      }
    }

    const xToPx = (i: number) => padX + (i / (N_GRID - 1)) * plotW

    // potential parabola (reference), scaled into upper panel
    ctx.beginPath()
    const midY = upperY0 + upperH / 2
    const potScale = (upperH / 2 - 4) / (0.5 * X_RANGE * X_RANGE)
    for (let i = 0; i < N_GRID; i++) {
      const x = xs[i]
      const v = 0.5 * x * x
      const py = midY + upperH / 2 - v * potScale
      if (i === 0) ctx.moveTo(xToPx(i), py)
      else ctx.lineTo(xToPx(i), py)
    }
    ctx.strokeStyle = 'rgba(148,163,184,0.35)'
    ctx.lineWidth = 1.5
    ctx.stroke()

    ctx.setLineDash([4, 4])
    ctx.strokeStyle = '#334066'
    ctx.beginPath()
    ctx.moveTo(padX, midY)
    ctx.lineTo(padX + plotW, midY)
    ctx.stroke()
    ctx.setLineDash([])

    const drawCurve = (arr: Float64Array, scale: number, baseY: number, color: string) => {
      ctx.beginPath()
      for (let i = 0; i < N_GRID; i++) {
        const px = xToPx(i)
        const py = baseY - (arr[i] / scale) * (upperH / 2 - 6)
        if (i === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      }
      ctx.strokeStyle = color
      ctx.lineWidth = 2
      ctx.stroke()
    }
    drawCurve(im, maxAmp, midY, 'rgba(192,132,252,0.85)')
    drawCurve(re, maxAmp, midY, 'rgba(125,211,252,0.95)')

    ctx.font = '11px Inter, sans-serif'
    ctx.fillStyle = '#7dd3fc'
    ctx.fillText('Re(Ψ)', padX + 4, upperY0 + 12)
    ctx.fillStyle = '#c084fc'
    ctx.fillText('Im(Ψ)', padX + 4, upperY0 + 26)

    const baseline = lowerY0 + lowerH
    ctx.beginPath()
    ctx.moveTo(padX, baseline)
    for (let i = 0; i < N_GRID; i++) {
      const px = xToPx(i)
      const py = baseline - (prob[i] / maxProb) * lowerH
      ctx.lineTo(px, py)
    }
    ctx.lineTo(padX + plotW, baseline)
    ctx.closePath()
    const grad = ctx.createLinearGradient(0, lowerY0, 0, baseline)
    grad.addColorStop(0, 'rgba(244,114,182,0.55)')
    grad.addColorStop(1, 'rgba(244,114,182,0.05)')
    ctx.fillStyle = grad
    ctx.fill()
    ctx.strokeStyle = 'rgba(244,114,182,0.9)'
    ctx.lineWidth = 2
    ctx.stroke()

    ctx.fillStyle = '#f472b6'
    ctx.fillText('|Ψ(x,t)|²', padX + 4, lowerY0 + 12)

    if (mode === 'coherent') {
      // classical particle marker
      const xc = x0 * Math.cos(t)
      const px = padX + ((xc + X_RANGE) / (2 * X_RANGE)) * plotW
      ctx.beginPath()
      ctx.arc(px, baseline + 14, 4, 0, 2 * Math.PI)
      ctx.fillStyle = '#f472b6'
      ctx.fill()
      ctx.fillStyle = '#64748b'
      ctx.fillText('classical x(t) = x₀cos(ωt)', px - 60, baseline + 30)
    }
  }

  return (
    <SimLayout
      slug="harmonic-oscillator"
      noteSlug="harmonic-oscillator"
      controls={
        <div className="flex flex-col gap-6">
          <div className="flex gap-2">
            <Button variant={mode === 'coherent' ? 'primary' : 'ghost'} onClick={() => setMode('coherent')}>
              Coherent state
            </Button>
            <Button variant={mode === 'stationary' ? 'primary' : 'ghost'} onClick={() => setMode('stationary')}>
              Eigenstate
            </Button>
          </div>

          {mode === 'stationary' ? (
            <Slider label="Quantum number n" value={n} min={0} max={8} step={1} onChange={(v) => setN(Math.round(v))} />
          ) : (
            <Slider label="Displacement x₀" value={x0} min={0.5} max={4} step={0.1} onChange={setX0} />
          )}

          <Slider label="Animation speed" value={speed} min={0} max={2} step={0.05} onChange={setSpeed} />

          <div className="flex gap-2">
            <Button onClick={() => setPlaying((p) => !p)}>{playing ? 'Pause' : 'Play'}</Button>
            <Button variant="ghost" onClick={() => (tRef.current = 0)}>
              Reset time
            </Button>
          </div>

          <Panel className="text-xs leading-relaxed text-slate-400">
            {mode === 'stationary' ? (
              <>
                <TeX>{'E_n = \\hbar\\omega(n + 1/2)'}</TeX>
                <p className="mt-2">
                  A single eigenstate is stationary: <TeX>{'|\\Psi|^2'}</TeX> never moves, only its
                  complex phase spins.
                </p>
              </>
            ) : (
              <>
                <TeX>{'|\\alpha\\rangle = \\sum_n c_n\\,|n\\rangle'}</TeX>
                <p className="mt-2">
                  A coherent state is a minimum-uncertainty Gaussian that oscillates exactly like a
                  classical mass on a spring — the quantum-classical correspondence made visible.
                </p>
              </>
            )}
          </Panel>
        </div>
      }
    >
      <canvas ref={canvasRef} className="h-[480px] w-full" />
    </SimLayout>
  )
}
