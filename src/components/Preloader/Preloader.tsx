import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { PORTFOLIO_META } from '../../data/projects'

interface PreloaderProps {
  onComplete: () => void
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const lineHRef = useRef<SVGLineElement>(null)
  const lineVRef = useRef<SVGLineElement>(null)
  const rectRef = useRef<SVGRectElement>(null)
  const diagRef = useRef<SVGLineElement>(null)
  const [percent, setPercent] = useState(0)
  const finishedRef = useRef(false)

  useEffect(() => {
    const finish = () => {
      if (finishedRef.current) return
      finishedRef.current = true
      onComplete()
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setPercent(100)
      finish()
      return
    }

    // Safety fallback in case a tab throttles rAF
    const fallback = window.setTimeout(finish, 3400)

    const counter = { val: 0 }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish })

      tl.fromTo(
        rectRef.current,
        { strokeDashoffset: 800 },
        { strokeDashoffset: 0, duration: 0.95, ease: 'power3.inOut' },
        0
      )
        .fromTo(
          lineHRef.current,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.85, ease: 'power3.inOut' },
          0.08
        )
        .fromTo(
          lineVRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          { scaleY: 1, duration: 0.85, ease: 'power3.inOut' },
          0.12
        )
        .fromTo(
          diagRef.current,
          { strokeDashoffset: 285 },
          { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out' },
          0.3
        )
        .to(
          counter,
          {
            val: 100,
            duration: 1.4,
            ease: 'power2.inOut',
            onUpdate: () => setPercent(Math.round(counter.val)),
          },
          0
        )
        .fromTo(
          '.preloader-text',
          { y: 14, opacity: 0.9 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.05, ease: 'power3.out' },
          0
        )
        .to(
          '.preloader-content',
          { y: -22, opacity: 0, duration: 0.4, ease: 'power2.in' },
          1.55
        )
        .to(
          containerRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.8,
            ease: 'expo.inOut',
          },
          1.72
        )
    }, containerRef)

    return () => {
      window.clearTimeout(fallback)
      ctx.revert()
    }
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#15120F] text-[#F7F3EC] p-6 sm:p-10 md:p-14 drafting-grid-dark overflow-hidden"
      aria-label="Loading portfolio"
    >
      <div className="preloader-content flex items-start justify-between border-b border-[#F7F3EC]/15 pb-4">
        <span className="preloader-text font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#F7F3EC]/75">
          B.Arch Portfolio
        </span>
        <span className="preloader-text font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#F7F3EC]/75">
          SRN · {PORTFOLIO_META.srn}
        </span>
      </div>

      <div className="preloader-content relative flex flex-col items-center justify-center my-auto">
        <svg
          width="240"
          height="240"
          viewBox="0 0 240 240"
          className="mb-8 opacity-90"
          aria-hidden="true"
        >
          <rect
            ref={rectRef}
            x="20"
            y="20"
            width="200"
            height="200"
            fill="none"
            stroke="#A44A32"
            strokeWidth="1.2"
            strokeDasharray="800"
            strokeDashoffset="800"
          />
          <line
            ref={lineHRef}
            x1="0"
            y1="120"
            x2="240"
            y2="120"
            stroke="rgba(247,243,236,0.3)"
            strokeWidth="0.75"
          />
          <line
            ref={lineVRef}
            x1="120"
            y1="0"
            x2="120"
            y2="240"
            stroke="rgba(247,243,236,0.3)"
            strokeWidth="0.75"
          />
          <line
            ref={diagRef}
            x1="20"
            y1="220"
            x2="220"
            y2="20"
            stroke="rgba(247,243,236,0.45)"
            strokeWidth="0.75"
            strokeDasharray="285"
            strokeDashoffset="285"
          />
          <circle cx="120" cy="120" r="34" fill="none" stroke="rgba(247,243,236,0.4)" strokeWidth="0.8" />
          <circle cx="120" cy="120" r="2.5" fill="#A44A32" />
        </svg>

        <div className="overflow-hidden">
          <p className="preloader-text font-display text-4xl sm:text-5xl md:text-6xl font-light tracking-[0.06em] text-[#F7F3EC]">
            KAVYA S.
          </p>
        </div>
        <div className="overflow-hidden mt-2">
          <p className="preloader-text font-sans text-xs uppercase tracking-[0.34em] text-[#D8CCB8]">
            Kalagramam · Architectural Monograph
          </p>
        </div>
      </div>

      <div className="preloader-content">
        <div className="flex items-end justify-between mb-3">
          <span className="preloader-text font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#F7F3EC]/60">
            Preparing Drawings · 10 Sheets
          </span>
          <span className="preloader-text font-display text-4xl sm:text-5xl font-light tabular-nums leading-none text-[#F7F3EC]">
            {String(percent).padStart(3, '0')}
            <span className="text-lg text-[#A44A32] ml-1">%</span>
          </span>
        </div>
        <div className="h-px w-full bg-[#F7F3EC]/15 overflow-hidden">
          <div
            className="h-full bg-[#A44A32] transition-[width] duration-75 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  )
}
