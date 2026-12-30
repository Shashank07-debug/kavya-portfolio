import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown } from 'lucide-react'
import { PORTFOLIO_META } from '../../data/projects'
import { assetUrl } from '../../utils/asset'

gsap.registerPlugin(ScrollTrigger)

const HERO_SLIDES = [
  {
    src: assetUrl('/assets/projects/cultural-block/hero.webp'),
    alt: 'Cultural Block verandah render featuring carved timber columns and terracotta tiled roofs',
    plate: 'PLATE 01 · CULTURAL BLOCK',
  },
  {
    src: assetUrl('/assets/projects/admin-block/hero.webp'),
    alt: 'Admin Block front elevation render with timber railings and sloped terracotta roof',
    plate: 'PLATE 02 · ADMIN BLOCK',
  },
  {
    src: assetUrl('/assets/projects/classrooms-block/hero.webp'),
    alt: 'Classrooms Block open central courtyard shaded by timber pergolas',
    plate: 'PLATE 03 · CLASSROOMS BLOCK',
  },
  {
    src: assetUrl('/assets/projects/stay-units/hero.webp'),
    alt: 'Stay Units three-storey facade with curved glazed bays',
    plate: 'PLATE 04 · STAY UNITS',
  },
]

interface HeroProps {
  ready: boolean
}

export const Hero: React.FC<HeroProps> = ({ ready }) => {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const [activeSlide, setActiveSlide] = useState(0)

  // Cycle architectural plates gracefully
  useEffect(() => {
    if (!ready) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5200)
    return () => window.clearInterval(timer)
  }, [ready])

  // Entrance & scroll parallax animations
  useEffect(() => {
    if (!ready) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tl.fromTo(
        bgRef.current,
        { clipPath: 'inset(6% 4% 6% 4%)', scale: 1.07 },
        { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.25, ease: 'expo.out' },
        0
      )
        .fromTo(
          '.hero-char',
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.032, ease: 'power4.out' },
          0.18
        )
        .fromTo(
          '.hero-fade',
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.09, ease: 'power3.out' },
          0.55
        )
        .fromTo(
          '.hero-grid-line',
          { scaleY: 0, transformOrigin: 'top center' },
          { scaleY: 1, duration: 1.1, stagger: 0.06, ease: 'power3.inOut' },
          0.2
        )

      // Subtle scroll parallax on background image & title
      gsap.to(bgRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to(titleRef.current, {
        yPercent: -12,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [ready])

  const renderSplitChars = (text: string) =>
    text.split(' ').map((word, wIdx, words) => (
      <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
        {word.split('').map((ch, idx) => (
          <span key={`${ch}-${idx}`} className="inline-block overflow-hidden align-bottom">
            <span className="hero-char inline-block will-change-transform">{ch}</span>
          </span>
        ))}
        {wIdx < words.length - 1 && <span className="inline-block">&nbsp;</span>}
      </span>
    ))

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full max-w-full overflow-hidden bg-[#15120F] text-[#F7F3EC] flex flex-col justify-end"
    >
      {/* Animated full-bleed architectural renders */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            loading={idx === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              idx === activeSlide ? 'opacity-100 scale-[1.03]' : 'opacity-0 scale-100'
            }`}
          />
        ))}
        {/* Restrained architectural editorial scrim for guaranteed legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#15120F]/92 via-[#15120F]/42 to-[#15120F]/52"
        />
      </div>

      {/* Subtle architectural drafting grid vertical lines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 flex justify-between">
        {[0, 1, 2, 3, 4].map((n) => (
          <span
            key={n}
            className="hero-grid-line h-full w-px bg-[#F7F3EC]/10 block"
          />
        ))}
      </div>

      {/* Foreground editorial composition */}
      <div
        ref={titleRef}
        className="relative z-10 mx-auto w-full min-w-0 max-w-[1440px] px-5 sm:px-10 lg:px-14 pb-10 sm:pb-14 pt-32 sm:pt-36 flex flex-col justify-end overflow-hidden"
      >
        <div className="hero-fade mb-5 flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-[0.12em] sm:tracking-[0.22em] text-[#E7DEC9] max-w-full">
          <span>Bachelor of Architecture (B.Arch)</span>
          <span className="hidden sm:inline-block h-px w-8 bg-[#A44A32]" aria-hidden="true" />
          <span>Kalagramam · Roerich Estate</span>
        </div>

        <h1 className="font-display font-light leading-[0.9] tracking-[-0.015em] text-[#F7F3EC] w-full min-w-0">
          <span className="block text-[clamp(3.1rem,11.2vw,10.2rem)]">
            {renderSplitChars('KAVYA S.')}
          </span>
          <span className="block mt-2 text-[clamp(1.02rem,3.3vw,3.1rem)] font-light tracking-[0.06em] sm:tracking-[0.14em] uppercase text-[#E7DEC9]">
            {renderSplitChars('ARCHITECTURE PORTFOLIO')}
          </span>
        </h1>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-end border-t border-[#F7F3EC]/20 pt-6 w-full min-w-0">
          <div className="md:col-span-6 min-w-0">
            <p className="hero-fade font-display italic text-lg sm:text-2xl md:text-[1.7rem] font-light text-[#F7F3EC]/92 leading-[1.35] max-w-xl">
              “{PORTFOLIO_META.tagline}”
            </p>
          </div>

          <div className="md:col-span-4 min-w-0 flex flex-col gap-2">
            <div className="hero-fade flex items-center justify-between text-[11px] font-mono-tech tracking-[0.18em] text-[#E7DEC9]/80">
              <span>{HERO_SLIDES[activeSlide].plate}</span>
              <span>
                0{activeSlide + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>
            <div className="hero-fade flex gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.plate}
                  type="button"
                  aria-label={`Show ${s.plate}`}
                  onClick={() => setActiveSlide(idx)}
                  className="group py-2 flex-1 cursor-pointer"
                >
                  <span
                    className={`block h-[2px] w-full transition-colors duration-500 ${
                      idx === activeSlide ? 'bg-[#A44A32]' : 'bg-[#F7F3EC]/25 group-hover:bg-[#F7F3EC]/55'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 flex md:justify-end">
            <button
              type="button"
              onClick={() => document.querySelector('#works')?.scrollIntoView({ behavior: 'smooth' })}
              data-cursor="SCROLL"
              className="hero-fade inline-flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#F7F3EC] hover:text-[#E7DEC9] transition-colors cursor-pointer group"
            >
              <span>Explore</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F3EC]/35 group-hover:border-[#A44A32] group-hover:bg-[#A44A32] transition-all duration-300">
                <ArrowDown size={15} strokeWidth={1.5} className="group-hover:translate-y-0.5 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
