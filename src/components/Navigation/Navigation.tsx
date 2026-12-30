import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { PORTFOLIO_META } from '../../data/projects'

const NAV_LINKS = [
  { label: 'HOME', hash: '#home' },
  { label: 'ABOUT', hash: '#about' },
  { label: 'WORKS', hash: '#works' },
  { label: 'PROCESS', hash: '#process' },
  { label: 'CONTACT', hash: '#contact' },
]

export const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const handleNavClick = (hash: string) => {
    setMenuOpen(false)
    if (!isHome) {
      navigate('/')
      setTimeout(() => {
        const el = document.querySelector(hash)
        el?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
      return
    }
    const el = document.querySelector(hash)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    } else if (hash === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const useLightText = isHome && !scrolled && !menuOpen

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full max-w-full z-[100] transition-all duration-500 ${
          scrolled || !isHome
            ? 'bg-[#F7F3EC]/94 backdrop-blur-md border-b border-[#D8CCB8] py-4'
            : 'bg-transparent border-b border-white/15 py-5 sm:py-6'
        }`}
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-14 flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`group flex items-baseline gap-3 transition-colors duration-300 ${
              useLightText ? 'text-[#F7F3EC]' : 'text-[#1E1B18]'
            }`}
          >
            <span className="font-display text-xl sm:text-2xl font-medium tracking-[0.06em]">
              KAVYA S.
            </span>
            <span
              className={`hidden sm:inline font-mono-tech text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 ${
                useLightText ? 'text-[#F7F3EC]/70' : 'text-[#5C544B]'
              }`}
            >
              {PORTFOLIO_META.srn}
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
            {NAV_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.hash)}
                className={`relative font-sans text-[11px] font-medium tracking-[0.22em] transition-colors duration-300 group cursor-pointer ${
                  useLightText
                    ? 'text-[#F7F3EC]/85 hover:text-[#F7F3EC]'
                    : 'text-[#5C544B] hover:text-[#1E1B18]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px w-0 transition-all duration-300 group-hover:w-full ${
                    useLightText ? 'bg-[#F7F3EC]' : 'bg-[#A44A32]'
                  }`}
                />
              </button>
            ))}
          </nav>

          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`md:hidden p-2 -mr-2 transition-colors cursor-pointer ${
              useLightText ? 'text-[#F7F3EC]' : 'text-[#1E1B18]'
            }`}
          >
            {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#15120F] text-[#F7F3EC] px-6 pt-28 pb-10 drafting-grid-dark md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((item, idx) => (
                <motion.button
                  key={item.label}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05, duration: 0.45 }}
                  onClick={() => handleNavClick(item.hash)}
                  className="flex items-baseline justify-between border-b border-[#F7F3EC]/12 py-4 text-left cursor-pointer"
                >
                  <span className="font-display text-4xl font-light tracking-[0.04em]">
                    {item.label.charAt(0) + item.label.slice(1).toLowerCase()}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#A44A32]">
                    0{idx + 1}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="border-t border-[#F7F3EC]/15 pt-5 flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#D8CCB8]">
              <span>B.Arch Portfolio</span>
              <span>SRN · {PORTFOLIO_META.srn}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
