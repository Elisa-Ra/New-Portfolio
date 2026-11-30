import { motion } from 'motion/react'
import { Link } from 'react-router-dom'

const links = [
  { to: '/chi-sono', label: 'Chi sono' },
  { to: '/progetti', label: 'Progetti' },
  { to: '/contatti', label: 'Contatti' },
]

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 border-b border-slate-900/10 bg-ink/85 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-3 py-4 sm:px-6">
        <Link to="/" className="font-display text-base font-bold sm:text-lg">
          <span className="text-gradient">Elisa Raeli</span>
        </Link>
        <ul className="flex gap-3 text-xs sm:gap-6 sm:text-sm">
          {links.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="transition hover:text-brand">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  )
}