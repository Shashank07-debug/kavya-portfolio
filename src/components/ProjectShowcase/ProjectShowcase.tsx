import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import {
  MASTERPLAN_LEGEND,
  PORTFOLIO_META,
  PROJECT_CHAPTERS,
  ProjectChapter,
} from '../../data/projects'
import { assetUrl } from '../../utils/asset'

gsap.registerPlugin(ScrollTrigger)

const HORIZONTAL_PLATES = [
  {
    src: assetUrl('/assets/projects/masterplan-site/hero.webp'),
    caption: 'Site Isometric View · A–A′ / B–B′',
    slug: 'masterplan-site',
    bg: 'bg-white',
  },
  {
    src: assetUrl('/assets/projects/art-leisure-block/hero.webp'),
    caption: 'Art & Leisure · Exploded Axonometric',
    slug: 'art-leisure-block',
    bg: 'bg-white',
  },
  {
    src: assetUrl('/assets/projects/cultural-block/exploded-view.webp'),
    caption: 'Cultural Block · Exploded Assembly',
    slug: 'cultural-block',
    bg: 'bg-white',
  },
  {
    src: assetUrl('/assets/projects/admin-block/exploded-view.webp'),
    caption: 'Admin Block · Structural Layers',
    slug: 'admin-block',
    bg: 'bg-white',
  },
  {
    src: assetUrl('/assets/projects/workshop-block/hero.webp'),
    caption: 'Workshop Block · Pavilion Cluster',
    slug: 'workshop-block',
    bg: 'bg-white',
  },
  {
    src: assetUrl('/assets/projects/classrooms-block/renders/view-3.webp'),
    caption: 'Classrooms Block · Aerial Roof Composition',
    slug: 'classrooms-block',
    bg: 'bg-[#EFE8DA]',
  },
]

const ChapterMeta: React.FC<{ chapter: ProjectChapter; dark?: boolean }> = ({ chapter, dark }) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono-tech uppercase tracking-[0.2em]">
    <span className={dark ? 'text-[#E0927C]' : 'text-[#A44A32]'}>{chapter.category}</span>
    {chapter.scale && (
      <>
        <span className={dark ? 'text-[#F7F3EC]/30' : 'text-[#B9A890]'}>·</span>
        <span className={dark ? 'text-[#E7DEC9]/75' : 'text-[#5C544B]'}>Scale {chapter.scale}</span>
      </>
    )}
    <span className={dark ? 'text-[#F7F3EC]/30' : 'text-[#B9A890]'}>·</span>
    <span className={dark ? 'text-[#E7DEC9]/65' : 'text-[#5C544B]'}>
      {chapter.sourceFiles.join(' / ')}
    </span>
  </div>
)

const ChapterAction: React.FC<{ slug: string; dark?: boolean }> = ({ slug, dark }) => (
  <Link
    to={`/works/${slug}`}
    data-cursor="VIEW"
    className={`group inline-flex items-center gap-3 pb-1.5 border-b font-sans text-xs font-medium uppercase tracking-[0.22em] transition-colors ${
      dark
        ? 'border-[#F7F3EC]/35 text-[#F7F3EC] hover:border-[#E0927C] hover:text-[#E0927C]'
        : 'border-[#1E1B18]/35 text-[#1E1B18] hover:border-[#A44A32] hover:text-[#A44A32]'
    }`}
  >
    <span>Open Chapter Drawings</span>
    <ArrowUpRight
      size={15}
      strokeWidth={1.6}
      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  </Link>
)

export const ProjectShowcase: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null)
  const trackWrapRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      // Reveal each editorial chapter smoothly with clip-path & slight stagger
      gsap.utils.toArray<HTMLElement>('.chapter-band').forEach((band) => {
        const img = band.querySelectorAll('.chapter-img-reveal')
        const copy = band.querySelectorAll('.chapter-copy-reveal')
        const num = band.querySelector('.chapter-num')

        if (img.length) {
          gsap.fromTo(
            img,
            { clipPath: 'inset(10% 0% 0% 0%)', scale: 1.045, opacity: 0.2 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              opacity: 1,
              duration: 1.05,
              stagger: 0.12,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: band,
                start: 'top 78%',
                once: true,
              },
            }
          )
        }

        if (copy.length) {
          gsap.fromTo(
            copy,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.08,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: band,
                start: 'top 76%',
                once: true,
              },
            }
          )
        }

        if (num) {
          gsap.fromTo(
            num,
            { yPercent: 25, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.9,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: band,
                start: 'top 80%',
                once: true,
              },
            }
          )
        }
      })

      // Subtle architectural horizontal gallery scrub on desktop
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        const wrap = trackWrapRef.current
        const track = trackRef.current
        if (!wrap || !track) return
        const scrollDist = track.scrollWidth - wrap.clientWidth + 64
        if (scrollDist <= 0) return

        gsap.to(track, {
          x: -scrollDist,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 14%',
            end: () => `+=${Math.max(scrollDist * 0.95, 700)}`,
            scrub: 0.7,
            pin: true,
            invalidateOnRefresh: true,
          },
        })
      })

      // Hairline divider draw animation
      gsap.utils.toArray<HTMLElement>('.rule-draw').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 1.0,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: rule,
              start: 'top 88%',
              once: true,
            },
          }
        )
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  const [c1, c2, c3, c4, c5, c6, c7, c8] = PROJECT_CHAPTERS

  return (
    <section id="works" ref={rootRef} className="bg-[#F7F3EC] text-[#1E1B18] drafting-grid">
      {/* Editorial Monograph Introduction */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-24 sm:pt-32 pb-16 sm:pb-20">
        <div className="flex items-center gap-4 text-[11px] font-mono-tech uppercase tracking-[0.24em] text-[#A44A32] mb-6">
          <span>Selected Works</span>
          <span className="h-px w-12 bg-[#A44A32]" />
          <span>10 Studio Sheets · 08 Chapters</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display font-light text-[clamp(2.8rem,6.8vw,6.2rem)] leading-[0.94] tracking-[-0.015em]">
              Kalagramam
              <span className="block italic text-[#5C544B] text-[clamp(1.7rem,3.6vw,3.3rem)] mt-2">
                Contemporary Cultural Institution
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 pb-2">
            <p className="text-[15px] leading-[1.7] text-[#4E463E]">
              Every PDF inside this workspace belongs to one master-planned architectural thesis situated beside{' '}
              <strong className="font-medium text-[#1E1B18]">Roerich Estate</strong> on{' '}
              <strong className="font-medium text-[#1E1B18]">Kanakapura Road</strong>. The monograph below unpacks the research sheet, masterplan, site sections, and each individual building block.
            </p>
          </div>
        </div>

        <div className="rule-draw h-px w-full bg-[#C9BBA5] mt-14" />
      </div>

      {/* Horizontal Architectural Plate Reel (pinned on desktop, native swipe on mobile/tablet) */}
      <div
        ref={trackWrapRef}
        className="w-full overflow-hidden border-y border-[#D8CCB8] bg-[#EFE8DA]/70 py-10 sm:py-14"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 mb-6 flex items-end justify-between">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#A44A32]">
              Axonometric &amp; Spatial Index
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-light mt-1">
              Campus Plates in Sequence
            </h3>
          </div>
          <span className="hidden lg:inline font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#5C544B]">
            Scroll to pan →
          </span>
        </div>

        <div
          ref={trackRef}
          className="flex gap-6 sm:gap-8 px-6 sm:px-10 lg:px-14 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-4 lg:pb-0"
        >
          {HORIZONTAL_PLATES.map((plate, idx) => (
            <Link
              key={plate.caption}
              to={`/works/${plate.slug}`}
              data-cursor="OPEN"
              className="group shrink-0 snap-start w-[82vw] sm:w-[430px] lg:w-[490px] flex flex-col"
            >
              <div
                className={`img-reveal-wrap aspect-[16/10] w-full border border-[#D8CCB8] p-3 ${plate.bg}`}
              >
                <img
                  src={plate.src}
                  alt={plate.caption}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-[#D8CCB8]/80 pt-2.5">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#5C544B] group-hover:text-[#A44A32] transition-colors">
                  {plate.caption}
                </span>
                <span className="font-display italic text-base text-[#1E1B18]/70 shrink-0">
                  0{idx + 1}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* =================================================================
          CHAPTER 01 — CONCEPT & CONTEXT (Split editorial with context map)
         ================================================================= */}
      <article className="chapter-band mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <span className="chapter-num font-display font-light text-[clamp(4.5rem,9vw,7.5rem)] leading-[0.82] text-[#A44A32]/22 select-none">
              {c1.number}
            </span>
            <div className="mt-4 space-y-5 chapter-copy-reveal">
              <ChapterMeta chapter={c1} />
              <h3 className="font-display text-4xl sm:text-5xl font-light leading-[1.02]">
                {c1.title}
              </h3>
              <p className="text-[15px] leading-[1.72] text-[#4E463E]">{c1.summary}</p>
              {c1.metrics && (
                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#D8CCB8] py-5">
                  {c1.metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#5C544B]">
                        {m.label}
                      </dt>
                      <dd className="font-display text-2xl sm:text-3xl font-normal text-[#1E1B18] mt-0.5 tabular-nums">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="pt-2">
                <ChapterAction slug={c1.slug} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
            <Link
              to={`/works/${c1.slug}`}
              data-cursor="VIEW"
              className="chapter-img-reveal group sm:col-span-7 block bg-white border border-[#D8CCB8] p-3"
            >
              <img
                src={c1.heroImage}
                alt={c1.heroAlt}
                loading="lazy"
                className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="mt-2.5 block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5C544B]">
                Seven Program Components · Diagram
              </span>
            </Link>
            {c1.secondaryImage && (
              <Link
                to={`/works/${c1.slug}`}
                data-cursor="VIEW"
                className="chapter-img-reveal group sm:col-span-5 block bg-white border border-[#D8CCB8] p-3"
              >
                <img
                  src={c1.secondaryImage}
                  alt={c1.secondaryAlt || c1.title}
                  loading="lazy"
                  className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="mt-2.5 block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5C544B]">
                  Roerich Estate Context Map
                </span>
              </Link>
            )}
          </div>
        </div>
      </article>

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="rule-draw h-px w-full bg-[#C9BBA5]" />
      </div>

      {/* =================================================================
          CHAPTER 02 — MASTERPLAN & SITE (Full-bleed site composition + legend)
         ================================================================= */}
      <article className="chapter-band mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-8">
            <span className="chapter-num font-display font-light text-[clamp(4.5rem,9vw,7.5rem)] leading-[0.82] text-[#A44A32]/22 block mb-3">
              {c2.number}
            </span>
            <div className="chapter-copy-reveal space-y-3">
              <ChapterMeta chapter={c2} />
              <h3 className="font-display text-4xl sm:text-6xl font-light leading-[0.98]">
                {c2.title}
              </h3>
            </div>
          </div>
          <div className="lg:col-span-4 chapter-copy-reveal space-y-5">
            <p className="text-[15px] leading-[1.7] text-[#4E463E]">{c2.summary}</p>
            <ChapterAction slug={c2.slug} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Link
            to={`/works/${c2.slug}`}
            data-cursor="PLAN"
            className="chapter-img-reveal group lg:col-span-8 block bg-white border border-[#D8CCB8] p-3 sm:p-5"
          >
            <img
              src={c2.heroImage}
              alt={c2.heroAlt}
              loading="lazy"
              className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="mt-4 pt-3 border-t border-[#E7DEC9] flex flex-wrap justify-between gap-2 text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#5C544B]">
              <span>ISO VIEW · Section Cuts A–A′ &amp; B–B′</span>
              <span>Arched Timber Arrival Canopy</span>
            </div>
          </Link>

          <div className="lg:col-span-4 chapter-copy-reveal bg-[#EFE8DA]/65 border border-[#D8CCB8] p-6 sm:p-7">
            <div className="flex items-baseline justify-between border-b border-[#C9BBA5] pb-3 mb-4">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#A44A32]">
                Master Plan Legend
              </span>
              <span className="font-mono-tech text-[10px] text-[#5C544B]">1:500</span>
            </div>
            <ol className="grid grid-cols-2 gap-x-4 gap-y-2 text-[12px] leading-snug text-[#3D3731]">
              {MASTERPLAN_LEGEND.map((item) => (
                <li key={item.num} className="flex items-baseline gap-2">
                  <span className="font-mono-tech text-[10px] text-[#A44A32] shrink-0">
                    {item.num}
                  </span>
                  {item.slug ? (
                    <Link
                      to={`/works/${item.slug}`}
                      className="hover:text-[#A44A32] underline-offset-4 hover:underline transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span>{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
            <div className="mt-6 pt-4 border-t border-[#C9BBA5]">
              <Link
                to="/works/masterplan-site"
                className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#1E1B18] hover:text-[#A44A32] transition-colors"
              >
                Inspect 1:500 Master Plan &amp; 1:200 Ground Floor →
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* =================================================================
          CHAPTER 03 — ART & LEISURE BLOCK (Offset editorial band)
         ================================================================= */}
      <article className="chapter-band bg-[#EFE8DA] border-y border-[#D8CCB8] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Link
            to={`/works/${c3.slug}`}
            data-cursor="ZOOM"
            className="chapter-img-reveal group lg:col-span-7 block bg-white border border-[#D8CCB8] p-4 sm:p-6 shadow-[0_24px_60px_-36px_rgba(30,27,24,0.22)]"
          >
            <img
              src={c3.heroImage}
              alt={c3.heroAlt}
              loading="lazy"
              className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="mt-4 block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5C544B]">
              Exploded Axonometric · Museum, Cafe, Plaza &amp; Flea Market
            </span>
          </Link>

          <div className="lg:col-span-5 chapter-copy-reveal space-y-5">
            <span className="chapter-num font-display font-light text-[clamp(4.5rem,8vw,6.8rem)] leading-[0.82] text-[#A44A32]/25 block">
              {c3.number}
            </span>
            <ChapterMeta chapter={c3} />
            <h3 className="font-display text-4xl sm:text-5xl font-light leading-[1.02]">
              {c3.title}
            </h3>
            <p className="font-display italic text-xl text-[#6B4A32]">{c3.subtitle}</p>
            <p className="text-[15px] leading-[1.72] text-[#4E463E]">{c3.summary}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 border-t border-[#D8CCB8] text-[12px] text-[#5C544B]">
              {c3.spaces.slice(0, 5).map((sp) => (
                <span key={sp}>— {sp}</span>
              ))}
            </div>
            <div className="pt-3">
              <ChapterAction slug={c3.slug} />
            </div>
          </div>
        </div>
      </article>

      {/* =================================================================
          CHAPTER 04 — CULTURAL BLOCK (Wide panoramic render + exploded inset)
         ================================================================= */}
      <article className="chapter-band mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 sm:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="chapter-copy-reveal space-y-3">
            <span className="chapter-num font-display font-light text-[clamp(4.5rem,8vw,6.8rem)] leading-[0.82] text-[#A44A32]/22 block">
              {c4.number}
            </span>
            <ChapterMeta chapter={c4} />
            <h3 className="font-display text-4xl sm:text-6xl font-light leading-[0.98]">
              {c4.title} — <span className="italic text-[#6B4A32]">Dance &amp; Music</span>
            </h3>
          </div>
          <div className="chapter-copy-reveal max-w-md space-y-4">
            <p className="text-[15px] leading-[1.7] text-[#4E463E]">{c4.summary}</p>
            <ChapterAction slug={c4.slug} />
          </div>
        </div>

        <Link
          to={`/works/${c4.slug}`}
          data-cursor="VIEW"
          className="chapter-img-reveal group block relative overflow-hidden aspect-[21/9] w-full border border-[#D8CCB8]"
        >
          <img
            src={c4.heroImage}
            alt={c4.heroAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-[#15120F]/82 backdrop-blur-sm text-[#F7F3EC] px-4 py-2 font-mono-tech text-[10px] uppercase tracking-[0.2em]">
            View 1 · Timber Verandah &amp; Mangalore Tile Roofs
          </div>
        </Link>
      </article>

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="rule-draw h-px w-full bg-[#C9BBA5]" />
      </div>

      {/* =================================================================
          CHAPTER 05 — CLASSROOMS BLOCK (Triptych courtyard narrative)
         ================================================================= */}
      <article className="chapter-band mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
          <div className="lg:col-span-5 chapter-copy-reveal space-y-4">
            <span className="chapter-num font-display font-light text-[clamp(4.5rem,8vw,6.8rem)] leading-[0.82] text-[#A44A32]/22 block">
              {c5.number}
            </span>
            <ChapterMeta chapter={c5} />
            <h3 className="font-display text-4xl sm:text-5xl font-light leading-[1.02]">
              {c5.title}
            </h3>
            <p className="font-display italic text-xl text-[#56614A]">{c5.subtitle}</p>
            <p className="text-[15px] leading-[1.72] text-[#4E463E]">{c5.summary}</p>
            <div className="pt-2">
              <ChapterAction slug={c5.slug} />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { src: c5.heroImage, label: 'View 1 · Central Courtyard (19 × 16.3 m)' },
              { src: assetUrl('/assets/projects/classrooms-block/renders/view-2.webp'), label: 'View 2 · Traditional Verandah' },
              { src: assetUrl('/assets/projects/classrooms-block/renders/view-3.webp'), label: 'View 3 · Pitched Clay-Tile Roofs' },
              { src: assetUrl('/assets/projects/classrooms-block/renders/view-4.webp'), label: 'View 4 · Shaded Timber Pergola' },
            ].map((img) => (
              <Link
                key={img.src}
                to={`/works/${c5.slug}`}
                data-cursor="VIEW"
                className="chapter-img-reveal group block"
              >
                <div className="img-reveal-wrap aspect-[16/10] border border-[#D8CCB8] bg-[#EFE8DA]">
                  <img
                    src={img.src}
                    alt={img.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <span className="mt-2 block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#5C544B]">
                  {img.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="rule-draw h-px w-full bg-[#C9BBA5]" />
      </div>

      {/* =================================================================
          CHAPTER 06 — WORKSHOP BLOCK (Split-left with exploded + aerial)
         ================================================================= */}
      <article className="chapter-band mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1 chapter-copy-reveal space-y-5">
            <span className="chapter-num font-display font-light text-[clamp(4.5rem,8vw,6.8rem)] leading-[0.82] text-[#A44A32]/22 block">
              {c6.number}
            </span>
            <ChapterMeta chapter={c6} />
            <h3 className="font-display text-4xl sm:text-5xl font-light leading-[1.02]">
              {c6.title}
            </h3>
            <p className="font-display italic text-xl text-[#6B4A32]">{c6.subtitle}</p>
            <p className="text-[15px] leading-[1.72] text-[#4E463E]">{c6.summary}</p>
            <div className="pt-2">
              <ChapterAction slug={c6.slug} />
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
            <Link
              to={`/works/${c6.slug}`}
              data-cursor="ZOOM"
              className="chapter-img-reveal group block bg-white border border-[#D8CCB8] p-4"
            >
              <img
                src={c6.heroImage}
                alt={c6.heroAlt}
                loading="lazy"
                className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </Link>
            <div className="grid grid-cols-2 gap-5">
              <Link
                to={`/works/${c6.slug}`}
                className="chapter-img-reveal group block overflow-hidden border border-[#D8CCB8]"
              >
                <img
                  src={assetUrl('/assets/projects/workshop-block/renders/view-1.webp')}
                  alt="Workshop Block courtyard perspective"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </Link>
              <Link
                to={`/works/${c6.slug}`}
                className="chapter-img-reveal group block overflow-hidden border border-[#D8CCB8]"
              >
                <img
                  src={assetUrl('/assets/projects/workshop-block/renders/view-2.webp')}
                  alt="Workshop Block aerial massing view"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </Link>
            </div>
          </div>
        </div>
      </article>

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="rule-draw h-px w-full bg-[#C9BBA5]" />
      </div>

      {/* =================================================================
          CHAPTER 07 — ADMIN BLOCK (Asymmetric pair with exploded drawing)
         ================================================================= */}
      <article className="chapter-band mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <Link
              to={`/works/${c7.slug}`}
              data-cursor="VIEW"
              className="chapter-img-reveal group block overflow-hidden border border-[#D8CCB8]"
            >
              <img
                src={c7.heroImage}
                alt={c7.heroAlt}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </Link>
            {c7.secondaryImage && (
              <Link
                to={`/works/${c7.slug}`}
                data-cursor="ZOOM"
                className="chapter-img-reveal group block bg-white border border-[#D8CCB8] p-4"
              >
                <img
                  src={c7.secondaryImage}
                  alt={c7.secondaryAlt || c7.title}
                  loading="lazy"
                  className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </Link>
            )}
          </div>

          <div className="lg:col-span-6 lg:pl-6 flex flex-col justify-between space-y-8">
            <div className="chapter-copy-reveal space-y-5">
              <span className="chapter-num font-display font-light text-[clamp(4.5rem,8vw,6.8rem)] leading-[0.82] text-[#A44A32]/22 block">
                {c7.number}
              </span>
              <ChapterMeta chapter={c7} />
              <h3 className="font-display text-4xl sm:text-5xl font-light leading-[1.02]">
                {c7.title}
              </h3>
              <p className="text-[15px] leading-[1.72] text-[#4E463E]">{c7.summary}</p>
              <div className="pt-2">
                <ChapterAction slug={c7.slug} />
              </div>
            </div>

            <Link
              to={`/works/${c7.slug}`}
              data-cursor="VIEW"
              className="chapter-img-reveal group block overflow-hidden border border-[#D8CCB8]"
            >
              <img
                src={assetUrl('/assets/projects/admin-block/renders/view-1.webp')}
                alt="Admin Block aerial corner perspective showing terracotta roofs"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="block bg-[#EFE8DA] px-4 py-2.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5C544B]">
                View 1 · Aerial Corner Perspective
              </span>
            </Link>
          </div>
        </div>
      </article>

      {/* =================================================================
          CHAPTER 08 — STAY UNITS (Full-width obsidian contrast finale)
         ================================================================= */}
      <article className="chapter-band bg-[#15120F] text-[#F7F3EC] py-24 sm:py-32 drafting-grid-dark">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-7 chapter-copy-reveal space-y-4">
              <span className="chapter-num font-display font-light text-[clamp(4.5rem,9vw,7.5rem)] leading-[0.82] text-[#A44A32]/45 block">
                {c8.number}
              </span>
              <ChapterMeta chapter={c8} dark />
              <h3 className="font-display text-4xl sm:text-6xl font-light leading-[0.98]">
                {c8.title} — <span className="italic text-[#D8CCB8]">Artist Residency</span>
              </h3>
            </div>
            <div className="lg:col-span-5 chapter-copy-reveal space-y-5">
              <p className="text-[15px] leading-[1.72] text-[#E7DEC9]/82">{c8.summary}</p>
              <ChapterAction slug={c8.slug} dark />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <Link
              to={`/works/${c8.slug}`}
              data-cursor="VIEW"
              className="chapter-img-reveal group md:col-span-7 overflow-hidden border border-[#F7F3EC]/15"
            >
              <img
                src={c8.heroImage}
                alt={c8.heroAlt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="block bg-[#1E1B18] px-4 py-3 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#D8CCB8]">
                View 1 · Curved Glazed Bay Facade
              </span>
            </Link>
            {c8.secondaryImage && (
              <Link
                to={`/works/${c8.slug}`}
                data-cursor="VIEW"
                className="chapter-img-reveal group md:col-span-5 overflow-hidden border border-[#F7F3EC]/15"
              >
                <img
                  src={c8.secondaryImage}
                  alt={c8.secondaryAlt || c8.title}
                  loading="lazy"
                  className="aspect-[16/10] md:h-[calc(100%-40px)] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="block bg-[#1E1B18] px-4 py-3 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#D8CCB8]">
                  View 2 · Perforated Screens &amp; Timber Balconies
                </span>
              </Link>
            )}
          </div>
        </div>
      </article>
    </section>
  )
}
