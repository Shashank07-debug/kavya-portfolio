import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { PORTFOLIO_META, PROJECT_CHAPTERS } from '../../data/projects'
import { MagneticButton } from '../MagneticButton/MagneticButton'

export const Footer: React.FC = () => {
  const navigate = useNavigate()

  const goSection = (hash: string) => {
    navigate('/')
    setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <footer className="bg-[#15120F] text-[#F7F3EC] border-t border-[#F7F3EC]/12 drafting-grid-dark overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-16 sm:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-[#F7F3EC]/14">
          <div className="md:col-span-5">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#A44A32] mb-4">
              {PORTFOLIO_META.projectTitle} · {PORTFOLIO_META.projectSubtitle}
            </p>
            <h2 className="font-display text-5xl sm:text-6xl font-light tracking-[0.02em] leading-[0.95]">
              KAVYA S.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D8CCB8]/80">
              {PORTFOLIO_META.degree} — {PORTFOLIO_META.siteContext}. All drawings and views extracted directly from the original studio sheets.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#D8CCB8]/60 mb-4">
              Sections
            </p>
            <ul className="space-y-2.5 text-sm text-[#E7DEC9]">
              {[
                { label: 'Home', hash: '#home' },
                { label: 'Selected Works', hash: '#works' },
                { label: 'About', hash: '#about' },
                { label: 'Design Process', hash: '#process' },
                { label: 'Contact', hash: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => goSection(link.hash)}
                    className="hover:text-[#A44A32] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#D8CCB8]/60 mb-4">
              Chapters (01–08)
            </p>
            <ul className="space-y-2 text-sm text-[#E7DEC9]">
              {PROJECT_CHAPTERS.map((ch) => (
                <li key={ch.id}>
                  <button
                    type="button"
                    onClick={() => {
                      navigate(`/works/${ch.slug}`)
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="flex items-baseline gap-2.5 hover:text-[#A44A32] transition-colors cursor-pointer text-left"
                  >
                    <span className="font-mono-tech text-[10px] text-[#A44A32]">{ch.number}</span>
                    <span>{ch.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-1 flex md:justify-end items-start">
            <MagneticButton
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              ariaLabel="Scroll to top"
              cursorLabel="TOP"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F7F3EC]/25 text-[#F7F3EC] hover:border-[#A44A32] hover:bg-[#A44A32] transition-colors cursor-pointer"
            >
              <ArrowUp size={18} strokeWidth={1.5} />
            </MagneticButton>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#D8CCB8]/60">
          <span>Kavya S. · SRN {PORTFOLIO_META.srn}</span>
          <span>10 Source PDFs · Zero Fabricated Project Data</span>
        </div>
      </div>
    </footer>
  )
}
