import { Link, useParams } from 'react-router-dom'
import ImagePlaceholder from '../components/ui/ImagePlaceholder'
import { projects } from '../data/projects'

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-start justify-center px-6 pt-20">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
          Progetto non trovato
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold">
          Questa pagina non esiste
        </h1>
        <Link
          to="/progetti"
          className="mt-6 font-semibold text-brand hover:underline"
        >
          Torna ai progetti
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-5xl px-6 pb-28 pt-32">
      <Link
        to="/progetti"
        className="inline-flex items-center gap-2 font-semibold text-brand transition hover:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        <span aria-hidden="true">←</span> Tutti i progetti
      </Link>

      <div className="mt-8">
        <ImagePlaceholder
          label={`Immagine progetto: ${project.title}`}
          src={project.imageSrc}
          width={1200}
          height={675}
          className="aspect-[16/9] rounded-3xl"
        />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <article>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Dettaglio progetto
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-wide sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-700">
            {project.description}
          </p>
          {project.result && (
            <div className="mt-8 rounded-2xl border border-brand/15 bg-white/60 p-6 backdrop-blur">
              <h2 className="font-display text-xl font-semibold text-brand">
                Risultato
              </h2>
              <p className="mt-2 text-slate-700">{project.result}</p>
            </div>
          )}
        </article>

        <aside className="h-fit rounded-3xl border border-slate-900/10 bg-white/65 p-6 backdrop-blur">
          <h2 className="font-display text-xl font-semibold">Tecnologie</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-amber-800/10 px-3 py-1 text-sm text-amber-900"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col items-start gap-3 text-sm font-semibold">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand hover:underline"
              >
                Apri la demo ↗
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-700 hover:underline"
              >
                Vedi il codice ↗
              </a>
            )}
            {!project.demo && !project.repo && (
              <p className="text-slate-500">Link in arrivo</p>
            )}
          </div>
        </aside>
      </div>
    </section>
  )
}
