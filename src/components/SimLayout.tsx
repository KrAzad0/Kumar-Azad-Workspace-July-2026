import { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { sims } from '../content/catalog'

export default function SimLayout({
  slug,
  noteSlug,
  controls,
  children,
  footer,
}: {
  slug: string
  noteSlug?: string
  controls: ReactNode
  children: ReactNode
  footer?: ReactNode
}) {
  const entry = sims.find((s) => s.slug === slug)!

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{entry.eyebrow}</p>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{entry.title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">{entry.description}</p>
        </div>
        {noteSlug && (
          <Link
            to={`/notes/${noteSlug}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-edge px-4 py-1.5 text-sm font-semibold text-slate-300 transition-colors hover:border-accent/60 hover:text-accent"
          >
            📖 Read the theory
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border border-edge/70 bg-panel/60 p-3 sm:p-4">{children}</div>
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-edge/70 bg-panel/60 p-5">{controls}</div>
        </div>
      </div>

      {footer && <div className="mt-6">{footer}</div>}
    </div>
  )
}
