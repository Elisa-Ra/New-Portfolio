import Section from '../ui/Section'
import { socials } from '../../data/socials'

export default function Contact() {
  return (
    <Section id="contact" title="Contatti" level={1}>
      <p className="max-w-xl text-slate-700">
        Hai una posizione aperta o un progetto in mente? Scrivimi: rispondo
        volentieri.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href={`mailto:${socials.email}`}
          className="rounded-xl bg-gold-cta px-7 py-3 font-semibold text-slate-950"
        >
          Scrivimi una mail
        </a>
        <a
          href={socials.github}
          className="rounded-xl border border-slate-900/20 bg-white/60 px-7 py-3 backdrop-blur"
        >
          GitHub
        </a>
        <a
          href={socials.linkedin}
          className="rounded-xl border border-slate-900/20 bg-white/60 px-7 py-3 backdrop-blur"
        >
          LinkedIn
        </a>
      </div>
    </Section>
  )
}