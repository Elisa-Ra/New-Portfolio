import type { ReactNode } from 'react'
import Reveal from './Reveal'

type Props = {
  id: string
  title?: string
  level?: 1 | 2
  children: ReactNode
}

export default function Section({ id, title, level = 2, children }: Props) {
  const Heading = level === 1 ? 'h1' : 'h2'
  const headingClassName =
    level === 1
      ? 'font-display text-4xl font-bold tracking-wide md:text-5xl'
      : 'font-display text-4xl font-bold tracking-wide md:text-5xl'

  return (
    <section id={id} className="relative mx-auto max-w-5xl px-6 py-28">
      {title && (
        <Reveal>
          <Heading className={headingClassName}>
            <span className="text-gradient">{title}</span>
          </Heading>
          <span className="mb-14 mt-4 block h-px w-24 bg-linear-to-r from-brand to-transparent" />
        </Reveal>
      )}
      <Reveal delay={0.1}>{children}</Reveal>
    </section>
  )
}