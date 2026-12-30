import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DESIGN_PROCESS_STEPS } from '../../data/projects'

gsap.registerPlugin(ScrollTrigger)

const ProcessDiagram: React.FC<{ kind: string }> = ({ kind }) => {
  const stroke = '#A44A32'
  const muted = 'rgba(30,27,24,0.38)'

  switch (kind) {
    case 'research':
      return (
        <svg viewBox="0 0 120 72" className="w-28 h-16 shrink-0" aria-hidden="true">
          <rect className="proc-line" x="8" y="10" width="44" height="52" fill="none" stroke={muted} strokeWidth="1" />
          <line className="proc-line" x1="16" y1="22" x2="44" y2="22" stroke={stroke} strokeWidth="1.2" />
          <line className="proc-line" x1="16" y1="32" x2="38" y2="32" stroke={muted} strokeWidth="1" />
          <line className="proc-line" x1="16" y1="42" x2="42" y2="42" stroke={muted} strokeWidth="1" />
          <circle className="proc-line" cx="84" cy="36" r="20" fill="none" stroke={stroke} strokeWidth="1.1" />
          <line className="proc-line" x1="84" y1="36" x2="100" y2="24" stroke={stroke} strokeWidth="1.1" />
        </svg>
      )
    case 'site':
      return (
        <svg viewBox="0 0 120 72" className="w-28 h-16 shrink-0" aria-hidden="true">
          <polygon className="proc-line" points="16,52 28,16 74,10 104,34 84,60" fill="none" stroke={muted} strokeWidth="1" />
          <circle className="proc-line" cx="62" cy="36" r="11" fill="none" stroke={stroke} strokeWidth="1.2" />
          <line className="proc-line" x1="12" y1="62" x2="108" y2="12" stroke={stroke} strokeWidth="0.9" strokeDasharray="3 3" />
          <line className="proc-line" x1="94" y1="8" x2="94" y2="22" stroke={muted} strokeWidth="1" />
          <polyline className="proc-line" points="90,13 94,8 98,13" fill="none" stroke={muted} strokeWidth="1" />
        </svg>
      )
    case 'concept':
      return (
        <svg viewBox="0 0 120 72" className="w-28 h-16 shrink-0" aria-hidden="true">
          <circle className="proc-line" cx="46" cy="36" r="22" fill="none" stroke={muted} strokeWidth="1" />
          <circle className="proc-line" cx="74" cy="36" r="22" fill="none" stroke={stroke} strokeWidth="1.2" />
          <line className="proc-line" x1="60" y1="8" x2="60" y2="64" stroke={muted} strokeWidth="0.8" strokeDasharray="2 3" />
        </svg>
      )
    case 'planning':
      return (
        <svg viewBox="0 0 120 72" className="w-28 h-16 shrink-0" aria-hidden="true">
          <rect className="proc-line" x="12" y="12" width="28" height="20" fill="none" stroke={muted} strokeWidth="1" />
          <rect className="proc-line" x="48" y="12" width="24" height="20" fill="none" stroke={stroke} strokeWidth="1.2" />
          <rect className="proc-line" x="80" y="12" width="28" height="24" fill="none" stroke={muted} strokeWidth="1" />
          <rect className="proc-line" x="12" y="40" width="38" height="20" fill="none" stroke={muted} strokeWidth="1" />
          <rect className="proc-line" x="58" y="42" width="50" height="18" fill="none" stroke={stroke} strokeWidth="1.1" />
          <line className="proc-line" x1="40" y1="22" x2="48" y2="22" stroke={stroke} strokeWidth="1" />
        </svg>
      )
    case 'development':
      return (
        <svg viewBox="0 0 120 72" className="w-28 h-16 shrink-0" aria-hidden="true">
          <polygon className="proc-line" points="16,40 60,12 104,40" fill="none" stroke={stroke} strokeWidth="1.3" />
          <line className="proc-line" x1="36" y1="27" x2="84" y2="27" stroke={muted} strokeWidth="1" />
          <rect className="proc-line" x="24" y="40" width="72" height="22" fill="none" stroke={muted} strokeWidth="1" />
          <line className="proc-line" x1="44" y1="40" x2="44" y2="62" stroke={muted} strokeWidth="1" />
          <line className="proc-line" x1="76" y1="40" x2="76" y2="62" stroke={muted} strokeWidth="1" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 120 72" className="w-28 h-16 shrink-0" aria-hidden="true">
          <polygon className="proc-line" points="24,44 60,24 96,44 60,64" fill="none" stroke={muted} strokeWidth="1" />
          <polygon className="proc-line" points="24,28 60,8 96,28 60,48" fill="none" stroke={stroke} strokeWidth="1.2" />
          <line className="proc-line" x1="24" y1="28" x2="24" y2="44" stroke={muted} strokeWidth="0.9" />
          <line className="proc-line" x1="60" y1="48" x2="60" y2="64" stroke={muted} strokeWidth="0.9" />
          <line className="proc-line" x1="96" y1="28" x2="96" y2="44" stroke={muted} strokeWidth="0.9" />
        </svg>
      )
  }
}

export const Process: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.process-row').forEach((row) => {
        const lines = row.querySelectorAll<SVGGeometryElement>('.proc-line')
        lines.forEach((el) => {
          try {
            const len = el.getTotalLength()
            gsap.set(el, { strokeDasharray: len, strokeDashoffset: len })
          } catch {
            // Skip non-measurable geometry
          }
        })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 84%',
            once: true,
          },
        })

        tl.fromTo(
          row,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }
        ).to(
          lines,
          { strokeDashoffset: 0, duration: 1.0, stagger: 0.08, ease: 'power2.inOut' },
          0.1
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-[#F7F3EC] text-[#1E1B18] py-24 sm:py-32 drafting-grid"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-4 text-[11px] font-mono-tech uppercase tracking-[0.24em] text-[#A44A32] mb-5">
              <span>Design Process</span>
              <span className="h-px w-12 bg-[#A44A32]" />
              <span>Methodology</span>
            </div>
            <h2 className="font-display font-light text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[0.98]">
              From Site Data to <span className="italic text-[#6B4A32]">Built Form</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#5C544B] max-w-sm">
            Six sequential stages mirrored from the methodology flowchart recorded on the Kalagramam concept sheet.
          </p>
        </div>

        <div className="border-t border-[#C9BBA5]">
          {DESIGN_PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="process-row grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-b border-[#D8CCB8] py-8 sm:py-10 group hover:bg-[#EFE8DA]/55 transition-colors duration-300 px-2 sm:px-4 -mx-2 sm:-mx-4"
            >
              <div className="md:col-span-1 font-display text-3xl sm:text-4xl font-light text-[#A44A32] tabular-nums">
                {step.number}
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display text-3xl sm:text-[2.15rem] font-light leading-tight text-[#1E1B18]">
                  {step.title}
                </h3>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5C544B] mt-1">
                  {step.subtitle}
                </p>
              </div>

              <div className="md:col-span-5 text-[15px] leading-[1.68] text-[#4E463E]">
                {step.description}
              </div>

              <div className="md:col-span-2 flex md:justify-end">
                <ProcessDiagram kind={step.diagram} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
