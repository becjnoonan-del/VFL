import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight, Instagram, Trophy } from 'lucide-react'
import { NAV_LINKS, ASSETS } from './data.js'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [pathname])
  return null
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 sm:px-5 py-2.5 transition-all duration-500 ${
          scrolled ? 'glass shadow-xl shadow-black/40' : 'bg-transparent border border-transparent'
        }`}
      >
        <Link to="/" className="flex items-center gap-2.5 shrink-0" onClick={() => setOpen(false)}>
          <img src={ASSETS.logo} alt="Victory Fantasy League" className="h-10 w-10 object-contain drop-shadow" />
          <span className="hidden sm:block font-display font-700 uppercase tracking-wide leading-none">
            <span className="block text-sm text-ink font-semibold">Victory</span>
            <span className="block text-[11px] tracking-[0.32em] text-accent">FANTASY LEAGUE</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `lift-on-hover rounded-full px-4 py-2 font-mono text-[12px] uppercase tracking-[0.12em] transition-colors ${
                  isActive ? 'text-accent' : 'text-muted hover:text-ink'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/champions-hall"
            className="magnetic-btn hidden sm:inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-lg shadow-primary/30"
          >
            <Trophy className="h-3.5 w-3.5" /> Hall of Fame
          </Link>
          <button
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full glass text-ink"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`lg:hidden fixed inset-0 z-40 glass-dark transition-all duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex h-full flex-col items-center justify-center gap-2 px-8">
          {NAV_LINKS.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `font-display text-3xl uppercase tracking-wide transition-colors ${
                  isActive ? 'text-accent' : 'text-ink/90'
                }`
              }
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/champions-hall"
            onClick={() => setOpen(false)}
            className="mt-6 magnetic-btn inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold uppercase text-white"
          >
            <Trophy className="h-4 w-4" /> Hall of Fame
          </Link>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="relative border-t border-divider bg-deep">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={ASSETS.logo} alt="" className="h-14 w-14 object-contain" />
              <div className="font-display uppercase leading-tight">
                <p className="text-lg font-semibold text-ink">Victory Fantasy League</p>
                <p className="font-mono text-[11px] tracking-[0.3em] text-accent">EST. 2018 · THIS IS THE WAY</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              A fantasy football league where managers test their grit and football knowledge to forge a path to
              glory. Champions are earned, not given.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-divider px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="ring-pulse absolute inline-flex h-2 w-2 rounded-full bg-primary" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted">Season Live</span>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">The League</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-muted lift-on-hover hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">Connect</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href="https://victoryfantasyleague.com" className="inline-flex items-center gap-1.5 text-sm text-muted lift-on-hover hover:text-ink">
                  victoryfantasyleague.com <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a href="#" className="inline-flex items-center gap-1.5 text-sm text-muted lift-on-hover hover:text-ink">
                  <Instagram className="h-3.5 w-3.5" /> @victoryleague
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-divider pt-6 sm:flex-row">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
            © {new Date().getFullYear()} Victory Fantasy League
          </p>
          <p className="font-serif italic text-accent/80">All glory to the Commissioner.</p>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  return (
    <div className="relative min-h-screen">
      <div className="noise-overlay" />
      <ScrollToTop />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
