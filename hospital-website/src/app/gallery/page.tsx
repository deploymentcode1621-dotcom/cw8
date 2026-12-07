'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Source_Serif_4 } from 'next/font/google'

const serif = Source_Serif_4({ subsets: ['latin'], weight: ['600', '700'] })

// ── DATA ─────────────────────────────────────────────────────────────────────
// Images live in /public/images/gallery/
// size controls the card shape on desktop: hero (2x2), wide (2x1), tall (1x2), base (1x1)
// Tip: use wide/hero for landscape photos and tall for portrait photos so nothing gets badly cropped.

const CATEGORIES = ['All', 'Operation Theatre', 'Critical Care', 'Diagnostics', 'Facilities', 'Our Team'] as const

type Category = (typeof CATEGORIES)[number]

type Item = {
  src: string
  title: string
  caption: string
  alt: string
  category: Exclude<Category, 'All'>
  size: 'hero' | 'wide' | 'tall' | 'base'
}

const G = '/images/gallery'

const ITEMS: Item[] = [
  {
    src: `${G}/operation-theatre-overview.jpg`,
    title: 'Modular Operation Theatre',
    caption: 'Sterile, precision-equipped surgical suite with LED lighting and anaesthesia support',
    alt: 'Modular operation theatre with operating table, twin LED surgical lights and anaesthesia machine',
    category: 'Operation Theatre',
    size: 'hero',
  },
  {
    src: `${G}/icu-ventilator.jpg`,
    title: 'ICU Ventilator Support',
    caption: 'Advanced ventilators for round-the-clock respiratory care',
    alt: 'Ventilator with monitor beside an ICU bed',
    category: 'Critical Care',
    size: 'tall',
  },
  {
    src: `${G}/led-surgical-light.jpg`,
    title: 'LED Surgical Lighting',
    caption: 'Shadow-free illumination for every procedure',
    alt: 'Close-up of a multi-head LED surgical light',
    category: 'Operation Theatre',
    size: 'base',
  },
  {
    src: `${G}/nursing-staff.jpg`,
    title: 'Our Nursing Staff',
    caption: 'Caring hands at the heart of every recovery',
    alt: 'Two nursing staff members standing at the operation theatre entrance',
    category: 'Our Team',
    size: 'tall',
  },
  {
    src: `${G}/sonography-room.jpg`,
    title: 'Sonography Room',
    caption: 'Modern ultrasound imaging in a private, comfortable setting',
    alt: 'Ultrasound machine next to an examination bed in the sonography room',
    category: 'Diagnostics',
    size: 'wide',
  },
  {
    src: `${G}/modular-operation-theatre.jpg`,
    title: 'Major Operation Theatre',
    caption: 'Laminar airflow ceiling and seamless antimicrobial flooring',
    alt: 'Major operation theatre with ceiling-mounted surgical lights and operating table',
    category: 'Operation Theatre',
    size: 'tall',
  },
  {
    src: `${G}/general-ward.jpg`,
    title: 'General Ward',
    caption: 'Clean, spacious ward with privacy curtains and a nursing station',
    alt: 'Long general ward with curtained bed bays and nursing station',
    category: 'Facilities',
    size: 'wide',
  },
  {
    src: `${G}/crash-cart-defibrillator.jpg`,
    title: 'Emergency Crash Cart',
    caption: 'Defibrillator and emergency drugs, always within reach',
    alt: 'Emergency crash cart with defibrillator and medicine drawers',
    category: 'Critical Care',
    size: 'base',
  },
  {
    src: `${G}/surgical-instruments.jpg`,
    title: 'Sterile Surgical Instruments',
    caption: 'Carefully sterilised instruments, prepared for every case',
    alt: 'Tray of sterilised stainless steel surgical instruments',
    category: 'Operation Theatre',
    size: 'wide',
  },
  {
    src: `${G}/ultrasound-machine.jpg`,
    title: 'Ultrasound Imaging',
    caption: 'High-resolution scans for accurate diagnosis',
    alt: 'Modern ultrasound machine with dual screens',
    category: 'Diagnostics',
    size: 'tall',
  },
  {
    src: `${G}/icu-entrance.jpg`,
    title: 'Restricted ICU Entry',
    caption: 'Controlled access to protect critically ill patients',
    alt: 'Stainless steel double doors at the ICU entrance',
    category: 'Critical Care',
    size: 'base',
  },
  {
    src: `${G}/operation-theatre-surgical-lights.jpg`,
    title: 'Surgical Suite',
    caption: 'Where expertise meets technology',
    alt: 'Operation theatre with twin surgical lights switched on above the operating table',
    category: 'Operation Theatre',
    size: 'wide',
  },
  {
    src: `${G}/front-desk-team.jpg`,
    title: 'Front Desk Team',
    caption: 'A warm welcome and help at every step',
    alt: 'Front desk staff standing at the reception counter',
    category: 'Our Team',
    size: 'tall',
  },
  {
    src: `${G}/anaesthesia-workstation.jpg`,
    title: 'Anaesthesia Workstation',
    caption: 'Safe, closely monitored anaesthesia for every surgery',
    alt: 'Anaesthesia workstation with breathing circuit and monitor',
    category: 'Operation Theatre',
    size: 'tall',
  },
  {
    src: `${G}/patient-waiting-lounge.jpg`,
    title: 'Family Waiting Lounge',
    caption: 'A calm, comfortable space for families',
    alt: 'Waiting lounge with wooden sofas and a coffee table',
    category: 'Facilities',
    size: 'wide',
  },
  {
    src: `${G}/medical-gas-outlets.jpg`,
    title: 'Central Oxygen Supply',
    caption: 'Piped oxygen, vacuum and medical air at the bedside',
    alt: 'Wall-mounted medical gas outlets with oxygen flowmeter and humidifier',
    category: 'Critical Care',
    size: 'base',
  },
  {
    src: `${G}/surgical-scrub-station.jpg`,
    title: 'Surgical Scrub Station',
    caption: 'Strict hand hygiene before every procedure',
    alt: 'Stainless steel surgical scrub sink',
    category: 'Operation Theatre',
    size: 'base',
  },
  {
    src: `${G}/reception-desk.jpg`,
    title: 'Reception',
    caption: 'Registration and patient help desk',
    alt: 'Hospital reception counter with wooden finish',
    category: 'Facilities',
    size: 'wide',
  },
  {
    src: `${G}/minor-operation-theatre.jpg`,
    title: 'Minor Operation Theatre',
    caption: 'Dedicated suite for day-care and minor procedures',
    alt: 'Minor operation theatre with operating table and LED surgical light',
    category: 'Operation Theatre',
    size: 'tall',
  },
  {
    src: `${G}/multipara-patient-monitor.jpg`,
    title: 'Multipara Patient Monitor',
    caption: 'Continuous tracking of vital signs',
    alt: 'Multipara patient monitor mounted on a medical pendant',
    category: 'Critical Care',
    size: 'base',
  },
  {
    src: `${G}/cssd-autoclave-steriliser.jpg`,
    title: 'CSSD Autoclave',
    caption: 'High-pressure steam sterilisation for complete infection control',
    alt: 'Stainless steel autoclave steriliser in the CSSD',
    category: 'Facilities',
    size: 'base',
  },
  {
    src: `${G}/operation-theatre-operating-table.jpg`,
    title: 'Operating Theatre',
    caption: 'Designed for safety and efficiency',
    alt: 'Operation theatre with electric operating table, instrument trolleys and monitors',
    category: 'Operation Theatre',
    size: 'wide',
  },
  {
    src: `${G}/electrosurgical-unit.jpg`,
    title: 'Electrosurgical Unit',
    caption: 'Precise cutting and coagulation with less blood loss',
    alt: 'Electrosurgical diathermy unit on a stand',
    category: 'Operation Theatre',
    size: 'base',
  },
  {
    src: `${G}/icu-ventilator-bedside.jpg`,
    title: 'Bedside Ventilation',
    caption: 'Life support close to every critical bed',
    alt: 'ICU ventilator positioned at the bedside',
    category: 'Critical Care',
    size: 'base',
  },
  {
    src: `${G}/biomedical-waste-segregation.jpg`,
    title: 'Biomedical Waste Management',
    caption: 'Colour-coded segregation as per safety norms',
    alt: 'Yellow, red, blue and white colour-coded biomedical waste bins',
    category: 'Facilities',
    size: 'wide',
  },
  {
    src: `${G}/ot-control-panel.jpg`,
    title: 'OT Control Panel',
    caption: 'Temperature, humidity, lighting and gas alarms at a glance',
    alt: 'Operation theatre control panel with clock, timer and climate controls',
    category: 'Operation Theatre',
    size: 'base',
  },
  {
    src: `${G}/patient-lift.jpg`,
    title: 'Patient Lift',
    caption: 'Easy, step-free access to every floor',
    alt: 'Stainless steel lift doors in the hospital lobby',
    category: 'Facilities',
    size: 'base',
  },
]

const SPAN: Record<Item['size'], string> = {
  hero: 'sm:col-span-2 sm:row-span-2',
  wide: 'sm:col-span-2',
  tall: 'sm:row-span-2',
  base: '',
}

const COUNTS = ITEMS.reduce<Record<string, number>>(
  (acc, i) => ({ ...acc, [i.category]: (acc[i.category] ?? 0) + 1 }),
  { All: ITEMS.length }
)

// ── PAGE ─────────────────────────────────────────────────────────────────────

export default function GalleryPage() {
  const [active, setActive] = useState<Category>('All')
  const [open, setOpen] = useState<number | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const lastFocusRef = useRef<HTMLElement | null>(null)
  const touchX = useRef<number | null>(null)

  const visible = useMemo(
    () => (active === 'All' ? ITEMS : ITEMS.filter((i) => i.category === active)),
    [active]
  )

  // Changing the filter always closes the lightbox so the index can never point at the wrong photo
  const selectCategory = useCallback((c: Category) => {
    setOpen(null)
    setActive(c)
  }, [])

  const openAt = useCallback((idx: number) => {
    lastFocusRef.current = document.activeElement as HTMLElement | null
    setOpen(idx)
  }, [])

  const close = useCallback(() => {
    setOpen(null)
    // Return focus to the card that opened the lightbox
    requestAnimationFrame(() => lastFocusRef.current?.focus())
  }, [])
  const next = useCallback(() => setOpen((i) => (i === null ? i : (i + 1) % visible.length)), [visible.length])
  const prev = useCallback(
    () => setOpen((i) => (i === null ? i : (i - 1 + visible.length) % visible.length)),
    [visible.length]
  )

  const isOpen = open !== null

  // Keyboard + scroll lock (only re-binds when the lightbox opens/closes or the list changes)
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeBtnRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, close, next, prev])

  // Preload neighbouring images so next/prev feels instant
  useEffect(() => {
    if (open === null || visible.length < 2) return
    ;[(open + 1) % visible.length, (open - 1 + visible.length) % visible.length].forEach((i) => {
      const img = new Image()
      img.src = visible[i].src
    })
  }, [open, visible])

  const current = open !== null ? visible[open] : null

  return (
    <>
      <style>{`
        @keyframes galUp { from { opacity: 0; transform: translateY(22px) } to { opacity: 1; transform: none } }
        @keyframes galFade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes galPulse { 0%,100% { opacity: .4; transform: scale(1) } 50% { opacity: 1; transform: scale(1.35) } }
        .gal-up { animation: galUp .8s cubic-bezier(.22,1,.36,1) both }
        .gal-fade { animation: galFade .3s ease both }
        @media (prefers-reduced-motion: reduce) {
          .gal-up, .gal-fade { animation: none }
          .gal-pulse { animation: none !important }
        }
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
            <span
              className="gal-pulse h-1.5 w-1.5 rounded-full bg-[#2fd8a5]"
              style={{ animation: 'galPulse 1.6s ease-in-out infinite' }}
            />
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
            Step inside Patil Multispeciality Hospital, Latur. Explore our modular operation theatres, critical care,
            diagnostics and the dedicated people behind every patient&apos;s care.
          </p>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="bg-[#F8FAFC] pb-24 pt-14" aria-label="Photo gallery">
        <div className="mx-auto max-w-7xl px-4">
          {/* Filters */}
          <div className="mb-16 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter photos by category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => selectCategory(c)}
                aria-pressed={c === active}
                className={`inline-flex items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-semibold shadow-sm outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#0891B2] focus-visible:ring-offset-2 ${
                  c === active
                    ? 'border-[#0A1628] bg-[#0A1628] text-white shadow-lg shadow-[#0A1628]/20'
                    : 'border-gray-200 bg-white text-[#0A1628] hover:border-[#0891B2] hover:text-[#0891B2]'
                }`}
              >
                {c}
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] tabular-nums ${
                    c === active ? 'bg-white/15 text-white' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {COUNTS[c] ?? 0}
                </span>
              </button>
            ))}
          </div>

          {/* Bento grid (keyed by filter so the entrance animation replays on change) */}
          <div
            key={active}
            className="grid auto-rows-[260px] grid-flow-dense grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {visible.map((item, idx) => (
              <figure
                key={item.src}
                role="button"
                tabIndex={0}
                aria-label={`Open photo: ${item.title}`}
                onClick={() => openAt(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    openAt(idx)
                  }
                }}
                className={`gal-up group relative m-0 cursor-pointer overflow-hidden rounded-3xl bg-[#0A1628] shadow-md outline-none transition-shadow duration-300 hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-[#0891B2] focus-visible:ring-offset-2 ${SPAN[item.size]}`}
                style={{ animationDelay: `${Math.min(idx, 8) * 70}ms` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  loading={idx < 4 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110 group-focus-visible:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/90 via-[#0A1628]/15 to-transparent transition-opacity duration-300" />
                <div className="absolute inset-0 bg-[#0C6E91]/0 transition-colors duration-500 group-hover:bg-[#0C6E91]/25" />

                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2fd8a5]" />
                  {item.category}
                </span>

                <span
                  aria-hidden="true"
                  className="absolute right-5 top-5 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-white text-[#0A1628] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4" />
                  </svg>
                </span>

                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-6 text-white transition-transform duration-500 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                  <h3
                    className={`${serif.className} text-lg font-bold leading-snug sm:text-xl ${
                      item.size === 'hero' ? 'sm:text-3xl' : ''
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1 max-h-0 overflow-hidden text-[13px] leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-16 group-hover:opacity-100 group-focus-visible:max-h-16 group-focus-visible:opacity-100">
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
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return
            const dx = e.changedTouches[0].clientX - touchX.current
            touchX.current = null
            if (Math.abs(dx) > 50) {
              if (dx < 0) next()
              else prev()
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white outline-none transition-colors hover:bg-white hover:text-[#0A1628] focus-visible:ring-2 focus-visible:ring-[#2fd8a5]"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          {visible.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-2xl text-white outline-none transition-colors hover:bg-[#2fd8a5] hover:text-[#0A1628] focus-visible:ring-2 focus-visible:ring-[#2fd8a5] sm:left-6"
            >
              ‹
            </button>
          )}

          <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[62vh] overflow-hidden rounded-3xl border border-white/15 bg-[#0A1628] shadow-2xl shadow-black/50 sm:h-[68vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={current.src}
                src={current.src}
                alt={current.alt}
                className="gal-fade h-full w-full object-contain"
              />
            </div>
            <div className="mt-5 text-center text-white">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2fd8a5]">{current.category}</span>
              <h3 className={`${serif.className} mt-1.5 text-2xl font-bold`}>{current.title}</h3>
              <p className="mt-1 text-sm text-white/65">{current.caption}</p>
              <p className="mt-3 text-xs font-semibold tabular-nums tracking-widest text-white/40" aria-live="polite">
                {String((open ?? 0) + 1).padStart(2, '0')} / {String(visible.length).padStart(2, '0')}
              </p>
            </div>
          </div>

          {visible.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-2xl text-white outline-none transition-colors hover:bg-[#2fd8a5] hover:text-[#0A1628] focus-visible:ring-2 focus-visible:ring-[#2fd8a5] sm:right-6"
            >
              ›
            </button>
          )}
        </div>
      )}
    </>
  )
}
