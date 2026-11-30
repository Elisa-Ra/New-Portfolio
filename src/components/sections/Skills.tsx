import reactLogo from 'simple-icons/icons/react.svg'
import typescriptLogo from 'simple-icons/icons/typescript.svg'
import tailwindLogo from 'simple-icons/icons/tailwindcss.svg'
import nodeLogo from 'simple-icons/icons/nodedotjs.svg'
import expressLogo from 'simple-icons/icons/express.svg'
import postgresqlLogo from 'simple-icons/icons/postgresql.svg'
import mongodbLogo from 'simple-icons/icons/mongodb.svg'
import gitLogo from 'simple-icons/icons/git.svg'
import dockerLogo from 'simple-icons/icons/docker.svg'
import viteLogo from 'simple-icons/icons/vite.svg'
import Section from '../ui/Section'
import { skills } from '../../data/skills'

const technologyLogos: Record<string, string> = {
  React: reactLogo,
  TypeScript: typescriptLogo,
  'Tailwind CSS': tailwindLogo,
  'Node.js': nodeLogo,
  Express: expressLogo,
  PostgreSQL: postgresqlLogo,
  MongoDB: mongodbLogo,
  Git: gitLogo,
  Docker: dockerLogo,
  Vite: viteLogo,
}

const scrollingSkills = skills.flatMap((group) =>
  group.items.flatMap((name) => {
    const src = technologyLogos[name]
    return src ? [{ name, src }] : []
  }),
)

function PacmanGallery() {
  return (
    <div
      aria-hidden="true"
      className="relative h-24 overflow-hidden rounded-3xl border border-brand/15 bg-white/45 shadow-sm shadow-slate-900/5 backdrop-blur"
    >
      <div className="skills-marquee absolute inset-0 flex h-full w-max items-center">
        {[0, 1].map((set) => (
          <div
            key={set}
            className="flex shrink-0 items-center gap-7 px-4 pl-24 sm:gap-9 sm:pl-28"
          >
            {scrollingSkills.map((skill) => (
              <span
                key={`${set}-${skill.name}`}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand/10 bg-white/80 p-2 shadow-sm"
              >
                <img
                  src={skill.src}
                  alt=""
                  className="h-full w-full object-contain opacity-80"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
      <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-linear-to-r from-ink via-ink/90 to-transparent sm:w-32" />
      <span
        className="absolute left-4 top-1/2 z-20 h-10 w-10 -translate-y-1/2 overflow-hidden rounded-full bg-gold-cta drop-shadow-sm"
      >
        <span
          className="pacman-chomp absolute inset-0 bg-ink"
        />
        <span className="absolute left-[58%] top-[22%] z-10 h-1 w-1 rounded-full bg-slate-900" />
      </span>
    </div>
  )
}

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <PacmanGallery />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-slate-900/10 bg-white/60 p-6 backdrop-blur"
          >
            <h3 className="mb-4 font-display text-lg font-semibold text-brand">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-brand/20 bg-brand/5 px-3 py-1 text-sm text-slate-800"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
