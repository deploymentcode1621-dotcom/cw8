'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Source_Serif_4 } from 'next/font/google'

const serif = Source_Serif_4({ subsets: ['latin'], weight: ['600', '700'] })

// ── DATA ─────────────────────────────────────────────────────────────────────
// size controls the card shape on desktop: hero (2x2), wide (2x1), tall (1x2), base (1x1)

type Category = 'All' | 'Facilities' | 'Departments' | 'Our Team'

type Item = {
  src: string
  title: string
  caption: string
  category: Exclude<Category, 'All'>
  size: 'hero' | 'wide' | 'tall' | 'base'
}

const ITEMS: Item[] = [
  { src: '/images/Operation Theater.jpeg', title: 'Modular Operation Theatre', caption: 'Sterile, precision-equipped surgical suites', category: 'Facilities', size: 'hero' },
  { src: '/images/Neurology.png', title: 'Neurology', caption: 'Advanced brain & spine care', category: 'Departments', size: 'base' },
  { src: '/images/Oncology.png', title: 'Oncology', caption: 'Compassionate cancer care', category: 'Departments', size: 'base' },
  { src: '/images/Team.jpeg', title: 'Our Medical Team', caption: 'Experienced specialists, one shared mission', category: 'Our Team', size: 'wide' },
  { src: '/images/Ventilator.jpeg', title: 'Critical Care & Ventilation', caption: 'Round-the-clock intensive support', category: 'Facilities', size: 'tall' },
  { src: '/images/Orthopedics.png', title: 'Orthopedics', caption: 'Bone, joint & mobility restoration', category: 'Departments', size: 'base' },
  { src: '/images/Pediatrics.png', title: 'Pediatrics', caption: 'Gentle care for our youngest patients', category: 'Departments', size: 'base' },
  { src: '/images/operation-room.jpeg', title: 'Surgical Suite', caption: 'Where expertise meets technology', category: 'Facilities', size: 'wide' },
  { src: '/images/Staff.jpg', title: 'Nursing & Support Staff', caption: 'The heart of patient care', category: 'Our Team', size: 'tall' },
  { src: '/images/Patil-img.png', title: 'Patil Multispeciality Hospital', caption: 'Advanced care, right here in Latur', category: 'Facilities', size: 'wide' },
  { src: '/images/OT.jpg', title: 'Operating Theatre', caption: 'Designed for safety and efficiency', category: 'Facilities', size: 'wide' },
]

const CATEGORIES: Category[] = ['All', 'Facilities', 'Departments', 'Our Team']

const SPAN: Record<Item['size'], string> = {
  hero: 'sm:col-span-2 sm:row-span-2',
  wide: 'sm:col-span-2',
  tall: 'sm:row-span-2',
  base: '',
}

// ── PAGE ─────────────────────────────────────────────────────────────────────

export default function GalleryPage() {
  const [active, setActive] = useState<Category>('All')
  const [open, setOpen] = useState<number | null>(null)

  const visible = useMemo(
    () => (active === 'All' ? ITEMS : ITEMS.filter((i) => i.category === active)),
    [active]
  )

  const close = useCallback(() => setOpen(null), [])
  const next = useCallback(() => setOpen((i) => (i === null ? i : (i + 1) % visible.length)), [visible.length])
  const prev = useCallback(
    () => setOpen((i) => (i === null ? i : (i - 1 + visible.length) % visible.length)),
    [visible.length]
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, close, next, prev])

  const current = open !== null ? visible[open] : null

  return (
    <>
      <style>{`
        @keyframes galUp { from { opacity: 0; transform: translateY(22px) } to { opacity: 1; transform: none } }
        @keyframes galFade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes galPulse { 0%,100% { opacity: .4; transform: scale(1) } 50% { opacity: 1; transform: scale(1.35) } }
        .gal-up { animation: galUp .8s cubic-bezier(.22,1,.36,1) both }
        .gal-fade { animation: galFade .3s ease both }
        @media (prefers-reduced-motion: reduce) { .gal-up, .gal-fade { animation: none } }
      `}</style>

      {/* ── HEADER ── */}
      <section
        className="relative overflow-hidden pb-20 pt-28 text-center text-white"
        style={{ background: 'linear-gradient(160deg, #0A1628 0%, #0B2A45 55%, #0C4A66 100%)' }}
      >
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#2fd8a5]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#7FD8F0]/10 blur-3xl" />

        <div className="relative mx-auto max-w-3xl px-4">
          <span
            className="gal-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7FD8F0] backdrop-blur-sm"
            style={{ animationDelay: '.05s' }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#2fd8a5]" style={{ animation: 'galPulse 1.6s ease-in-out infinite' }} />
            Hospital Gallery
          </span>
          <h1
            className={`${serif.className} gal-up mt-6 text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl`}
            style={{ animationDelay: '.15s' }}
          >
            A Glimpse Into <span className="text-[#2fd8a5]">Excellence</span>
          </h1>
          <p
            className="gal-up mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-base"
            style={{ animationDelay: '.25s' }}
          >
            Explore our facilities, specialist departments and the dedicated people behind every patient&apos;s care.
          </p>
        </div>
      </section>

      {/* ── GALLERY ── */}
<section className="bg-[#F8FAFC] pb-24 pt-14" aria-label="Photo gallery">        <div className="mx-auto max-w-7xl px-4">
          {/* Filters */}
          <div className="mb-16 flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full border px-6 py-2.5 text-sm font-semibold shadow-sm transition-all duration-300 ${
                  c === active
                    ? 'border-[#0A1628] bg-[#0A1628] text-white shadow-lg shadow-[#0A1628]/20'
                    : 'border-gray-200 bg-white text-[#0A1628] hover:border-[#0891B2] hover:text-[#0891B2]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Bento grid */}
          <div className="grid auto-rows-[260px] grid-flow-dense grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((item, idx) => (
              <figure
                key={item.src}
                onClick={() => setOpen(idx)}
                onKeyDown={(e) => e.key === 'Enter' && setOpen(idx)}
                tabIndex={0}
                className={`gal-up group relative m-0 cursor-pointer overflow-hidden rounded-3xl bg-[#0A1628] shadow-md outline-none transition-shadow duration-300 hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-[#0891B2] ${SPAN[item.size]}`}
                style={{ animationDelay: `${Math.min(idx, 8) * 70}ms` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={encodeURI(item.src)}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/90 via-[#0A1628]/15 to-transparent transition-opacity duration-300" />
                <div className="absolute inset-0 bg-[#0C6E91]/0 transition-colors duration-500 group-hover:bg-[#0C6E91]/25" />

                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2fd8a5]" />
                  {item.category}
                </span>

                <span className="absolute right-5 top-5 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-white text-[#0A1628] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4" />
                  </svg>
                </span>

                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-6 text-white transition-transform duration-500 group-hover:translate-y-0">
                  <h3 className={`${serif.className} text-lg font-bold leading-snug sm:text-xl ${item.size === 'hero' ? 'sm:text-3xl' : ''}`}>
                    {item.title}
                  </h3>
                  <p className="mt-1 max-h-0 overflow-hidden text-[13px] leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-16 group-hover:opacity-100">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="mb-5 text-[15px] text-gray-500">Want to see our facilities in person?</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0A1628] px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#13223b]"
            >
              Book a Visit
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── LIGHTBOX ── */}
      {current && (
        <div
          className="gal-fade fixed inset-0 z-[100] flex items-center justify-center bg-[#050d1a]/95 p-4 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <button
            onClick={close}
            aria-label="Close"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-[#0A1628]"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prev() }}
            aria-label="Previous"
            className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-2xl text-white transition-colors hover:bg-[#2fd8a5] hover:text-[#0A1628] sm:left-6"
          >
            ‹
          </button>

          <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[62vh] overflow-hidden rounded-3xl border border-white/15 bg-[#0A1628] shadow-2xl shadow-black/50 sm:h-[68vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={encodeURI(current.src)} alt={current.title} className="h-full w-full object-contain" />
            </div>
            <div className="mt-5 text-center text-white">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2fd8a5]">{current.category}</span>
              <h3 className={`${serif.className} mt-1.5 text-2xl font-bold`}>{current.title}</h3>
              <p className="mt-1 text-sm text-white/65">{current.caption}</p>
              <p className="mt-3 text-xs font-semibold tabular-nums tracking-widest text-white/40">
                {String((open ?? 0) + 1).padStart(2, '0')} / {String(visible.length).padStart(2, '0')}
              </p>
            </div>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); next() }}
            aria-label="Next"
            className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-2xl text-white transition-colors hover:bg-[#2fd8a5] hover:text-[#0A1628] sm:right-6"
          >
            ›
          </button>
        </div>
      )}
    </>
  )
}