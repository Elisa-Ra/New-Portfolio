import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import Background from './components/effects/Background'
import ScrollProgress from './components/effects/ScrollProgress'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import ProjectsPage from './pages/ProjectsPage'
import { projects } from './data/projects'
import { socials } from './data/socials'

const SEO_BASE_URL = 'https://elisa-raeli-portfolio.vercel.app'

function DocumentMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)

    let title = 'Elisa Raeli | Full-Stack Web Developer'
    let description =
      'Portfolio di Elisa Raeli, full-stack web developer specializzata in Java, React, React Native e progettazione digitale.'
    let socialImage = '/sito.webp'
    let socialType = 'website'
    let isNotFound = false
    let project = projects.find((item) => pathname === `/progetti/${item.slug}`)

    if (pathname === '/chi-sono') {
      title = 'Chi sono | Elisa Raeli'
      description =
        'Scopri il percorso, la formazione e le esperienze di Elisa Raeli, full-stack web developer con background in informatica umanistica.'
    } else if (pathname === '/progetti') {
      title = 'Progetti | Elisa Raeli'
      description =
        'Esplora i progetti web e mobile di Elisa Raeli, sviluppati con React, Java, Spring, React Native, Python e tecnologie moderne.'
    } else if (pathname === '/contatti') {
      title = 'Contatti | Elisa Raeli'
      description =
        'Contatta Elisa Raeli per collaborazioni, opportunità professionali e progetti di sviluppo web o mobile.'
    } else if (pathname.startsWith('/progetti/')) {
      const slug = pathname.split('/').filter(Boolean).at(-1)
      project = projects.find((item) => item.slug === slug)

      if (project) {
        title = `${project.title} | Progetto di Elisa Raeli`
        description =
          project.result?.slice(0, 155).replace(/\s+\S*$/, '…') ??
          `Scopri ${project.title}, progetto nel portfolio di Elisa Raeli.`
        socialImage = project.imageSrc ?? socialImage
        socialType = 'article'
      } else {
        title = 'Progetto non trovato | Elisa Raeli'
        description = 'La pagina del progetto richiesta non esiste nel portfolio di Elisa Raeli.'
        isNotFound = true
      }
    } else if (pathname !== '/') {
      title = 'Pagina non trovata | Elisa Raeli'
      description = 'La pagina richiesta non esiste nel portfolio di Elisa Raeli.'
      isNotFound = true
    }

    document.title = title

    let descriptionMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    if (!descriptionMeta) {
      descriptionMeta = document.createElement('meta')
      descriptionMeta.name = 'description'
      document.head.appendChild(descriptionMeta)
    }
    descriptionMeta.content = description

    let canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    )
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.rel = 'canonical'
      document.head.appendChild(canonicalLink)
    }

    const normalizedPath =
      pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const canonicalUrl = `${SEO_BASE_URL}${normalizedPath}`
    canonicalLink.href = canonicalUrl

    const setMeta = (
      attribute: 'name' | 'property',
      key: string,
      content: string,
    ) => {
      let meta = document.head.querySelector<HTMLMetaElement>(
        `meta[${attribute}="${key}"]`,
      )
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute(attribute, key)
        document.head.appendChild(meta)
      }
      meta.content = content
    }

    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', socialType)
    setMeta('property', 'og:url', canonicalUrl)
    setMeta(
      'property',
      'og:image',
      `${SEO_BASE_URL}${socialImage}`,
    )
    setMeta('property', 'og:locale', 'it_IT')
    setMeta('property', 'og:site_name', 'Elisa Raeli')

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta(
      'name',
      'twitter:image',
      `${SEO_BASE_URL}${socialImage}`,
    )

    if (isNotFound) {
      setMeta('name', 'robots', 'noindex, follow')
    } else {
      const robotsMeta = document.head.querySelector<HTMLMetaElement>(
        'meta[name="robots"]',
      )
      robotsMeta?.remove()
    }

    let structuredDataScript = document.querySelector<HTMLScriptElement>(
      'script[data-seo-jsonld]',
    )
    if (!structuredDataScript) {
      structuredDataScript = document.createElement('script')
      structuredDataScript.type = 'application/ld+json'
      structuredDataScript.dataset.seoJsonld = 'true'
      document.head.appendChild(structuredDataScript)
    }

    const personData = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Elisa Raeli',
      url: `${SEO_BASE_URL}/chi-sono`,
      image: `${SEO_BASE_URL}/sito.webp`,
      jobTitle: 'Full-Stack Web Developer',
      description,
      email: `mailto:${socials.email}`,
      sameAs: [socials.github, socials.linkedin],
      knowsAbout: [
        'Java',
        'Spring Boot',
        'React',
        'React Native',
        'PostgreSQL',
        'Informatica umanistica',
        'UX/UI',
      ],
    }

    if (project) {
      structuredDataScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: project.title,
        description: project.result,
        url: canonicalUrl,
        image: project.imageSrc
          ? `${SEO_BASE_URL}${project.imageSrc}`
          : `${SEO_BASE_URL}/sito.webp`,
        keywords: project.tags.join(', '),
        author: {
          '@type': 'Person',
          name: 'Elisa Raeli',
          url: `${SEO_BASE_URL}/chi-sono`,
        },
        ...(project.demo ? { workExample: project.demo } : {}),
      })
    } else {
      structuredDataScript.textContent = JSON.stringify(personData)
    }
  }, [pathname])

  return null
}

function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-start justify-center px-6 pt-20">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">404</p>
      <h1 className="mt-3 font-display text-4xl font-bold">Pagina non trovata</h1>
      <Link to="/" className="mt-6 font-semibold text-brand hover:underline">
        Torna alla home
      </Link>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative isolate flex min-h-screen flex-col bg-ink text-slate-900">
        <Background />
        <ScrollProgress />
        <DocumentMeta />
        <Navbar />
        <main className="flex flex-1 flex-col">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/chi-sono" element={<AboutPage />} />
            <Route path="/progetti" element={<ProjectsPage />} />
            <Route path="/progetti/:slug" element={<ProjectDetailPage />} />
            <Route path="/contatti" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
