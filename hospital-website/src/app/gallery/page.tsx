'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Source_Serif_4 } from 'next/font/google'

const serif = Source_Serif_4({ subsets: ['latin'], weight: ['600', '700'] })

// ── DATA ─────────────────────────────────────────────────────────────────────
// Images live in /public/images/gallery/
// size controls the card shape on desktop: hero (2x2), wide (2x1), tall (1x2), base (1x1)
// Tip: use wide/hero for landscape photos and tall for portrait photos so nothing gets badly cropped.

const CATEGORIES = [
  'All',
  'Operation Theatre',
  'ICU & Critical Care',
  'Diagnostics',
  'Patient Services',
  'Safety & Hygiene',
  'Our Team',
] as const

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

// Video + poster live in /public/video/ (change these paths if your folder is named differently, e.g. /videos/)
const VIDEO_SRC = '/video/lighting-building.mp4'
const VIDEO_POSTER = '/video/lighting-building-poster.jpg'

// Quick-jump cards beside the video (counts are calculated from ITEMS)
const HIGHLIGHTS: { label: string; category: Exclude<Category, 'All'> }[] = [
  { label: 'Operation Theatre', category: 'Operation Theatre' },
  { label: 'ICU', category: 'ICU & Critical Care' },
  { label: 'Patient Services', category: 'Patient Services' },
  { label: 'Safety', category: 'Safety & Hygiene' },
  { label: 'Diagnostics', category: 'Diagnostics' },
  { label: 'Team', category: 'Our Team' },
]

const ITEMS: Item[] = [
  // Row mix is tuned for the 4-column bento layout; grid-flow-dense fills any gaps.
  { src: `${G}/operation-theatre-overview.jpg`, title: 'Modular Operation Theatre', caption: 'Sterile, precision-equipped surgical suite with LED lighting and anaesthesia support', alt: 'Modular operation theatre with operating table, twin LED surgical lights and anaesthesia machine', category: 'Operation Theatre', size: 'hero' },
  { src: `${G}/icu-ventilator.jpg`, title: 'ICU Ventilator Support', caption: 'Advanced ventilators for round-the-clock respiratory care', alt: 'Ventilator with monitor beside an ICU bed', category: 'ICU & Critical Care', size: 'tall' },
  { src: `${G}/sterile-zone.jpg`, title: 'Sterile Zone', caption: 'Restricted entry to keep surgical areas infection-free', alt: 'Sterile Zone, do not enter sign on a stainless steel door', category: 'Safety & Hygiene', size: 'base' },
  { src: `${G}/main-reception.jpg`, title: 'Main Reception', caption: 'Registration, enquiries and a spacious waiting hall', alt: 'Wooden main reception counter with waiting hall seating', category: 'Patient Services', size: 'wide' },
  { src: `${G}/nursing-staff.jpg`, title: 'Our Nursing Staff', caption: 'Caring hands at the heart of every recovery', alt: 'Two nursing staff members standing at the operation theatre entrance', category: 'Our Team', size: 'tall' },
  { src: `${G}/icu-ward.jpg`, title: 'Intensive Care Unit', caption: 'Curtained ICU beds with a central nursing station for constant monitoring', alt: 'Intensive care unit with curtained bed bays and nursing station', category: 'ICU & Critical Care', size: 'wide' },
  { src: `${G}/modular-operation-theatre.jpg`, title: 'Major Operation Theatre', caption: 'Laminar airflow ceiling and seamless antimicrobial flooring', alt: 'Major operation theatre with ceiling-mounted surgical lights and operating table', category: 'Operation Theatre', size: 'tall' },
  { src: `${G}/sonography-room.jpg`, title: 'Sonography Room', caption: 'Modern ultrasound imaging in a private, comfortable setting', alt: 'Ultrasound machine next to an examination bed in the sonography room', category: 'Diagnostics', size: 'wide' },
  { src: `${G}/casualty-emergency.jpg`, title: 'Casualty & Emergency', caption: 'Immediate care when every minute counts', alt: 'Entrance door to the casualty department', category: 'Patient Services', size: 'tall' },
  { src: `${G}/crash-cart-defibrillator.jpg`, title: 'Emergency Crash Cart', caption: 'Defibrillator and emergency drugs, always within reach', alt: 'Emergency crash cart with defibrillator and medicine drawers', category: 'ICU & Critical Care', size: 'base' },
  { src: `${G}/major-operation-theatre.jpg`, title: 'Surgical Suite', caption: 'Anaesthesia, monitoring and lighting arranged around the patient', alt: 'Wide view of the operation theatre with anaesthesia machine, operating table and surgical lights', category: 'Operation Theatre', size: 'wide' },
  { src: `${G}/cssd-autoclave-steriliser.jpg`, title: 'CSSD Autoclave', caption: 'High-pressure steam sterilisation for complete infection control', alt: 'Stainless steel autoclave steriliser in the CSSD', category: 'Safety & Hygiene', size: 'base' },
  { src: `${G}/ultrasound-machine.jpg`, title: 'Ultrasound Imaging', caption: 'High-resolution scans for accurate diagnosis', alt: 'Modern ultrasound machine with dual screens', category: 'Diagnostics', size: 'tall' },
  { src: `${G}/family-lounge.jpg`, title: 'Family Lounge', caption: 'A bright, calm space for families to rest', alt: 'Family lounge with wooden sofas, coffee table and wood-panelled walls', category: 'Patient Services', size: 'tall' },
  { src: `${G}/surgical-instruments.jpg`, title: 'Sterile Surgical Instruments', caption: 'Carefully sterilised instruments, prepared for every case', alt: 'Tray of sterilised stainless steel surgical instruments', category: 'Operation Theatre', size: 'wide' },
  { src: `${G}/icu-entrance.jpg`, title: 'Restricted ICU Entry', caption: 'Controlled access to protect critically ill patients', alt: 'Stainless steel double doors at the ICU entrance', category: 'ICU & Critical Care', size: 'base' },
  { src: `${G}/front-desk-team.jpg`, title: 'Front Desk Team', caption: 'A warm welcome and help at every step', alt: 'Front desk staff standing at the reception counter', category: 'Our Team', size: 'tall' },
  { src: `${G}/hospital-emergency-codes.jpg`, title: 'Emergency Preparedness', caption: 'Emergency codes and first-aid protocols displayed for every staff member', alt: 'Notice board showing hospital emergency codes and needle-stick injury protocol', category: 'Safety & Hygiene', size: 'wide' },
  { src: `${G}/ot-ceiling-pendants.jpg`, title: 'Ceiling-Mounted Pendants', caption: 'Gas, power and monitors kept off the floor for a safer theatre', alt: 'Operation theatre with ceiling-mounted medical pendants and surgical lights', category: 'Operation Theatre', size: 'tall' },
  { src: `${G}/admin-billing.jpg`, title: 'Admin & Billing', caption: 'Quick, transparent billing and insurance help', alt: 'Wooden admin and billing counter', category: 'Patient Services', size: 'base' },
  { src: `${G}/medical-gas-outlets.jpg`, title: 'Central Oxygen Supply', caption: 'Piped oxygen, vacuum and medical air at the bedside', alt: 'Wall-mounted medical gas outlets with oxygen flowmeter and humidifier', category: 'ICU & Critical Care', size: 'base' },
  { src: `${G}/operation-theatre-surgical-lights.jpg`, title: 'Operating Theatre', caption: 'Where expertise meets technology', alt: 'Operation theatre with twin surgical lights switched on above the operating table', category: 'Operation Theatre', size: 'wide' },
  { src: `${G}/hand-hygiene-scrub-area.jpg`, title: 'Hand Hygiene', caption: 'WHO hand-washing protocol at every scrub area', alt: 'WHO hand-wash poster above a Scrub Area sign', category: 'Safety & Hygiene', size: 'base' },
  { src: `${G}/medical-store.jpg`, title: 'In-House Medical Store', caption: 'Medicines available on site, round the clock', alt: 'Medical store service window', category: 'Patient Services', size: 'base' },
  { src: `${G}/anaesthesia-workstation.jpg`, title: 'Anaesthesia Workstation', caption: 'Safe, closely monitored anaesthesia for every surgery', alt: 'Anaesthesia workstation with breathing circuit and monitor', category: 'Operation Theatre', size: 'tall' },
  { src: `${G}/floor-reception-staff.jpg`, title: 'Always Here to Help', caption: 'Friendly staff at every floor reception', alt: 'Staff member at a floor reception desk with waiting chairs', category: 'Our Team', size: 'tall' },
  { src: `${G}/patient-waiting-lounge.jpg`, title: 'Waiting Lounge', caption: 'Comfortable seating for patients and visitors', alt: 'Waiting lounge with wooden sofas and a coffee table', category: 'Patient Services', size: 'wide' },
  { src: `${G}/icu-ventilator-bedside.jpg`, title: 'Bedside Ventilation', caption: 'Life support close to every critical bed', alt: 'ICU ventilator positioned at the bedside', category: 'ICU & Critical Care', size: 'base' },
  { src: `${G}/biomedical-waste-segregation.jpg`, title: 'Biomedical Waste Management', caption: 'Colour-coded segregation as per safety norms', alt: 'Yellow, red, blue and white colour-coded biomedical waste bins', category: 'Safety & Hygiene', size: 'wide' },
  { src: `${G}/operation-theatre-two.jpg`, title: 'Second Operation Theatre', caption: 'Fully equipped to keep surgical schedules running smoothly', alt: 'Second operation theatre with operating table and ceiling pendant monitor', category: 'Operation Theatre', size: 'wide' },
  { src: `${G}/multipara-patient-monitor.jpg`, title: 'Multipara Patient Monitor', caption: 'Continuous tracking of vital signs', alt: 'Multipara patient monitor mounted on a medical pendant', category: 'ICU & Critical Care', size: 'base' },
  { src: `${G}/minor-operation-theatre.jpg`, title: 'Minor Operation Theatre', caption: 'Dedicated suite for day-care and minor procedures', alt: 'Minor operation theatre with operating table and LED surgical light', category: 'Operation Theatre', size: 'tall' },
  { src: `${G}/fire-safety.jpg`, title: 'Fire Safety', caption: 'Extinguishers and RACE/PASS guidance on every floor', alt: 'Fire extinguisher beside a fire safety instruction chart', category: 'Safety & Hygiene', size: 'base' },
  { src: `${G}/led-surgical-light.jpg`, title: 'LED Surgical Lighting', caption: 'Shadow-free illumination for every procedure', alt: 'Close-up of a multi-head LED surgical light', category: 'Operation Theatre', size: 'base' },
  { src: `${G}/surgical-scrub-station.jpg`, title: 'Surgical Scrub Station', caption: 'Strict hand hygiene before every procedure', alt: 'Stainless steel surgical scrub sink', category: 'Safety & Hygiene', size: 'base' },
  { src: `${G}/electrosurgical-unit.jpg`, title: 'Electrosurgical Unit', caption: 'Precise cutting and coagulation with less blood loss', alt: 'Electrosurgical diathermy unit with foot pedals', category: 'Operation Theatre', size: 'base' },
  { src: `${G}/patient-lift.jpg`, title: 'Patient Lift', caption: 'Easy, step-free access to every floor', alt: 'Stainless steel lift doors in the hospital lobby', category: 'Patient Services', size: 'base' },
  { src: `${G}/floor-scrubber-machine.jpg`, title: 'Mechanised Cleaning', caption: 'Floor scrubbers keep every corridor spotless', alt: 'Blue automatic floor scrubber machine', category: 'Safety & Hygiene', size: 'base' },
  { src: `${G}/ot-entrance.jpg`, title: 'OT Entrance', caption: 'Airtight doors separate the sterile theatre complex', alt: 'Stainless steel double doors at the operation theatre entrance', category: 'Operation Theatre', size: 'base' },
  { src: `${G}/ot-control-panel.jpg`, title: 'OT Control Panel', caption: 'Temperature, humidity, lighting and gas alarms at a glance', alt: 'Operation theatre control panel with clock, timer and climate controls', category: 'Operation Theatre', size: 'base' },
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
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  // Autoplay the featured video (muted), unless the visitor prefers reduced motion
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    v.play().catch(() => {})
  }, [])

  const toggleVideo = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }, [])

  const visible = useMemo(
    () => (active === 'All' ? ITEMS : ITEMS.filter((i) => i.category === active)),
    [active]
  )

  // Changing the filter always closes the lightbox so the index can never point at the wrong photo
  const selectCategory = useCallback((c: Category) => {
    setOpen(null)
    setActive(c)
  }, [])

  // Highlight cards: switch filter, then scroll to the grid
  const jumpTo = useCallback(
    (c: Category) => {
      selectCategory(c)
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      document.getElementById('gallery')?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
    },
    [selectCategory]
  )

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
    videoRef.current?.pause()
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
            Step inside Patil Multispeciality Hospital, Latur. Explore our modular operation theatres, ICU, diagnostics,
            patient services, safety standards and the dedicated people behind every patient&apos;s care.
          </p>
        </div>
      </section>

      {/* ── FEATURED VIDEO (portrait clip, shown in a tall card beside the intro) ── */}
      <section className="bg-[#F8FAFC] pt-16" aria-labelledby="video-heading">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-[minmax(0,1fr)_300px] lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16">
          {/* Text */}
          <div className="gal-up order-2 md:order-1" style={{ animationDelay: '.1s' }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0891B2]/20 bg-[#0891B2]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0891B2]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2fd8a5]" />
              Our Hospital at Night
            </span>
            <h2
              id="video-heading"
              className={`${serif.className} mt-5 text-3xl font-bold leading-tight tracking-tight text-[#0A1628] sm:text-4xl lg:text-5xl`}
            >
              A Landmark of Care, <span className="text-[#0891B2]">Shining in Latur</span>
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-gray-600 sm:text-base">
              Lit up and welcoming, Patil Multispeciality Hospital brings modular operation theatres, intensive care,
              diagnostics and a caring team together under one roof, right here in Latur.
            </p>

            <ul className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
              {HIGHLIGHTS.map((h) => (
                <li key={h.label}>
                  <button
                    type="button"
                    onClick={() => jumpTo(h.category)}
                    className="group flex w-full flex-col rounded-2xl border border-gray-200 bg-white px-4 py-3.5 text-left shadow-sm outline-none transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0891B2] hover:shadow-md focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                  >
                    <span className={`${serif.className} text-2xl font-bold text-[#0A1628]`}>{COUNTS[h.category] ?? 0}</span>
                    <span className="mt-0.5 text-[12.5px] font-semibold text-gray-500 transition-colors group-hover:text-[#0891B2]">
                      {h.label} photos →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Video card (9:16, matches the portrait clip so nothing is cropped) */}
          <div className="gal-up order-1 mx-auto w-full max-w-[320px] md:order-2 md:max-w-none" style={{ animationDelay: '.2s' }}>
            <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] border border-white/60 bg-[#0A1628] shadow-2xl shadow-[#0A1628]/30 ring-1 ring-[#0A1628]/10">
              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover"
                src={VIDEO_SRC}
                poster={VIDEO_POSTER}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Night-time video of the Patil Multispeciality Hospital building decorated with lights"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1628]/85 via-transparent to-transparent" />

              <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-black/35 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                <span
                  className="gal-pulse h-1.5 w-1.5 rounded-full bg-[#2fd8a5]"
                  style={{ animation: playing ? 'galPulse 1.6s ease-in-out infinite' : 'none' }}
                />
                {playing ? 'Playing' : 'Paused'}
              </span>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                <div>
                  <p className={`${serif.className} text-lg font-bold leading-snug`}>Patil Multispeciality Hospital</p>
                  <p className="text-xs text-white/70">Latur, Maharashtra</p>
                </div>
                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={playing ? 'Pause video' : 'Play video'}
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#0A1628] shadow-lg outline-none transition-transform duration-300 hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#2fd8a5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1628]"
                >
                  {playing ? (
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
                    </svg>
                  ) : (
                    <svg className="ml-0.5 h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="scroll-mt-24 bg-[#F8FAFC] pb-24 pt-16" aria-label="Photo gallery">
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
