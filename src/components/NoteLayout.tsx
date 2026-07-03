import { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { notes } from '../content/catalog'

export default function NoteLayout({
  slug,
  simSlug,
  children,
}: {
  slug: string
  simSlug?: string
  children: ReactNode
}) {
  const idx = notes.findIndex((n) => n.slug === slug)
  const entry = notes[idx]
  const prev = idx > 0 ? notes[idx - 1] : null
  const next = idx < notes.length - 1 ? notes[idx + 1] : null

  return (
    <div className="mx-auto max-w-3xl">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{entry.eyebrow}</p>
      <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{entry.title}</h1>

      {simSlug && (
        <Link
          to={`/simulations/${simSlug}`}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent transition-colors hover:bg-accent/20"
        >
          ▶ Try the matching simulation
        </Link>
      )}

      <div className="prose-note mt-8">{children}</div>

      <div className="mt-14 flex flex-col gap-3 border-t border-edge/70 pt-6 sm:flex-row sm:justify-between">
        {prev ? (
          <Link to={`/notes/${prev.slug}`} className="text-sm text-slate-400 hover:text-accent">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/notes/${next.slug}`} className="text-sm text-slate-400 hover:text-accent sm:text-right">
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  )
}
