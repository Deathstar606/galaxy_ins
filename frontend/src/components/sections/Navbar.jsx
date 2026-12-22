import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import galaxyLogo from '../../assets/galaxy-logo.png'
import MagicBookButton from '../ui/MagicBookButton'

const NAV_LINKS = [
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Reviews', href: '#reviews', id: 'reviews' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
      if (window.scrollY < 260) {
        setActiveSection('')
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id)
    const observers = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id)
            }
          })
        },
        { rootMargin: '-32% 0px -50% 0px', threshold: 0.01 }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const scrollToSection = (id) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveSection(id)
    }
  }

  const scrollToTop = (e) => {
    e.preventDefault()
    setMobileOpen(false)
    setActiveSection('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <motion.nav
          initial={{ y: -28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.08 }}
          aria-label="Primary Navigation"
          className={`pointer-events-auto relative flex items-center justify-between rounded-full transition-all duration-300 ${
            scrolled
              ? 'liquid-glass-strong px-3.5 py-2 sm:px-5 sm:py-2.5'
              : 'liquid-glass px-4 py-2.5 sm:px-6 sm:py-3'
          }`}
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={scrollToTop}
            aria-label="Galaxy Home Inspections — Back to top"
            className="flex shrink-0 items-center rounded-full pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <img
              src={galaxyLogo}
              alt="Galaxy Home Inspections"
              className={`w-auto object-contain transition-all duration-300 ${
                scrolled ? 'h-10 sm:h-11' : 'h-11 sm:h-13'
              }`}
            />
          </a>

          {/* Desktop Center Anchor Links */}
          <div className="hidden items-center gap-1 rounded-full bg-[#062B66]/[0.04] p-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-[14px] font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    isActive
                      ? 'text-[#062B66]'
                      : 'text-[#0B1B3B]/75 hover:text-[#062B66]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="liquid-glass-pill absolute inset-0 -z-0 rounded-full"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              )
            })}
          </div>

          {/* Right Action */}
          <div className="hidden md:flex md:items-center">
            <MagicBookButton size="md" />
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <MagicBookButton size="sm" label="Book" className="hidden min-[400px]:inline-flex" />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="liquid-glass-pill flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#062B66] transition-transform active:scale-95"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </motion.nav>

        {/* Mobile Liquid Glass Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="liquid-glass-strong pointer-events-auto mt-2.5 overflow-hidden rounded-3xl p-4 md:hidden"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link, idx) => (
                  <motion.button
                    key={link.id}
                    type="button"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.25 }}
                    onClick={() => scrollToSection(link.id)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-left text-[15px] font-semibold transition-colors ${
                      activeSection === link.id
                        ? 'bg-[#062B66]/10 text-[#062B66]'
                        : 'text-[#0B1B3B] hover:bg-[#062B66]/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]/60" />
                  </motion.button>
                ))}
              </div>
              <div className="mt-4 border-t border-[#062B66]/10 pt-4">
                <MagicBookButton className="w-full" size="md" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
