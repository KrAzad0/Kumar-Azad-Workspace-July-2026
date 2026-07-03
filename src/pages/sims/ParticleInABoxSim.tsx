import { useRef, useState } from 'react'
import SimLayout from '../../components/SimLayout'
import { Button, Panel, Slider } from '../../components/ui'
import { TeX } from '../../components/Math'
import { useAnimationFrame } from '../../hooks/useAnimationFrame'
import { useResizeCanvas } from '../../hooks/useCanvas'

const N_GRID = 400
const MAX_N = 6

export default function ParticleInABoxSim() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { width, height } = useResizeCanvas(canvasRef)
  const [nSet, setNSet] = useState<number[]>([1, 2])
  const [L, setL] = useState(1.5)
  const [speed, setSpeed] = useState(0.6)
  const [playing, setPlaying] = useState(true)
  const tRef = useRef(0)

  const toggleN = (n: number) => {
    setNSet((prev) => {
      if (prev.includes(n)) {
        if (prev.length === 1) return prev
        return prev.filter((x) => x !== n)
      }
      return [...prev, n].sort((a, b) => a - b)
    })
  }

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
    const upperH = height * 0.5
    const lowerY0 = upperY0 + upperH + 20
    const lowerH = height - lowerY0 - 30

    const t = tRef.current
    const coeff = 1 / Math.sqrt(nSet.length)
    const re = new Float64Array(N_GRID)
    const im = new Float64Array(N_GRID)
    const prob = new Float64Array(N_GRID)
    let maxAmp = 1e-9
    let maxProb = 1e-9

    for (let i = 0; i < N_GRID; i++) {
      const x = (i / (N_GRID - 1)) * L
      let sre = 0
      let sim = 0
      for (const n of nSet) {
        const psiN = Math.sqrt(2 / L) * Math.sin((n * Math.PI * x) / L)
        const E = (n * n * Math.PI * Math.PI) / (2 * L * L)
        const phase = -E * t
        sre += coeff * psiN * Math.cos(phase)
        sim += coeff * psiN * Math.sin(phase)
      }
      re[i] = sre
      im[i] = sim
      prob[i] = sre * sre + sim * sim
      maxAmp = Math.max(maxAmp, Math.abs(sre), Math.abs(sim))
      maxProb = Math.max(maxProb, prob[i])
    }

    const xToPx = (i: number) => padX + (i / (N_GRID - 1)) * plotW

    // walls
    ctx.strokeStyle = '#2a3660'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(padX, upperY0 - 6)
    ctx.lineTo(padX, lowerY0 + lowerH + 6)
    ctx.moveTo(padX + plotW, upperY0 - 6)
    ctx.lineTo(padX + plotW, lowerY0 + lowerH + 6)
    ctx.stroke()

    // upper panel: Re / Im
    const midY = upperY0 + upperH / 2
    ctx.strokeStyle = '#334066'
    ctx.setLineDash([4, 4])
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

    // lower panel: probability density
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

    ctx.fillStyle = '#64748b'
    ctx.fillText('x = 0', padX - 4, baseline + 18)
    ctx.fillText('x = L', padX + plotW - 18, baseline + 18)
  }

  return (
    <SimLayout
      slug="particle-in-a-box"
      noteSlug="particle-in-a-box"
      controls={
        <div className="flex flex-col gap-6">
          <div>
            <p className="mb-2 text-sm font-medium text-slate-300">
              Superposition states <span className="text-slate-500">(tap to toggle)</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: MAX_N }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => toggleN(n)}
                  className={`h-9 w-9 rounded-lg text-sm font-mono font-semibold transition-colors ${
                    nSet.includes(n)
                      ? 'bg-accent text-void'
                      : 'border border-edge text-slate-400 hover:border-accent/50 hover:text-accent'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <Slider label="Box length L" value={L} min={0.8} max={3} step={0.05} onChange={setL} unit=" (ħ=m=1)" />
          <Slider label="Animation speed" value={speed} min={0} max={2} step={0.05} onChange={setSpeed} />

          <div className="flex gap-2">
            <Button onClick={() => setPlaying((p) => !p)}>{playing ? 'Pause' : 'Play'}</Button>
            <Button variant="ghost" onClick={() => (tRef.current = 0)}>
              Reset time
            </Button>
          </div>

          <Panel className="text-xs leading-relaxed text-slate-400">
            <TeX>{'\\psi_n(x) = \\sqrt{2/L}\\,\\sin(n\\pi x/L)'}</TeX>
            <br />
            <TeX>{'E_n = n^2\\pi^2\\hbar^2 / 2mL^2'}</TeX>
            <p className="mt-2">
              Selecting more than one <TeX>n</TeX> creates a non-stationary superposition — watch{' '}
              <TeX>{'|\\Psi|^2'}</TeX> slosh back and forth at the beat frequency{' '}
              <TeX>{'(E_m - E_n)/\\hbar'}</TeX>.
            </p>
          </Panel>
        </div>
      }
    >
      <canvas ref={canvasRef} className="h-[480px] w-full" />
    </SimLayout>
  )
}
