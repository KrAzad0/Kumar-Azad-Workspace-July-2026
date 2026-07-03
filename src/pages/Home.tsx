import { Link } from 'react-router-dom'
import { notes, sims } from '../content/catalog'
import { CardLink } from '../components/ui'
import { TeX } from '../components/Math'

export default function Home() {
  return (
    <div>
      <section className="mb-16 text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          Theory + Live Numerics, In Your Browser
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Feel the math of the quantum world, not just read it.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
          Seven lecture notes covering the core of non-relativistic quantum mechanics, paired with
          six real-time simulations that solve the Schrödinger equation numerically —{' '}
          <TeX>{'i\\hbar \\,\\partial_t \\psi = \\hat H \\psi'}</TeX> — right on the page.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/notes"
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-void transition-colors hover:bg-white"
          >
            Start with the theory
          </Link>
          <Link
            to="/simulations"
            className="rounded-full border border-edge px-6 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-accent/60 hover:text-accent"
          >
            Jump into a simulation
          </Link>
        </div>
      </section>

      <section className="mb-16">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-xl font-bold text-white">Lecture Notes</h2>
          <Link to="/notes" className="text-sm font-semibold text-accent hover:text-white">
            View all →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {notes.slice(0, 3).map((n) => (
            <CardLink
              key={n.slug}
              to={`/notes/${n.slug}`}
              eyebrow={n.eyebrow}
              title={n.title}
              description={n.description}
            />
          ))}
        </div>
      </section>

      <section className="mb-8">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-xl font-bold text-white">Simulations</h2>
          <Link to="/simulations" className="text-sm font-semibold text-accent hover:text-white">
            View all →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sims.slice(0, 3).map((s) => (
            <CardLink
              key={s.slug}
              to={`/simulations/${s.slug}`}
              eyebrow={s.eyebrow}
              title={s.title}
              description={s.description}
              accentClass="from-accent2/20 to-accent3/20"
            />
          ))}
        </div>
      </section>
    </div>
  )
}
