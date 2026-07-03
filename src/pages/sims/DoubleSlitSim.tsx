import { useEffect, useRef, useState } from 'react'
import SimLayout from '../../components/SimLayout'
import { Button, Panel, Slider } from '../../components/ui'
import { TeX } from '../../components/Math'
import { useAnimationFrame } from '../../hooks/useAnimationFrame'
import { useResizeCanvas } from '../../hooks/useCanvas'

const CDF_STEPS = 800

export default function DoubleSlitSim() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { width, height } = useResizeCanvas(canvasRef)

  const [d, setD] = useState(3)
  const [a, setA] = useState(1)
  const [singleSlit, setSingleSlit] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [playing, setPlaying] = useState(true)
  const [count, setCount] = useState(0)

  const cdfRef = useRef<Float64Array>(new Float64Array(CDF_STEPS + 1))
  const layoutRef = useRef({ topH: 0, curveY0: 0, curveH: 0, plotW: 0, padX: 0 })
  const needsStaticRedraw = useRef(true)
  const countRef = useRef(0)

  const intensity = (xNorm: number) => {
    const phiA = a * 3 * xNorm
    const sinc = phiA === 0 ? 1 : Math.sin(phiA) / phiA
    const envelope = sinc * sinc
    if (singleSlit) return envelope
    const phiD = d * 3 * xNorm
    return Math.cos(phiD) ** 2 * envelope
  }

  // rebuild cumulative distribution whenever pattern params change
  useEffect(() => {
    const cdf = cdfRef.current
    let sum = 0
    const vals = new Float64Array(CDF_STEPS + 1)
    for (let i = 0; i <= CDF_STEPS; i++) {
      const xNorm = -1 + (2 * i) / CDF_STEPS
      vals[i] = intensity(xNorm)
      sum += vals[i]
    }
    let running = 0
    for (let i = 0; i <= CDF_STEPS; i++) {
      running += vals[i]
      cdf[i] = running / sum
    }
    needsStaticRedraw.current = true
    countRef.current = 0
    setCount(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [d, a, singleSlit, width, height])

  const sampleX = (): number => {
    const cdf = cdfRef.current
    const r = Math.random()
    let lo = 0
    let hi = CDF_STEPS
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (cdf[mid] < r) lo = mid + 1
      else hi = mid
    }
    return -1 + (2 * lo) / CDF_STEPS
  }

  function drawStatic() {
    const canvas = canvasRef.current
    if (!canvas || width === 0) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, width, height)

    const padX = 20
    const plotW = width - padX * 2
    const topH = height * 0.68
    const curveY0 = topH + 14
    const curveH = height - curveY0 - 24
    layoutRef.current = { topH, curveY0, curveH, plotW, padX }

    // slit schematic
    ctx.strokeStyle = '#334066'
    ctx.setLineDash([3, 3])
    ctx.beginPath()
    ctx.moveTo(padX, 0)
    ctx.lineTo(padX, topH)
    ctx.stroke()
    ctx.setLineDash([])

    // intensity curve
    ctx.beginPath()
    for (let i = 0; i <= CDF_STEPS; i++) {
      const xNorm = -1 + (2 * i) / CDF_STEPS
      const val = intensity(xNorm)
      const px = padX + ((xNorm + 1) / 2) * plotW
      const py = curveY0 + curveH - val * curveH
      if (i === 0) ctx.moveTo(px, py)
      else ctx.lineTo(px, py)
    }
    ctx.strokeStyle = 'rgba(125,211,252,0.9)'
    ctx.lineWidth = 1.75
    ctx.stroke()
    ctx.fillStyle = '#64748b'
    ctx.font = '11px Inter, sans-serif'
    ctx.fillText(singleSlit ? 'Single-slit diffraction pattern I(x)' : 'Double-slit interference pattern I(x)', padX, curveY0 - 2)
  }

  useEffect(() => {
    drawStatic()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [d, a, singleSlit, width, height])

  useAnimationFrame((dt) => {
    if (needsStaticRedraw.current) {
      drawStatic()
      needsStaticRedraw.current = false
    }
    if (!playing) return
    const canvas = canvasRef.current
    if (!canvas || width === 0) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const { topH, plotW, padX } = layoutRef.current
    const newDots = Math.max(1, Math.round(speed * 90 * dt))
    for (let n = 0; n < newDots; n++) {
      const xNorm = sampleX()
      const px = padX + ((xNorm + 1) / 2) * plotW
      const py = 8 + Math.random() * (topH - 16)
      ctx.beginPath()
      ctx.arc(px, py, 1.1, 0, 2 * Math.PI)
      ctx.fillStyle = 'rgba(125,211,252,0.75)'
      ctx.fill()
    }
    countRef.current += newDots
    if (countRef.current % 40 < newDots) setCount(countRef.current)
  }, true)

  return (
    <SimLayout
      slug="double-slit"
      noteSlug="wave-particle-duality"
      controls={
        <div className="flex flex-col gap-6">
          <Slider label="Slit separation d" value={d} min={1} max={6} step={0.1} onChange={setD} disabled={singleSlit} />
          <Slider label="Slit width a" value={a} min={0.3} max={2} step={0.05} onChange={setA} />
          <Slider label="Detection rate" value={speed} min={0.2} max={4} step={0.1} onChange={setSpeed} />

          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={singleSlit}
              onChange={(e) => setSingleSlit(e.target.checked)}
              className="h-4 w-4 rounded border-edge accent-[#7dd3fc]"
            />
            Close one slit (single-slit diffraction only)
          </label>

          <div className="flex gap-2">
            <Button onClick={() => setPlaying((p) => !p)}>{playing ? 'Pause' : 'Play'}</Button>
            <Button
              variant="ghost"
              onClick={() => {
                needsStaticRedraw.current = true
                countRef.current = 0
                setCount(0)
              }}
            >
              Clear screen
            </Button>
          </div>

          <Panel className="text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Particles detected</span>
              <span className="font-mono text-accent">{count.toLocaleString()}</span>
            </div>
          </Panel>

          <Panel className="text-xs leading-relaxed text-slate-400">
            <TeX>{'I(x) \\propto \\cos^2\\!\\Big(\\tfrac{\\pi d x}{\\lambda L}\\Big)\\,\\mathrm{sinc}^2\\!\\Big(\\tfrac{\\pi a x}{\\lambda L}\\Big)'}</TeX>
            <p className="mt-2">
              Each dot is one detection event, placed randomly according to this probability
              density — exactly as if a single particle went through both slits at once. Close a
              slit and the fringes vanish, leaving plain diffraction.
            </p>
          </Panel>
        </div>
      }
    >
      <canvas ref={canvasRef} className="h-[480px] w-full" />
    </SimLayout>
  )
}
