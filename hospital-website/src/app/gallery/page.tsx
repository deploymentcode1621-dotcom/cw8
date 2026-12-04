'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Source_Serif_4 } from 'next/font/google'

const serif = Source_Serif_4({ subsets: ['latin'], weight: ['600', '700'] })

// ── DATA ─────────────────────────────────────────────────────────────
// File names must match public/images exactly, including capital letters.

type Category = 'Our Hospital' | 'Operation Theatre & ICU' | 'Medical Equipment' | 'Departments' | 'Our Team'

type Item = { file: string; title: string; category: Category }

const ITEMS: Item[] = [
  // Our Hospital
  { file: 'Patil-img.png', title: 'Patil Multispeciality Hospital', category: 'Our Hospital' },
  { file: 'hospital-building.jpeg', title: 'Hospital Building', category: 'Our Hospital' },
  { file: 'hospital-facility.jpeg', title: 'Scanning Room', category: 'Our Hospital' },
  { file: 'OT.jpg', title: 'Patient Care Area', category: 'Our Hospital' },
  { file: 'Washbesan.JPG', title: 'Hand Wash Station', category: 'Our Hospital' },
  { file: 'Toilet.JPG', title: 'Washroom', category: 'Our Hospital' },
  { file: 'Distbun.JPG', title: 'Colour-Coded Waste Bins', category: 'Our Hospital' },
  { file: 'Banner.JPG', title: 'Biomedical Waste Guidelines', category: 'Our Hospital' },
  { file: 'Heart-care.jpg', title: 'Heart Care', category: 'Our Hospital' },

  // Operation Theatre & ICU
  { file: 'Operation Theater.jpeg', title: 'Modular Operation Theatre', category: 'Operation Theatre & ICU' },
  { file: 'operation-room.jpeg', title: 'Surgical Suite', category: 'Operation Theatre & ICU' },
  { file: 'theator.JPG', title: 'Operation Table & Lights', category: 'Operation Theatre & ICU' },
  { file: 'Operation Theator.JPG', title: 'Operation Theatre', category: 'Operation Theatre & ICU' },
  { file: 'ICU Door.JPG', title: 'ICU Entrance', category: 'Operation Theatre & ICU' },
  { file: 'Electric.JPG', title: 'Theatre Control Panel', category: 'Operation Theatre & ICU' },

  // Medical Equipment
  { file: 'Ventilator.jpeg', title: 'Critical Care Ventilator', category: 'Medical Equipment' },
  { file: 'ventilator.JPG', title: 'Ventilator & Monitor', category: 'Medical Equipment' },
  { file: 'bipap machine.jpg', title: 'BiPAP Machine', category: 'Medical Equipment' },
  { file: 'defibrillator.jpeg', title: 'Bedside Monitoring Equipment', category: 'Medical Equipment' },
  { file: 'ECG.jpg', title: 'ECG Monitoring', category: 'Medical Equipment' },
  { file: 'Multiparameter.jpeg', title: 'Multiparameter Monitor', category: 'Medical Equipment' },
  { file: 'Infusion pump.jpeg', title: 'Infusion Pump', category: 'Medical Equipment' },
  { file: 'Machin.JPG', title: 'Anaesthesia Workstation', category: 'Medical Equipment' },
  { file: 'Machin 2.JPG', title: 'Equipment Trolley', category: 'Medical Equipment' },
  { file: 'Machin3.JPG', title: 'Mobile Medical Unit', category: 'Medical Equipment' },
  { file: 'Vaccum.JPG', title: 'Steriliser Unit', category: 'Medical Equipment' },
  { file: 'Humidifier.JPG', title: 'Oxygen Humidifier', category: 'Medical Equipment' },
  { file: 'S-kumar.JPG', title: 'Medical Gas Outlets', category: 'Medical Equipment' },
  { file: 'Series.JPG', title: 'Surgical Instrument Tray', category: 'Medical Equipment' },
  { file: 'medicene tray.JPG', title: 'Medicine Trolley', category: 'Medical Equipment' },

  // Departments
  { file: 'Cardiology.png', title: 'Cardiology', category: 'Departments' },
  { file: 'Neurology.png', title: 'Neurology', category: 'Departments' },
  { file: 'Oncology.png', title: 'Oncology', category: 'Departments' },
  { file: 'Orthopedics.png', title: 'Orthopedics', category: 'Departments' },
  { file: 'Pediatrics.png', title: 'Pediatrics', category: 'Departments' },
  { file: 'Gynecology.png', title: 'Gynecology', category: 'Departments' },

  // Our Team
  { file: 'Team.jpeg', title: 'Our Medical Team', category: 'Our Team' },
  { file: 'Staff.jpg', title: 'Nursing & Support Staff', category: 'Our Team' },
  { file: 'Doctor-img.png', title: 'Our Doctor', category: 'Our Team' },
  { file: 'Doctor-img.jpeg', title: 'Patient Consultation', category: 'Our Team' },
]

// shape: photo = landscape, upright = tall (shown uncropped), icon = square artwork
const SECTIONS: { name: Category; intro: string; shape: 'photo' | 'upright' | 'icon' }[] = [
  { name: 'Our Hospital', intro: 'The building and spaces that welcome patients and families.', shape: 'photo' },
  { name: 'Operation Theatre & ICU', intro: 'Where surgery and intensive care take place.', shape: 'photo' },
  { name: 'Medical Equipment', intro: 'The equipment our staff work with every day.', shape: 'upright' },
  { name: 'Departments', intro: 'Our areas of specialist care.', shape: 'icon' },
  { name: 'Our Team', intro: 'The people behind every patient’s care.', shape: 'photo' },
]

const SHAPE = {
  photo: { grid: 'sm:grid-cols-2 lg:grid-cols-3', frame: 'aspect-[4/3]', image: 'object-cover' },
  upright: { grid: 'grid-cols-2 lg:grid-cols-4', frame: 'aspect-[3/4]', image: 'object-contain p-2' },
  icon: { grid: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6', frame: 'aspect-square', image: 'object-contain p-3' },
}

const url = (file: string) => encodeURI(`/images/${file}`)

// ── PAGE ─────────────────────────────────────────────────────────────

export default function GalleryPage() {
  const [active, setActive] = useState<Category | 'All'>('All')
  const [open, setOpen] = useState<number | null>(null)
  const touchX = useRef<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const sections = SECTIONS.filter((s) => active === 'All' || s.name === active)
  // Same order as on screen, so the lightbox arrows follow the page.
  const visible = sections.flatMap((s) => ITEMS.filter((i) => i.category === s.name))
  const total = visible.length
  const isOpen = open !== null
  const current = open !== null ? visible[open] : null

  const close = useCallback(() => setOpen(null), [])
  const move = useCallback(
    (step: number) => setOpen((i) => (i === null ? i : (i + step + total) % total)),
    [total]
  )

  useEffect(() => {
    if (!isOpen) return
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      previous?.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, close, move])

  return (
    <>
      {/* ── HEADER ── */}
      <header className="relative isolate overflow-hidden bg-[#06202E] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url('Patil-img.png')} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06202E] via-[#06202E]/85 to-[#06202E]/40" />
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-32">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#5EEAD4]">
            <span className="h-px w-10 bg-[#5EEAD4]" />
            Hospital Gallery
          </p>
          <h1 className={`${serif.className} mt-5 max-w-2xl text-4xl font-bold leading-tight sm:text-6xl`}>
            Inside Patil Multispeciality Hospital
          </h1>
          <p className="mt-5 max-w-lg leading-relaxed text-white/75">
            Take a look at our spaces, equipment, departments and people before you visit us in Latur.
          </p>
        </div>
      </header>

      {/* ── FILTERS ── change top-0 if your navbar is fixed */}
      <nav className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur" aria-label="Gallery categories">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3">
          {(['All', ...SECTIONS.map((s) => s.name)] as const).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={active === name}
              onClick={() => setActive(name)}
              className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                active === name ? 'bg-[#0F766E] text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {name}
              <span className="ml-2 text-xs opacity-60">
                {name === 'All' ? ITEMS.length : ITEMS.filter((i) => i.category === name).length}
              </span>
            </button>
          ))}
        </div>
      </nav>

      {/* ── GALLERY ── */}
      <div className="bg-[#F7FAF9] py-16">
        <div className="mx-auto max-w-7xl space-y-20 px-5">
          {sections.map((section) => (
            <section key={section.name}>
              <div className="mb-8 border-l-4 border-[#0F766E] pl-5">
                <h2 className={`${serif.className} text-3xl font-bold text-[#06202E]`}>{section.name}</h2>
                <p className="mt-1 text-slate-500">{section.intro}</p>
              </div>

              <div className={`grid gap-4 sm:gap-6 ${SHAPE[section.shape].grid}`}>
                {visible.map((item, index) => {
                  if (item.category !== section.name) return null
                  const shape = SHAPE[section.shape]
                  return (
                    <button
                      key={item.file}
                      type="button"
                      onClick={() => setOpen(index)}
                      aria-label={`View ${item.title}`}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm outline-none transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:ring-4 focus-visible:ring-[#0F766E] motion-reduce:transform-none"
                    >
                      <span className={`block w-full overflow-hidden ${shape.frame}`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={url(item.file)}
                          alt={item.title}
                          loading="lazy"
                          className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${shape.image}`}
                        />
                      </span>
                      <span className="block w-full border-t border-slate-100 p-4">
                        <span className={`${serif.className} block text-sm font-bold text-[#06202E] sm:text-base`}>{item.title}</span>
                        <span className="mt-2 block h-0.5 w-8 bg-[#0F766E] transition-all duration-500 group-hover:w-20" />
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>
          ))}

          {/* ── CTA ── */}
          <div className="rounded-3xl bg-[#06202E] px-6 py-14 text-center text-white">
            <h2 className={`${serif.className} text-3xl font-bold`}>Want to see our facilities in person?</h2>
            <Link
              href="/contact"
              className="mt-7 inline-block rounded-full bg-[#5EEAD4] px-9 py-4 text-sm font-bold text-[#06202E] transition hover:bg-white"
            >
              Book a Visit →
            </Link>
          </div>
        </div>
      </div>

      {/* ── LIGHTBOX ── */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[100] flex flex-col bg-[#031219]/95 p-4 text-white"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return
            const distance = e.changedTouches[0].clientX - touchX.current
            if (Math.abs(distance) > 50) move(distance < 0 ? 1 : -1)
            touchX.current = null
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm tabular-nums text-white/60">
              {(open ?? 0) + 1} / {total}
            </span>
            <button ref={closeRef} type="button" onClick={close} className="rounded-full border border-white/30 px-5 py-2 text-sm hover:bg-white hover:text-black">
              Close ✕
            </button>
          </div>

          <div className="relative my-4 min-h-0 flex-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url(current.file)} alt={current.title} className="h-full w-full object-contain" />
            <button type="button" onClick={() => move(-1)} aria-label="Previous" className="absolute left-0 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-black/50 text-2xl hover:bg-[#0F766E]">
              ‹
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next" className="absolute right-0 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-black/50 text-2xl hover:bg-[#0F766E]">
              ›
            </button>
          </div>

          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#5EEAD4]">{current.category}</p>
            <p className={`${serif.className} mt-1 text-2xl font-bold`}>{current.title}</p>
          </div>
        </div>
      )}
    </>
  )
}