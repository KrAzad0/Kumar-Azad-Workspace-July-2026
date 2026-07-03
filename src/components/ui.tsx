import { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h1>
      {description && <p className="mt-3 text-base leading-relaxed text-slate-400">{description}</p>}
    </div>
  )
}

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-edge/70 bg-panel/60 p-5 backdrop-blur-sm ${className}`}>
      {children}
    </div>
  )
}

export function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
  unit,
  disabled,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  format?: (v: number) => string
  unit?: string
  disabled?: boolean
}) {
  return (
    <label className={`block ${disabled ? 'opacity-40' : ''}`}>
      <div className="mb-1.5 flex items-baseline justify-between text-sm">
        <span className="font-medium text-slate-300">{label}</span>
        <span className="font-mono text-accent">
          {format ? format(value) : value.toFixed(2)}
          {unit ?? ''}
        </span>
      </div>
      <input
        type="range"
        className="slider"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </label>
  )
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  disabled,
}: {
  children: ReactNode
  onClick: () => void
  variant?: 'primary' | 'ghost'
  disabled?: boolean
}) {
  const base = 'rounded-full px-4 py-1.5 text-sm font-semibold transition-colors disabled:opacity-40'
  const styles =
    variant === 'primary'
      ? 'bg-accent text-void hover:bg-white'
      : 'border border-edge text-slate-200 hover:border-accent/60 hover:text-accent'
  return (
    <button onClick={onClick} disabled={disabled} className={`${base} ${styles}`}>
      {children}
    </button>
  )
}

export function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: { value: string; label: string }[]
  onChange: (v: string) => void
}) {
  return (
    <label className="block">
      <div className="mb-1.5 text-sm font-medium text-slate-300">{label}</div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-edge bg-panel px-3 py-1.5 text-sm text-slate-200 outline-none focus:border-accent/60"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  )
}

export function CardLink({
  to,
  eyebrow,
  title,
  description,
  accentClass = 'from-accent/20 to-accent2/20',
}: {
  to: string
  eyebrow: string
  title: string
  description: string
  accentClass?: string
}) {
  return (
    <Link
      to={to}
      className="group relative overflow-hidden rounded-2xl border border-edge/70 bg-panel/60 p-6 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_0_30px_-10px_rgba(125,211,252,0.35)]"
    >
      <div
        className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${accentClass} opacity-40 blur-2xl transition-opacity group-hover:opacity-70`}
      />
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-accent">{eyebrow}</p>
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent opacity-80 transition-opacity group-hover:opacity-100">
        Open →
      </span>
    </Link>
  )
}
