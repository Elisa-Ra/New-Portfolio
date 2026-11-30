import type { ReactNode } from 'react'
import Reveal from './Reveal'

type Props = {
  id: string
  title?: string
  children: ReactNode
}

export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} className="relative mx-auto max-w-5xl px-6 py-28">
      {title && (
        <Reveal>
          <h2 className="font-display text-4xl font-bold tracking-wide md:text-5xl">
            <span className="text-gradient">{title}</span>
          </h2>
          <span className="mb-14 mt-4 block h-px w-24 bg-linear-to-r from-brand to-transparent" />
        </Reveal>
      )}
      <Reveal delay={0.1}>{children}</Reveal>
    </section>
  )
}