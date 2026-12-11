import reactLogo from 'simple-icons/icons/react.svg'
import typescriptLogo from 'simple-icons/icons/typescript.svg'
import tailwindLogo from 'simple-icons/icons/tailwindcss.svg'
import postgresqlLogo from 'simple-icons/icons/postgresql.svg'
import gitLogo from 'simple-icons/icons/git.svg'
import htmlLogo from 'simple-icons/icons/html5.svg'
import javascriptLogo from 'simple-icons/icons/javascript.svg'
import reduxLogo from 'simple-icons/icons/redux.svg'
import cssLogo from 'simple-icons/icons/css.svg'
import bootstrapLogo from 'simple-icons/icons/bootstrap.svg'
import mavenLogo from 'simple-icons/icons/apachemaven.svg'
import springLogo from 'simple-icons/icons/spring.svg'
import springBootLogo from 'simple-icons/icons/springboot.svg'
import pythonLogo from 'simple-icons/icons/python.svg'
import renpyLogo from 'simple-icons/icons/renpy.svg'
import githubLogo from 'simple-icons/icons/github.svg'
import androidStudioLogo from 'simple-icons/icons/androidstudio.svg'
import Section from '../ui/Section'
import { skills } from '../../data/skills'

const technologyLogos: Record<string, string> = {
  HTML: htmlLogo,
  JavaScript: javascriptLogo,
  Redux: reduxLogo,
  React: reactLogo,
  TypeScript: typescriptLogo,
  CSS: cssLogo,
  Bootstrap: bootstrapLogo,
  'Tailwind CSS': tailwindLogo,
  Maven: mavenLogo,
  Spring: springLogo,
  'Spring Boot': springBootLogo,
  PostgreSQL: postgresqlLogo,
  Python: pythonLogo,
  'Ren’Py': renpyLogo,
  Git: gitLogo,
  GitHub: githubLogo,
  'Android Studio': androidStudioLogo,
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
      <div className="skills-marquee absolute inset-y-0 left-24 flex h-full w-max items-center sm:left-28">
        {[0, 1].map((set) => (
          <div
            key={set}
            className="flex shrink-0 items-center gap-5 pr-5 sm:gap-6 sm:pr-6"
          >
            {scrollingSkills.map((skill) => (
              <span
                key={`${set}-${skill.name}`}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand/10 bg-white/80 p-2 shadow-sm"
              >
                <img
                  src={skill.src}
                  alt=""
                  width={48}
                  height={48}
                  className="h-full w-full object-contain opacity-80"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
      <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-linear-to-r from-ink via-ink/90 to-transparent sm:w-32" />
      {/* Personaggio in stile pacman */}
      <span className="absolute left-2 top-1/2 z-20 h-14 w-14 -translate-y-1/2">
        <span className="absolute left-1/2 top-0 h-10 w-6 -translate-x-1/2 rounded-full bg-rose-300 shadow-sm" />
        <span className="absolute right-0 top-[10%] h-7 w-6 rotate-45 rounded-full bg-rose-300 shadow-sm" />
        <span className="absolute bottom-[10%] right-0 h-7 w-6 rotate-[135deg] rounded-full bg-rose-300 shadow-sm" />
        <span className="absolute bottom-0 left-1/2 h-7 w-6 -translate-x-1/2 rounded-full bg-rose-300 shadow-sm" />
        <span className="absolute bottom-[10%] left-0 h-7 w-6 rotate-45 rounded-full bg-rose-300 shadow-sm" />
        <span className="absolute left-0 top-[10%] h-7 w-6 rotate-[135deg] rounded-full bg-rose-300 shadow-sm" />
        <span className="absolute inset-3 overflow-hidden rounded-full bg-gold-cta drop-shadow-sm">
          <span className="pacman-chomp absolute inset-0 bg-ink" />
          <span className="absolute left-[58%] top-[22%] z-10 h-1 w-1 rounded-full bg-slate-900" />
        </span>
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
