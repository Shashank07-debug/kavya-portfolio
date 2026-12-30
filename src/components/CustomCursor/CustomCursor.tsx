import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string>('')
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isTouch || reduced) return

    const ring = ringRef.current
    const dot = dotRef.current
    if (!ring || !dot) return

    const xRing = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' })
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' })
    const xDot = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' })
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' })

    const onMove = (e: MouseEvent) => {
      if (!visible) setVisible(true)
      xRing(e.clientX)
      yRing(e.clientY)
      xDot(e.clientX)
      yDot(e.clientY)

      const target = e.target as HTMLElement | null
      const interactive = target?.closest('[data-cursor], a, button') as HTMLElement | null
      if (interactive) {
        setActive(true)
        setLabel(interactive.getAttribute('data-cursor') || '')
      } else {
        setActive(false)
        setLabel('')
      }
    }

    const onLeave = () => setVisible(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [visible])

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`custom-cursor-el pointer-events-none fixed top-0 left-0 z-[120] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          label
            ? 'h-20 w-20 border-[#A44A32] bg-[#A44A32]/92 text-[#F7F3EC]'
            : active
              ? 'h-11 w-11 border-[#A44A32] bg-transparent'
              : 'h-7 w-7 border-[#1E1B18]/45 bg-transparent'
        }`}
      >
        {label && (
          <span className="font-mono-tech text-[9px] uppercase tracking-[0.18em] leading-none text-center px-1">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`custom-cursor-el pointer-events-none fixed top-0 left-0 z-[121] -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-[#A44A32] transition-opacity duration-200 ${
          visible && !label ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  )
}
