import { useEffect, useState } from 'react'
import { AnimatePresence, motion, type Variants, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import heroBackground from '../../assets/bg.webp'
import contactBackground from '../../assets/contatti.webp'
import { projects } from '../../data/projects'

const projectsWithImages = projects.filter((project) => project.imageSrc)

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

function ProjectImageCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || projectsWithImages.length < 2) return

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % projectsWithImages.length)
    }, 4000)

    return () => window.clearInterval(intervalId)
  }, [prefersReducedMotion])

  const activeProject = projectsWithImages[activeIndex]
  if (!activeProject?.imageSrc) return null

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-3xl">
      <AnimatePresence initial={false}>
        <motion.img
          key={activeProject.slug}
          src={activeProject.imageSrc}
          alt=""
          width={800}
          height={600}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 0.75, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      <span className="absolute inset-0 bg-linear-to-t from-white/95 via-white/25 to-slate-950/10" />
    </div>
  )
}

function ContactImage() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-3xl">
      <img
        src={contactBackground}
        alt=""
        width={800}
        height={600}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="absolute inset-0 bg-linear-to-t from-white/95 via-white/25 to-slate-950/10" />
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-screen flex-col items-center justify-center px-6 pt-20 md:flex-row">
      <img
        src={heroBackground}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1080}
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-[65%_center] opacity-25 md:object-center md:opacity-40"
      />
      <motion.div
        className="relative z-10 w-full max-w-4xl"
        variants={container}
        initial="hidden"
        animate="show"
      >

        <motion.h1
          variants={item}
          className="mt-6 font-display text-4xl font-bold leading-tight tracking-wide sm:text-5xl md:text-7xl"
        >
          Ciao, sono <span className="text-gradient">Elisa Raeli</span>
        </motion.h1>

        <motion.p variants={item} className="mt-6 max-w-2xl text-xl text-slate-700">
          Full-stack developer con background in digital humanities. Costruisco applicazioni web veloci,
          accessibili e curate nei dettagli, dal database all'interfaccia.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 grid w-full grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <Link
            to="/progetti"
            className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-3xl border border-slate-900/10 shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:border-brand/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            <ProjectImageCarousel />
            <span className="absolute left-6 top-6 z-10 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Esplora
            </span>
            <span className="relative z-10 m-4 rounded-2xl border border-white/60 bg-white/80 p-5 backdrop-blur">
              <span className="flex items-center justify-between font-display text-3xl font-bold">
                Progetti <span aria-hidden="true">↗</span>
              </span>
              <span className="mt-3 block text-sm text-slate-700">
                Dai un'occhiata ai miei progetti!
              </span>
            </span>
          </Link>
          <Link
            to="/contatti"
            className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-3xl border border-slate-900/10 shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:border-brand/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            <ContactImage />
            <span className="absolute left-6 top-6 z-10 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Parliamone
            </span>
            <span className="relative z-10 m-4 rounded-2xl border border-white/60 bg-white/80 p-5 backdrop-blur">
              <span className="flex items-center justify-between font-display text-3xl font-bold">
                Contatti <span aria-hidden="true">↗</span>
              </span>
              <span className="mt-3 block text-sm text-slate-700">
                Hai domande o opportunità? Contattami!
              </span>
            </span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}