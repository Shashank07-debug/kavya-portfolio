import React, { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react'
import {
  MASTERPLAN_LEGEND,
  PROJECT_CHAPTERS,
  ProjectDrawing,
} from '../../data/projects'
import { Lightbox } from '../../components/ProjectGallery/Lightbox'

const GROUP_LABELS: Record<string, string> = {
  render: 'Perspective Renders',
  axonometric: 'Isometric & Exploded Axonometric',
  masterplan: 'Master Plan & Site Layout',
  'floor-plan': 'Floor Plans',
  section: 'Sections & Cross-Sections',
  elevation: 'Elevations',
  concept: 'Concept & Site Diagrams',
  sheet: 'Full Studio Presentation Sheets',
}

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const chapterIndex = PROJECT_CHAPTERS.findIndex((p) => p.slug === slug)
  const chapter = chapterIndex >= 0 ? PROJECT_CHAPTERS[chapterIndex] : PROJECT_CHAPTERS[0]
  const prevChapter =
    PROJECT_CHAPTERS[(chapterIndex - 1 + PROJECT_CHAPTERS.length) % PROJECT_CHAPTERS.length]
  const nextChapter = PROJECT_CHAPTERS[(chapterIndex + 1) % PROJECT_CHAPTERS.length]

  const allItems: ProjectDrawing[] = useMemo(
    () => [...chapter.drawings, ...chapter.fullSheets],
    [chapter]
  )

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    setLightboxIdx(null)
  }, [slug])

  const openById = (id: string) => {
    const idx = allItems.findIndex((x) => x.id === id)
    if (idx >= 0) setLightboxIdx(idx)
  }

  // Group technical drawings dynamically by what this specific PDF sheet actually has
  const groups = useMemo(() => {
    const order = [
      'concept',
      'masterplan',
      'axonometric',
      'render',
      'floor-plan',
      'section',
      'elevation',
    ]
    return order
      .map((cat) => ({
        category: cat,
        label: GROUP_LABELS[cat] || cat,
        items: chapter.drawings.filter((d) => d.category === cat),
      }))
      .filter((g) => g.items.length > 0)
  }, [chapter])

  return (
    <motion.main
      key={chapter.slug}
      initial={{ opacity: 1, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-[#F7F3EC] text-[#1E1B18] pt-24 sm:pt-28 drafting-grid"
    >
      {/* Top breadcrumb bar */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pb-8 border-b border-[#D8CCB8] flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/#works"
          className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#5C544B] hover:text-[#A44A32] transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Kalagramam Index</span>
        </Link>

        <div className="flex items-center gap-4 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#5C544B]">
          <span className="text-[#A44A32]">Chapter {chapter.number} / 08</span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">{chapter.sourceFiles.join(', ')}</span>
        </div>
      </div>

      {/* Editorial Chapter Header */}
      <header className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#A44A32] mb-4">
              {chapter.category}
              {chapter.scale ? ` · Scale ${chapter.scale}` : ''}
            </p>
            <h1 className="font-display font-light text-[clamp(2.8rem,6.6vw,5.8rem)] leading-[0.94] tracking-[-0.015em]">
              {chapter.title}
              <span className="block italic text-[#6B4A32] text-[clamp(1.5rem,3vw,2.6rem)] mt-2">
                {chapter.subtitle}
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 space-y-5">
            <p className="text-[15px] leading-[1.72] text-[#4E463E]">{chapter.summary}</p>
          </div>
        </div>

        {/* Fact strip (only data actually printed on sheets) */}
        {chapter.metrics && (
          <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 border-y border-[#C9BBA5] py-6">
            {chapter.metrics.map((m) => (
              <div key={m.label}>
                <dt className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5C544B]">
                  {m.label}
                </dt>
                <dd className="font-display text-2xl sm:text-3xl font-normal text-[#1E1B18] mt-1">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      {/* Main Feature Plate */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pb-16 sm:pb-24">
        <button
          type="button"
          onClick={() => setLightboxIdx(0)}
          data-cursor="ZOOM"
          className="group relative w-full block border border-[#D8CCB8] bg-white p-3 sm:p-5 text-left cursor-pointer shadow-[0_24px_60px_-40px_rgba(30,27,24,0.22)]"
        >
          <img
            src={chapter.heroImage}
            alt={chapter.heroAlt}
            className="w-full max-h-[76vh] object-contain mx-auto transition-transform duration-700 group-hover:scale-[1.015]"
          />
          <span className="mt-3 flex items-center justify-between border-t border-[#E7DEC9] pt-3 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5C544B]">
            <span>{chapter.drawings[0]?.title || chapter.title}</span>
            <span className="inline-flex items-center gap-1.5 text-[#A44A32]">
              <Maximize2 size={12} /> Inspect Fullscreen
            </span>
          </span>
        </button>
      </section>

      {/* Spatial Notes + Spaces List + Verbatim Sheet Notes */}
      <section className="bg-[#EFE8DA] border-y border-[#D8CCB8] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#A44A32]">
              Spatial &amp; Architectural Notes
            </h2>
            <ul className="space-y-4">
              {chapter.spatialNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-4 text-[15px] leading-[1.72] text-[#3B352F]">
                  <span className="font-mono-tech text-[11px] text-[#A44A32] mt-1 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>

            {chapter.verbatimNotes && chapter.verbatimNotes.length > 0 && (
              <div className="mt-10 pt-8 border-t border-[#C9BBA5] space-y-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#5C544B]">
                  Original Notes Printed on Sheet
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {chapter.verbatimNotes.map((vn) => (
                    <blockquote
                      key={vn.title}
                      className="border-l-2 border-[#A44A32]/65 pl-4 text-sm leading-relaxed text-[#4E463E]"
                    >
                      <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#1E1B18] mb-1.5">
                        {vn.title}
                      </span>
                      “{vn.text}”
                    </blockquote>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#F7F3EC] border border-[#D8CCB8] p-6 sm:p-8">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#A44A32] pb-3 border-b border-[#D8CCB8] mb-5">
                Documented Spaces &amp; Zones
              </p>
              <ul className="space-y-2.5 text-sm text-[#2F2A25]">
                {chapter.spaces.map((sp) => (
                  <li key={sp} className="flex items-center gap-3">
                    <span className="h-1 w-1 rounded-full bg-[#A44A32] shrink-0" />
                    <span>{sp}</span>
                  </li>
                ))}
              </ul>

              {chapter.slug === 'masterplan-site' && (
                <div className="mt-8 pt-6 border-t border-[#D8CCB8]">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#5C544B] mb-3">
                    Printed Legend (01–20)
                  </p>
                  <ol className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[12px] text-[#4E463E]">
                    {MASTERPLAN_LEGEND.map((item) => (
                      <li key={item.num} className="flex items-baseline gap-1.5">
                        <span className="font-mono-tech text-[10px] text-[#A44A32]">{item.num}</span>
                        <span>{item.label}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Technical Drawings & Renders Sections */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 sm:py-24 space-y-20">
        {groups.map((group) => (
          <section key={group.category}>
            <div className="flex items-end justify-between border-b border-[#C9BBA5] pb-4 mb-8">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A44A32]">
                  {group.category.replace('-', ' ')}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-light mt-1">
                  {group.label}
                </h2>
              </div>
              <span className="font-mono-tech text-[11px] text-[#5C544B]">
                {String(group.items.length).padStart(2, '0')} plate
                {group.items.length > 1 ? 's' : ''}
              </span>
            </div>

            <div
              className={`grid gap-8 ${
                group.category === 'section' ||
                group.category === 'elevation' ||
                group.items.length === 1
                  ? 'grid-cols-1'
                  : 'grid-cols-1 md:grid-cols-2'
              }`}
            >
              {group.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openById(item.id)}
                  data-cursor="ZOOM"
                  className="group block w-full text-left bg-white border border-[#D8CCB8] p-4 sm:p-6 hover:border-[#A44A32] transition-colors cursor-pointer"
                >
                  <div className="overflow-hidden bg-white">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-auto max-h-[75vh] object-contain mx-auto transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E7DEC9] flex flex-wrap items-baseline justify-between gap-3">
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#A44A32] mr-3">
                        {item.label}
                        {item.scale ? ` · ${item.scale}` : ''}
                      </span>
                      <span className="font-display text-xl text-[#1E1B18]">{item.title}</span>
                      {item.caption && (
                        <p className="text-xs text-[#5C544B] mt-1">{item.caption}</p>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5C544B] group-hover:text-[#A44A32] shrink-0">
                      <Maximize2 size={12} /> Zoom
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ))}

        {/* Original Full Presentation Sheets */}
        {chapter.fullSheets.length > 0 && (
          <section className="pt-8 border-t-2 border-[#1E1B18]/15">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A44A32]">
                  Archival Reference
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-light mt-1">
                  Complete Studio Sheet
                </h2>
              </div>
              <p className="text-xs text-[#5C544B]">
                Click to inspect original linework and dimensions at up to 350% zoom.
              </p>
            </div>
            <div className="space-y-8">
              {chapter.fullSheets.map((sheet) => (
                <button
                  key={sheet.id}
                  type="button"
                  onClick={() => openById(sheet.id)}
                  data-cursor="ZOOM"
                  className="group w-full block bg-white border border-[#C9BBA5] p-3 sm:p-5 text-left hover:border-[#A44A32] transition-colors cursor-pointer"
                >
                  <img
                    src={sheet.src}
                    alt={sheet.title}
                    loading="lazy"
                    className="w-full h-auto max-h-[82vh] object-contain mx-auto"
                  />
                  <div className="mt-3 pt-3 border-t border-[#E7DEC9] flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#5C544B]">
                    <span>{sheet.caption || sheet.title}</span>
                    <span className="inline-flex items-center gap-1.5 text-[#A44A32]">
                      <Maximize2 size={12} /> Fullscreen Zoom
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Chapter-to-Chapter Transition Bar */}
      <nav
        aria-label="Chapter pagination"
        className="border-t border-[#C9BBA5] bg-[#EFE8DA] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#C9BBA5]"
      >
        <Link
          to={`/works/${prevChapter.slug}`}
          data-cursor="PREV"
          className="group flex flex-col justify-between p-8 sm:p-12 hover:bg-[#E7DEC9] transition-colors"
        >
          <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#5C544B] group-hover:text-[#A44A32]">
            <ArrowLeft size={14} /> Previous Chapter · {prevChapter.number}
          </span>
          <span className="font-display text-3xl sm:text-4xl font-light mt-4 text-[#1E1B18]">
            {prevChapter.title}
          </span>
        </Link>

        <Link
          to={`/works/${nextChapter.slug}`}
          data-cursor="NEXT"
          className="group flex flex-col justify-between items-end text-right p-8 sm:p-12 hover:bg-[#E7DEC9] transition-colors"
        >
          <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#5C544B] group-hover:text-[#A44A32]">
            Next Chapter · {nextChapter.number} <ArrowRight size={14} />
          </span>
          <span className="font-display text-3xl sm:text-4xl font-light mt-4 text-[#1E1B18]">
            {nextChapter.title}
          </span>
        </Link>
      </nav>

      <Lightbox
        items={allItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </motion.main>
  )
}
