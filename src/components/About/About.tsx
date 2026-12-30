import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PORTFOLIO_META } from '../../data/projects'

gsap.registerPlugin(ScrollTrigger)

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      )

      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.9 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: frameRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        )
      }

      if (imgRef.current && frameRef.current) {
        gsap.fromTo(
          imgRef.current,
          { yPercent: -3, scale: 1.06 },
          {
            yPercent: 3,
            scale: 1.03,
            ease: 'none',
            scrollTrigger: {
              trigger: frameRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-[#EFE8DA] text-[#1E1B18] border-y border-[#D8CCB8] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex items-center gap-4 text-[11px] font-mono-tech uppercase tracking-[0.24em] text-[#A44A32] mb-10">
          <span>About</span>
          <span className="h-px w-12 bg-[#A44A32]" />
          <span>Architect Profile</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial architectural portrait plate */}
          <div className="lg:col-span-4 max-w-sm w-full mx-auto lg:mx-0">
            <div className="relative bg-[#F7F3EC] border border-[#C9BBA5] p-2.5 sm:p-3 shadow-[0_24px_60px_-38px_rgba(30,27,24,0.28)]">
              <div className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t border-l border-[#A44A32]" />
              <div className="pointer-events-none absolute top-0 right-0 h-3.5 w-3.5 border-t border-r border-[#A44A32]" />
              <div className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-[#A44A32]" />
              <div className="pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r border-[#A44A32]" />

              <div
                ref={frameRef}
                className="relative aspect-[4/5] w-full overflow-hidden bg-white"
              >
                <img
                  ref={imgRef}
                  src={PORTFOLIO_META.about.portrait}
                  alt="Portrait of Kavya S., Bachelor of Architecture"
                  loading="lazy"
                  className="h-full w-full object-cover object-top will-change-transform"
                />
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between border-t border-[#C9BBA5] pt-3 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#5C544B]">
              <span>{PORTFOLIO_META.architect}</span>
              <span>SRN · {PORTFOLIO_META.srn}</span>
            </div>
          </div>

          {/* Editorial statement & details */}
          <div className="lg:col-span-8 space-y-8">
            <h2 className="about-reveal font-display font-light text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.03] tracking-[-0.01em]">
              {PORTFOLIO_META.architect}
              <span className="block italic text-[#6B4A32] text-[clamp(1.4rem,2.6vw,2.2rem)] mt-2">
                {PORTFOLIO_META.degree}
              </span>
            </h2>

            <p className="about-reveal font-display text-xl sm:text-2xl font-light leading-[1.5] text-[#2F2A25] max-w-2xl">
              {PORTFOLIO_META.about.statement}
            </p>

            <div className="about-reveal border-l-2 border-[#A44A32]/60 pl-5 py-1 max-w-2xl">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A44A32] mb-2">
                Biography
              </p>
              <p className="text-[15px] leading-[1.78] text-[#3B352F]">
                {PORTFOLIO_META.about.biography}
              </p>
            </div>

            <div className="about-reveal grid grid-cols-1 sm:grid-cols-2 gap-10 border-t border-[#C9BBA5] pt-8">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A44A32] mb-4">
                  Education &amp; Record
                </p>
                <div className="space-y-1.5 text-[15px] leading-relaxed text-[#2F2A25]">
                  <p className="font-medium text-[#1E1B18]">
                    {PORTFOLIO_META.about.education.degree}
                  </p>
                  <p className="font-display text-xl text-[#6B4A32]">
                    {PORTFOLIO_META.about.education.institution}
                  </p>
                  <p className="text-sm text-[#4E463E]">
                    Academic Period: <span className="font-mono-tech text-[12px] text-[#1E1B18]">{PORTFOLIO_META.about.education.period}</span>
                  </p>
                  <p className="text-sm text-[#4E463E]">
                    Student Registration Number: <span className="font-mono-tech text-[12px] text-[#1E1B18]">{PORTFOLIO_META.about.education.srn}</span>
                  </p>
                </div>
              </div>

              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A44A32] mb-4">
                  Software Skills
                </p>
                <ol className="divide-y divide-[#D8CCB8] border-y border-[#D8CCB8]">
                  {PORTFOLIO_META.about.softwareSkills.map((skill, idx) => (
                    <li
                      key={skill}
                      className="group flex items-baseline gap-4 py-3 transition-colors duration-300 hover:bg-[#F7F3EC]/60 hover:pl-2"
                    >
                      <span className="font-mono-tech text-[11px] text-[#A44A32] tabular-nums transition-transform duration-300 group-hover:translate-x-0.5">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-[1.45rem] font-light text-[#1E1B18] leading-tight transition-colors duration-300 group-hover:text-[#A44A32]">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
