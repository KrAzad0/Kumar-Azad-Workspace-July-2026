import { notes } from '../../content/catalog'
import { CardLink, PageHeader } from '../../components/ui'

export default function NotesIndex() {
  return (
    <div>
      <PageHeader
        eyebrow="Theory"
        title="Lecture Notes"
        description="A self-contained walk through non-relativistic quantum mechanics, from the wavefunction to the hydrogen atom. Each note links to a matching interactive simulation."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {notes.map((n) => (
          <CardLink key={n.slug} to={`/notes/${n.slug}`} eyebrow={n.eyebrow} title={n.title} description={n.description} />
        ))}
      </div>
    </div>
  )
}
