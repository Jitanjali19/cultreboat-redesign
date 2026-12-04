import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx'

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/cultreboat/',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/cultre-boat/posts/?feedView=all',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=100016109957685',
  },
]

function BrandMark({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 42 34"
    >
      <path
        d="M3 29 17 4l2 25M20 29 32 2l7 27M3 29h36M9 20h25"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  )
}

function Brand({ onClick }) {
  return (
    <a
      aria-label="Cultre Boat home"
      className="group inline-flex shrink-0 items-center gap-3"
      href="/"
      onClick={onClick}
    >
      <BrandMark className="h-8 w-10 text-[#D96B43] transition-transform duration-300 group-hover:-rotate-6" />
      <span className="font-serif text-[1.35rem] font-semibold tracking-[-0.06em] text-[#1E3A4C]">
        cultre boat
      </span>
    </a>
  )
}

function Navbar({ page, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  function handleNavigation(path, section) {
    return (event) => {
      event.preventDefault()
      setMenuOpen(false)
      navigate(path, section)
    }
  }

  const homeLink = handleNavigation('/')
  const servicesLink = handleNavigation('/', 'services')
  const aboutLink = handleNavigation('/', 'about')
  const contactLink = handleNavigation('/contact')

  return (
    <header className="site-header sticky top-0 z-50 border-b border-[#1E3A4C]/10 bg-[#F7F4EE]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Brand onClick={homeLink} />

        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          <a
            aria-current={page === 'home' ? 'page' : undefined}
            className="text-sm font-medium text-[#1E3A4C] transition-colors hover:text-[#D96B43]"
            href="/"
            onClick={homeLink}
          >
            Home
          </a>
          <a
            className="text-sm font-medium text-[#1E3A4C] transition-colors hover:text-[#D96B43]"
            href="/#services"
            onClick={servicesLink}
          >
            Services
          </a>
          <a
            className="text-sm font-medium text-[#1E3A4C] transition-colors hover:text-[#D96B43]"
            href="/#about"
            onClick={aboutLink}
          >
            About
          </a>
          <a
            className="inline-flex items-center gap-2 rounded-full bg-[#D96B43] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#bd5737]"
            href="/contact"
            onClick={contactLink}
          >
            Contact <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </nav>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1E3A4C]/15 text-[#1E3A4C] transition-colors hover:bg-[#e9e5dc] md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
        </button>
      </div>

      {menuOpen && (
        <>
          <button
            aria-label="Close navigation menu"
            className="fixed inset-0 top-[76px] z-40 cursor-default bg-[#142d3a]/25 backdrop-blur-[2px] md:hidden"
            onClick={() => setMenuOpen(false)}
            type="button"
          />
          <nav
            aria-label="Mobile navigation"
            className="absolute inset-x-0 top-full z-50 border-t border-[#1E3A4C]/10 bg-[#F7F4EE] px-6 pb-7 pt-3 shadow-xl md:hidden"
          >
            <a
              className="block border-b border-[#1E3A4C]/10 py-4 font-serif text-2xl text-[#1E3A4C]"
              href="/"
              onClick={homeLink}
            >
              Home
            </a>
            <a
              className="block border-b border-[#1E3A4C]/10 py-4 font-serif text-2xl text-[#1E3A4C]"
              href="/#services"
              onClick={servicesLink}
            >
              Services
            </a>
            <a
              className="block border-b border-[#1E3A4C]/10 py-4 font-serif text-2xl text-[#1E3A4C]"
              href="/#about"
              onClick={aboutLink}
            >
              About
            </a>
            <a
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D96B43] px-5 py-4 text-sm font-semibold text-white"
              href="/contact"
              onClick={contactLink}
            >
              Contact <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </nav>
        </>
      )}
    </header>
  )
}

function Footer({ navigate }) {
  function homeLink(event) {
    event.preventDefault()
    navigate('/')
  }

  return (
    <footer className="site-footer bg-[#1E3A4C] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] md:items-end lg:px-12 lg:py-16">
        <div>
          <a
            aria-label="Cultre Boat home"
            className="inline-flex items-center gap-3"
            href="/"
            onClick={homeLink}
          >
            <BrandMark className="h-8 w-10 text-[#D96B43]" />
            <span className="font-serif text-2xl font-semibold tracking-[-0.06em]">
              cultre boat
            </span>
          </a>
          <p className="mt-5 max-w-lg font-serif text-xl leading-snug text-white/75 sm:text-2xl">
            Everybody loves a good story, and we love to build them.
          </p>
        </div>
        <div>
          <p className="mb-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/45">
            Find us out there
          </p>
          <nav aria-label="Social media" className="flex flex-wrap gap-5">
            {socialLinks.map((link) => (
              <a
                className="inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-[#e7a189]"
                href={link.href}
                key={link.name}
                rel="noreferrer"
                target="_blank"
              >
                {link.name} <ArrowUpRight aria-hidden="true" size={13} />
              </a>
            ))}
          </nav>
        </div>
        <p className="border-t border-white/15 pt-5 text-xs text-white/45 md:col-span-2">
          © {new Date().getFullYear()} Cultre Boat. A creative studio from
          Delhi, India.
        </p>
      </div>
    </footer>
  )
}

function App() {
  const [page, setPage] = useState(() =>
    window.location.pathname === '/contact' ? 'contact' : 'home',
  )
  const pendingSection = useRef(null)

  useEffect(() => {
    function handlePopState() {
      pendingSection.current = null
      setPage(window.location.pathname === '/contact' ? 'contact' : 'home')
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    document.title =
      page === 'contact'
        ? 'Contact | Cultre Boat'
        : 'Cultre Boat | Creative Studio for Brand Strategy & Digital Creation'

    const section = pendingSection.current
    pendingSection.current = null
    requestAnimationFrame(() => {
      if (section) {
        document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    })
  }, [page])

  function navigate(path, section = null) {
    const nextPage = path === '/contact' ? 'contact' : 'home'
    const currentPath = window.location.pathname

    if (currentPath !== path) window.history.pushState({}, '', path)

    if (nextPage === page) {
      if (section) {
        document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    pendingSection.current = section
    setPage(nextPage)
  }

  return (
    <div className="min-h-screen bg-[#F7F4EE] font-sans text-[#1E3A4C]">
      <Navbar navigate={navigate} page={page} />
      {page === 'contact' ? (
        <Contact />
      ) : (
        <Home navigate={navigate} />
      )}
      <Footer navigate={navigate} />
    </div>
  )
}

export default App
