import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Minus, Plus, RotateCcw, X } from 'lucide-react'
import { ProjectDrawing } from '../../data/projects'

interface LightboxProps {
  items: ProjectDrawing[]
  activeIndex: number | null
  onClose: () => void
  onChangeIndex: (idx: number) => void
}

export const Lightbox: React.FC<LightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const [origin, setOrigin] = useState({ x: 0, y: 0 })

  const item = activeIndex !== null ? items[activeIndex] : null

  useEffect(() => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }, [activeIndex])

  useEffect(() => {
    if (activeIndex === null) return
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length)
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length)
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(3.5, +(z + 0.5).toFixed(2)))
      if (e.key === '-') {
        setZoom((z) => {
          const next = Math.max(1, +(z - 0.5).toFixed(2))
          if (next === 1) setPan({ x: 0, y: 0 })
          return next
        })
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [activeIndex, items.length, onClose, onChangeIndex])

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY < 0 ? 0.25 : -0.25
    setZoom((z) => {
      const next = Math.min(3.5, Math.max(1, +(z + delta).toFixed(2)))
      if (next === 1) setPan({ x: 0, y: 0 })
      return next
    })
  }

  const handlePointerDown = (e: React.PointerEvent) => {
    if (zoom <= 1) return
    setDragging(true)
    setOrigin({ x: e.clientX - pan.x, y: e.clientY - pan.y })
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging || zoom <= 1) return
    setPan({ x: e.clientX - origin.x, y: e.clientY - origin.y })
  }

  const handlePointerUp = () => setDragging(false)

  return (
    <AnimatePresence>
      {item && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[250] flex flex-col bg-[#120F0D]/97 text-[#F7F3EC] select-none"
        >
          {/* Top toolbar */}
          <div className="flex items-center justify-between border-b border-[#F7F3EC]/12 px-5 sm:px-8 py-4 shrink-0">
            <div className="min-w-0 pr-4">
              <div className="flex items-center gap-3 text-[10px] font-mono-tech uppercase tracking-[0.2em] text-[#E0927C]">
                <span>{item.label}</span>
                {item.scale && <span>· Scale {item.scale}</span>}
                <span className="text-[#F7F3EC]/45">
                  · {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
              </div>
              <p className="font-display text-lg sm:text-xl font-light truncate mt-0.5">
                {item.title}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() =>
                  setZoom((z) => {
                    const next = Math.max(1, +(z - 0.5).toFixed(2))
                    if (next === 1) setPan({ x: 0, y: 0 })
                    return next
                  })
                }
                className="flex h-9 w-9 items-center justify-center border border-[#F7F3EC]/20 hover:border-[#A44A32] hover:text-[#E0927C] transition-colors cursor-pointer"
              >
                <Minus size={15} />
              </button>
              <span className="hidden sm:inline font-mono-tech text-[11px] w-12 text-center tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => setZoom((z) => Math.min(3.5, +(z + 0.5).toFixed(2)))}
                className="flex h-9 w-9 items-center justify-center border border-[#F7F3EC]/20 hover:border-[#A44A32] hover:text-[#E0927C] transition-colors cursor-pointer"
              >
                <Plus size={15} />
              </button>
              <button
                type="button"
                aria-label="Reset zoom"
                onClick={() => {
                  setZoom(1)
                  setPan({ x: 0, y: 0 })
                }}
                className="flex h-9 w-9 items-center justify-center border border-[#F7F3EC]/20 hover:border-[#A44A32] hover:text-[#E0927C] transition-colors cursor-pointer"
              >
                <RotateCcw size={14} />
              </button>
              <button
                type="button"
                aria-label="Close fullscreen viewer"
                onClick={onClose}
                className="ml-2 flex h-9 w-9 items-center justify-center border border-[#F7F3EC]/30 bg-[#F7F3EC]/10 hover:bg-[#A44A32] hover:border-[#A44A32] transition-colors cursor-pointer"
              >
                <X size={17} />
              </button>
            </div>
          </div>

          {/* Canvas area */}
          <div
            className={`relative flex-1 overflow-hidden flex items-center justify-center p-4 sm:p-8 ${
              zoom > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
            }`}
            onWheel={handleWheel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onDoubleClick={() => {
              if (zoom > 1) {
                setZoom(1)
                setPan({ x: 0, y: 0 })
              } else {
                setZoom(2)
              }
            }}
          >
            <motion.img
              key={item.id}
              src={item.src}
              alt={item.title}
              draggable={false}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transition: dragging ? 'none' : 'transform 0.22s ease-out',
              }}
              className="max-h-full max-w-full object-contain bg-white shadow-2xl"
            />

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous drawing"
                  onClick={(e) => {
                    e.stopPropagation()
                    onChangeIndex((activeIndex - 1 + items.length) % items.length)
                  }}
                  className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F3EC]/25 bg-[#15120F]/75 hover:bg-[#A44A32] hover:border-[#A44A32] transition-colors cursor-pointer"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  aria-label="Next drawing"
                  onClick={(e) => {
                    e.stopPropagation()
                    onChangeIndex((activeIndex + 1) % items.length)
                  }}
                  className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F3EC]/25 bg-[#15120F]/75 hover:bg-[#A44A32] hover:border-[#A44A32] transition-colors cursor-pointer"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          {/* Caption bar */}
          <div className="border-t border-[#F7F3EC]/12 px-5 sm:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs shrink-0">
            <span className="text-[#D8CCB8]/85">{item.caption || item.title}</span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#F7F3EC]/45 shrink-0">
              Arrow Keys · Scroll / Double-click to Zoom · Esc to Close
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
