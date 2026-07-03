import { sims } from '../../content/catalog'
import { CardLink, PageHeader } from '../../components/ui'

export default function SimulationsIndex() {
  return (
    <div>
      <PageHeader
        eyebrow="Interactive"
        title="Simulations"
        description="Every simulation here runs real numerics in your browser — finite-difference solvers, Hermite/Laguerre expansions, and analytic wave superpositions — not canned animations."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sims.map((s) => (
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
    </div>
  )
}
