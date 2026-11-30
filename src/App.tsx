import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import Background from './components/effects/Background'
import CursorGlow from './components/effects/CursorGlow'
import ScrollProgress from './components/effects/ScrollProgress'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import ProjectsPage from './pages/ProjectsPage'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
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
      <div className="relative isolate min-h-screen bg-ink text-slate-900">
        <Background />
        <CursorGlow />
        <ScrollProgress />
        <ScrollToTop />
        <Navbar />
        <main>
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
