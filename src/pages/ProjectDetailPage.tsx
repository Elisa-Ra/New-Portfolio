import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'

function ProjectGallery({ title, images }: { title: string; images: string[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = images[activeIndex]

  if (!activeImage) return null

  const selectPrevious = () => {
    setActiveIndex((index) => (index - 1 + images.length) % images.length)
  }
  const selectNext = () => {
    setActiveIndex((index) => (index + 1) % images.length)
  }

  return (
    <div>
      <div className="aspect-[16/9] overflow-hidden rounded-3xl border border-brand/20 bg-white/60 shadow-sm">
        <img
          key={activeImage}
          src={activeImage}
          alt={`${title} - immagine ${activeIndex + 1}`}
          width={1600}
          height={900}
          className="h-full w-full object-cover"
        />
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={selectPrevious}
            aria-label="Immagine precedente"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand/20 bg-white/70 text-brand transition hover:bg-brand/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <span aria-hidden="true">←</span>
          </button>
          <div className="min-w-0 flex-1 overflow-x-auto py-1">
            <div className="flex w-max min-w-full justify-center gap-2">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Mostra immagine ${index + 1} di ${title}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    index === activeIndex
                      ? 'border-brand'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={selectNext}
            aria-label="Immagine successiva"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand/20 bg-white/70 text-brand transition hover:bg-brand/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  )
}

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

  const projectImages = project.gallery?.length
    ? project.gallery
    : project.imageSrc
      ? [project.imageSrc]
      : []

  return (
    <section className="mx-auto max-w-5xl px-6 pb-28 pt-32">
      <Link
        to="/progetti"
        className="inline-flex items-center gap-2 font-semibold text-brand transition hover:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        <span aria-hidden="true">←</span> Tutti i progetti
      </Link>

      <header className="mt-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
          Dettaglio progetto
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-wide sm:text-5xl">
          {project.title}
        </h1>
      </header>

      <div
        className={`mt-8 grid items-start gap-8 ${
          projectImages.length
            ? 'lg:grid-cols-[minmax(0,1.3fr)_minmax(15rem,0.7fr)]'
            : ''
        }`}
      >
        {projectImages.length > 0 && (
          <ProjectGallery title={project.title} images={projectImages} />
        )}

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

      <article className="mt-10">
        {project.result && (
          <div className="rounded-2xl border border-brand/15 bg-white/60 p-6 backdrop-blur">
            <h2 className="font-display text-xl font-semibold text-brand">
              Descrizione
            </h2>
            <p className="mt-2 text-slate-700">{project.result}</p>
          </div>
        )}
      </article>
    </section>
  )
}
