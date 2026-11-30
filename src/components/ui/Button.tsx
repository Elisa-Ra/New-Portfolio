import type { ComponentProps } from 'react'

export default function Button({ className = '', ...props }: ComponentProps<'a'>) {
  return (
    <a
      className={`inline-block rounded-lg bg-gold-cta px-6 py-3 font-medium text-slate-950 transition hover:opacity-90 ${className}`}
      {...props}
    />
  )
}