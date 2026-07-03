import { useRef, useState } from 'react'
import SimLayout from '../../components/SimLayout'
import { Panel, Slider } from '../../components/ui'
import { TeX } from '../../components/Math'
import { useAnimationFrame } from '../../hooks/useAnimationFrame'
import { useResizeCanvas } from '../../hooks/useCanvas'

const N_GRID = 300

export default function UncertaintySim() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { width, height } = useResizeCanvas(canvasRef)
  const [sigma, setSigma] = useState(1.2)
  const [chirp, setChirp] = useState(0)

  const deltaX = sigma
  const deltaP = Math.sqrt(1 / (4 * sigma * sigma) + 4 * sigma * sigma * chirp * chirp)
  const product = deltaX * deltaP

  useAnimationFrame(() => draw(), true)

  function gaussian(x: number, std: number) {
    return Math.exp(-(x * x) / (2 * std * std)) / (Math.sqrt(2 * Math.PI) * std)
  }

  function drawPanel(
    ctx: CanvasRenderingContext2D,
    y0: number,
    h: number,
    plotW: number,
    padX: number,
    range: number,
    std: number,
    markStd: number,
    color: string,
    label: string,
  ) {
    const baseline = y0 + h
    let maxVal = gaussian(0, std)
    ctx.beginPath()
    for (let i = 0; i < N_GRID; i++) {
      const u = -range + (i / (N_GRID - 1)) * 2 * range
      const val = gaussian(u, std)
      const px = padX + ((u + range) / (2 * range)) * plotW
      const py = baseline - (val / maxVal) * (h - 8)
      if (i === 0) ctx.moveTo(px, py)
      else ctx.lineTo(px, py)
    }
    ctx.strokeStyle = color
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.lineTo(padX + plotW, baseline)
    ctx.lineTo(padX, baseline)
    ctx.closePath()
    ctx.globalAlpha = 0.15
    ctx.fillStyle = color
    ctx.fill()
    ctx.globalAlpha = 1

    // +/- 1 std markers
    const stdPx = (markStd / (2 * range)) * plotW
    const midPx = padX + plotW / 2
    ctx.strokeStyle = 'rgba(148,163,184,0.4)'
    ctx.setLineDash([3, 3])
    ctx.beginPath()
    ctx.moveTo(midPx - stdPx, y0)
    ctx.lineTo(midPx - stdPx, baseline)
    ctx.moveTo(midPx + stdPx, y0)
    ctx.lineTo(midPx + stdPx, baseline)
    ctx.stroke()
    ctx.setLineDash([])

    ctx.font = '11px Inter, sans-serif'
    ctx.fillStyle = color
    ctx.fillText(label, padX + 4, y0 + 14)
  }

  function draw() {
    const canvas = canvasRef.current
    if (!canvas || width === 0) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, width, height)

    const padX = 20
    const plotW = width - padX * 2
    const gap = 30
    const panelH = (height - gap - 20) / 2

    drawPanel(ctx, 10, panelH, plotW, padX, Math.max(6, deltaX * 4), deltaX, deltaX, '#7dd3fc', 'Position |ψ(x)|²  (Δx = σ)')
    drawPanel(
      ctx,
      10 + panelH + gap,
      panelH,
      plotW,
      padX,
      Math.max(2, deltaP * 4),
      deltaP,
      deltaP,
      '#f472b6',
      'Momentum |φ(p)|²  (Δp)',
    )
  }

  return (
    <SimLayout
      slug="uncertainty"
      noteSlug="uncertainty"
      controls={
        <div className="flex flex-col gap-6">
          <Slider label="Position width σ (Δx)" value={sigma} min={0.3} max={3} step={0.02} onChange={setSigma} />
          <Slider label="Chirp (phase curvature)" value={chirp} min={0} max={0.3} step={0.005} onChange={setChirp} />

          <Panel className="text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Δx</span>
              <span className="font-mono text-accent">{deltaX.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Δp</span>
              <span className="font-mono text-accent3">{deltaP.toFixed(3)}</span>
            </div>
            <div className="mt-1 flex justify-between border-t border-edge pt-1">
              <span className="text-slate-400">Δx · Δp</span>
              <span className={`font-mono ${product < 0.505 ? 'text-emerald-400' : 'text-amber-400'}`}>
                {product.toFixed(3)}
              </span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>ħ/2 bound</span>
              <span className="font-mono">0.500</span>
            </div>
          </Panel>

          <Panel className="text-xs leading-relaxed text-slate-400">
            <TeX>{'\\Delta x\\,\\Delta p \\geq \\hbar/2'}</TeX>
            <p className="mt-2">
              At zero chirp this Gaussian saturates the bound exactly. Adding phase curvature
              (chirp) leaves the position distribution untouched but spreads the momentum
              distribution — the product only ever grows, never shrinks below <TeX>{'\\hbar/2'}</TeX>.
            </p>
          </Panel>
        </div>
      }
    >
      <canvas ref={canvasRef} className="h-[480px] w-full" />
    </SimLayout>
  )
}
