import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import Section from '../ui/Section'
import Reveal from '../ui/Reveal'
import ImagePlaceholder from '../ui/ImagePlaceholder'
import { projects } from '../../data/projects'

export default function Projects() {
  return (
    <Section id="projects" title="Progetti" level={1}>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal
            key={p.title}
            delay={i * 0.1}
            className={i === 0 ? 'h-full md:col-span-2' : 'h-full'}
          >
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="group relative h-full overflow-hidden rounded-3xl border border-slate-900/10 bg-white/60 p-5 backdrop-blur transition-colors hover:border-brand/40 sm:p-7"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-linear-to-br from-brand to-rose-500 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20" />
              <Link
                to={`/progetti/${p.slug}`}
                className="relative block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                <div className={i === 0 ? 'grid gap-6 md:grid-cols-2 md:items-center' : ''}>
                  {p.imageSrc && (
                    <ImagePlaceholder
                      label={`Immagine progetto: ${p.title}`}
                      displayLabel=""
                      src={p.imageSrc}
                      width={i === 0 ? 1000 : 640}
                      height={i === 0 ? 750 : 360}
                      className={i === 0 ? 'aspect-[4/3]' : 'mb-6 aspect-[16/9]'}
                    />
                  )}
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
                    {p.result && (
                      <p className="mt-3 text-sm text-brand">
                        <span className="font-semibold">Descrizione:</span> {p.result}
                      </p>
                    )}
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full bg-amber-800/10 px-3 py-1 text-xs text-amber-900"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                      Scopri il progetto <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}