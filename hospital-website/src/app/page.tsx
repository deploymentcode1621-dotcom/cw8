'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Source_Serif_4 } from 'next/font/google'

const serif = Source_Serif_4({ subsets: ['latin'], weight: ['600', '700'] })

// Hero background photo. Save your image in /public with this exact name
// (change the extension here if yours is .png / .webp).
const HERO_IMG = '/images/Patil-img.png'


// ── DATA ────────────────────────────────────────────────────────────────────


const services = [
  {
    name: 'Cardiology',
    icon: '❤️',
    desc: 'Heart care from diagnosis to interventional procedures.',
    href: '/services/cardiology',
    color: 'from-red-50 to-rose-50',
    border: 'border-red-100',
    accent: 'text-red-500',
  },
  {
    name: 'Neurology',
    icon: '🧠',
    desc: 'Comprehensive brain and nervous system treatments.',
    href: '/services/neurology',
    color: 'from-purple-50 to-violet-50',
    border: 'border-purple-100',
    accent: 'text-purple-500',
  },
  {
    name: 'Orthopedics',
    icon: '🦴',
    desc: 'Joint replacement, sports injury & spine care.',
    href: '/services/orthopedics',
    color: 'from-blue-50 to-cyan-50',
    border: 'border-blue-100',
    accent: 'text-blue-500',
  },
  {
    name: 'Pediatrics',
    icon: '👶',
    desc: 'Dedicated child healthcare in a warm, safe environment.',
    href: '/services/pediatrics',
    color: 'from-yellow-50 to-amber-50',
    border: 'border-yellow-100',
    accent: 'text-yellow-600',
  },
  {
    name: 'Gynecology',
    icon: '🌸',
    desc: "Women's health, maternity, and reproductive care.",
    href: '/services/gynecology',
    color: 'from-pink-50 to-rose-50',
    border: 'border-pink-100',
    accent: 'text-pink-500',
  },
  {
    name: 'Oncology',
    icon: '🎗️',
    desc: 'Multidisciplinary cancer diagnosis and treatment.',
    href: '/services/oncology',
    color: 'from-teal-50 to-emerald-50',
    border: 'border-teal-100',
    accent: 'text-teal-600',
  },
]

const testimonials = [
  { name: 'Sarah M.', text: 'The cardiac team at Patil Hospital literally saved my life. The doctors were brilliant and the nurses were incredibly attentive throughout my recovery.', rating: 5 },
  { name: 'Robert K.', text: "My mother's hip replacement was a complete success. The orthopedic team's expertise and the rehab facilities are second to none.", rating: 5 },
  { name: 'Priya S.', text: "Delivering my baby here was the most supported I've ever felt. The maternity ward is beautiful and the staff made everything so smooth.", rating: 5 },
]

// ── STAR COMPONENT ───────────────────────────────────────────────────────────

function Stars({ count = 5, size = 'w-3.5 h-3.5' }: { count?: number; size?: string }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className={`${size} text-yellow-400 fill-yellow-400`} viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function DoctorsSpotlight() {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-6">

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="grid lg:grid-cols-2 items-center">

            {/* LEFT SIDE */}
            <div className="p-10 lg:p-14">

              <span className="inline-block bg-blue-50 text-[#0891B2] text-sm font-semibold px-4 py-2 rounded-full mb-5">
                Featured Specialist
              </span>

              <h2 className="text-4xl font-bold text-[#0A1628] mb-2">
                Dr. Shamsundar patil
              </h2>

              <p className="text-xl text-[#0891B2] font-semibold mb-6">
                Chief Cardiologist
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                  18 Years Experience
                </span>

                <span className="bg-yellow-50 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold">
                  NABH Certified
                </span>
              </div>

              <p className="text-gray-600 text-lg leading-8 mb-8">
                Dr. shamsundar patil is a nationally recognised cardiologist with
                more than 18 years of experience in interventional and preventive
                cardiac care. She has successfully performed thousands of procedures
                and leads the Cardiology Department at Patil Hospital.
              </p>

              <div className="space-y-3 mb-8">
                <div>
                  <span className="font-bold text-[#0A1628]">
                    Languages:
                  </span>
                  <span className="text-gray-500 ml-2">
                    English, Hindi
                  </span>
                </div>

                <div>
                  <span className="font-bold text-[#0A1628]">
                    Consultation Fee:
                  </span>
                  <span className="text-gray-500 ml-2">
                    ₹800
                  </span>
                </div>

                <div>
                  <span className="font-bold text-[#0A1628]">
                    OPD Timing:
                  </span>
                  <span className="text-gray-500 ml-2">
                    Mon – Sat, 10 AM – 2 PM
                  </span>
                </div>
              </div>

              <div className="flex gap-4">
                <Link
                  href="/contact"
                  className="bg-[#0A1628] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#13223b]"
                >
                  Book Appointment
                </Link>

                <Link
                  href="/doctors"
                  className="border border-gray-300 px-8 py-4 rounded-xl font-bold text-[#0A1628]"
                >
                  View Profile
                </Link>
              </div>

            </div>

            {/* RIGHT SIDE */}
            <div className="flex items-center justify-center bg-[#F8FAFC] p-8">

              <img
                src="/images/Doctor-img.png"
                alt="Dr. Shamsundar patil"
                className="w-[400px] h-[500px] object-cover rounded-3xl shadow-2xl"
              />

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

// ── EQUIPMENT SHOWCASE ───────────────────────────────────────────────────────
// Save one photo per item in /public/images/equipment/ using the file names below
// (change the extension in `img` if yours is .png / .webp). If a photo is missing,
// a styled placeholder is shown instead, so the section never looks broken.

const equipment = [
  {
    n: '01',
    name: 'Ventilator',
    icon: '🫁',
    img: '/images/equipment/ventilator.jpg',
    desc: 'A life-support machine that provides artificial breathing assistance to patients who are unable to breathe independently.',
    tag: 'Life Support',
  },
  {
    n: '02',
    name: 'Defibrillator',
    icon: '⚡',
    img: '/images/equipment/defibrillator.jpg',
    desc: 'An emergency medical device that delivers an electric shock to help restore a normal heart rhythm during cardiac emergencies.',
    tag: 'Cardiac Emergency',
  },
  {
    n: '03',
    name: 'BiPAP Machine',
    icon: '💨',
    img: '/images/equipment/bipap.jpg',
    desc: 'A non-invasive breathing support machine that helps patients with respiratory difficulties breathe more comfortably.',
    tag: 'Respiratory Support',
  },
  {
    n: '04',
    name: 'ECG Machine',
    icon: '📈',
    img: '/images/equipment/ecg.jpg',
    desc: 'Electrocardiogram: a medical device used to record the electrical activity and rhythm of the heart.',
    tag: 'Heart Diagnostics',
  },
  {
    n: '05',
    name: 'Multiparameter Patient Monitor',
    icon: '🩺',
    img: '/images/equipment/patient-monitor.jpg',
    desc: 'Continuously monitors important vital signs, giving the care team a live picture of the patient.',
    tag: 'Continuous Monitoring',
    vitals: ['Blood Pressure (BP)', 'Oxygen Saturation (SpO₂)', 'Heart Rate', 'Body Temperature', 'Respiratory Rate'],
  },
  {
    n: '06',
    name: 'Infusion Pump',
    icon: '💧',
    img: '/images/equipment/infusion-pump.jpg',
    desc: 'A medical device that delivers medicines and fluids in accurately controlled quantities and at the prescribed rate.',
    tag: 'Precise Dosing',
  },
  {
    n: '07',
    name: 'Operation Theatre',
    icon: '🏥',
    img: '/images/equipment/operation-theatre.jpg',
    desc: 'A well-equipped and hygienic operation theatre designed to support surgical procedures.',
    tag: 'Surgical Care',
  },
]

/** Adds data-in="true" once the element scrolls into view (used for entrance animations). */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, seen] as const
}

function EquipImage({ src, alt, icon, active }: { src: string; alt: string; icon: string; active: boolean }) {
  const [ok, setOk] = useState(true)
  return (
    <>
      {/* Placeholder / fallback */}
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0C6E91] via-[#0A4A68] to-[#0A1628]">
        <span className="select-none text-8xl opacity-30 sm:text-9xl">{icon}</span>
      </div>
      {ok && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setOk(false)}
          className={`eq-img absolute inset-0 h-full w-full object-cover ${active ? 'eq-img-active' : ''}`}
        />
      )}
    </>
  )
}

function EquipmentShowcase() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [ref, seen] = useInView<HTMLElement>()

  // Auto-advance every 6s (pauses on hover/touch; off for reduced-motion users)
  useEffect(() => {
    if (paused || !seen) return
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setActive((a) => (a + 1) % equipment.length), 6000)
    return () => clearTimeout(t)
  }, [active, paused, seen])

  const item = equipment[active]

  return (
    <section
      ref={ref}
      data-in={seen}
      aria-label="Medical equipment and facilities"
      className="eq-section relative overflow-hidden py-24 text-white"
      style={{ background: 'linear-gradient(160deg, #0A1628 0%, #0B2A45 55%, #0C4A66 100%)' }}
    >
      <style>{`
        @keyframes eqEcg { 0% { stroke-dashoffset: 1 } 60% { stroke-dashoffset: 0 } 100% { stroke-dashoffset: -1 } }
        @keyframes eqProgress { from { transform: scaleX(0) } to { transform: scaleX(1) } }
        @keyframes eqFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-8px) } }
        @keyframes eqPulse { 0%,100% { opacity: .35; transform: scale(1) } 50% { opacity: 1; transform: scale(1.35) } }
        @keyframes eqIn { from { opacity: 0; transform: translateY(22px) } to { opacity: 1; transform: none } }
        @keyframes eqChip { from { opacity: 0; transform: translateX(-14px) } to { opacity: 1; transform: none } }
        .eq-ecg { stroke-dasharray: 1; animation: eqEcg 5s linear infinite }
        .eq-rise { opacity: 0 }
        .eq-section[data-in="true"] .eq-rise { animation: eqIn .8s cubic-bezier(.22,1,.36,1) both; animation-delay: var(--d, 0s) }
        .eq-img { opacity: 0; transform: scale(1.08); transition: opacity .9s ease, transform 6s cubic-bezier(.22,1,.36,1) }
        .eq-img-active { opacity: 1; transform: scale(1) }
        .eq-bar { transform-origin: left; animation: eqProgress 6s linear both }
        .eq-chip { animation: eqChip .5s cubic-bezier(.22,1,.36,1) both; animation-delay: var(--d, 0s) }
        .eq-text { animation: eqIn .7s cubic-bezier(.22,1,.36,1) both }
        @media (prefers-reduced-motion: reduce) {
          .eq-ecg, .eq-bar, .eq-chip, .eq-text, .eq-float, .eq-dot { animation: none !important }
          .eq-ecg { stroke-dashoffset: 0 }
          .eq-section .eq-rise { opacity: 1; animation: none !important }
          .eq-img { transition: none }
        }
      `}</style>

      {/* Decorative background: soft glows + looping ECG line */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#2fd8a5]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#7FD8F0]/10 blur-3xl" />
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-24 h-24 w-full opacity-25"
      >
        <path
          pathLength={1}
          className="eq-ecg"
          fill="none"
          stroke="#2fd8a5"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M0 60 H280 L310 60 L330 20 L355 105 L380 5 L405 60 H560 L580 48 L600 60 H760 L790 60 L810 20 L835 105 L860 5 L885 60 H1200"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span
            className="eq-rise inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7FD8F0] backdrop-blur-sm"
            style={{ '--d': '0s' } as React.CSSProperties}
          >
            <span className="eq-dot h-1.5 w-1.5 rounded-full bg-[#2fd8a5]" style={{ animation: 'eqPulse 1.6s ease-in-out infinite' }} />
            Advanced Medical Technology
          </span>
          <h2
            className="eq-rise mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
            style={{ '--d': '.12s' } as React.CSSProperties}
          >
            Equipped for <span className="text-[#2fd8a5]">Every Emergency</span>
          </h2>
          <p
            className="eq-rise mt-4 text-[15px] leading-relaxed text-white/65 sm:text-base"
            style={{ '--d': '.24s' } as React.CSSProperties}
          >
            From life-support to continuous monitoring and surgery, our hospital is equipped with
            essential medical technology so patients receive timely, reliable care.
          </p>
        </div>

        <div
          className="eq-rise grid gap-6 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-8"
          style={{ '--d': '.36s' } as React.CSSProperties}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
        >
          {/* Selector: horizontal chips on mobile, vertical list on desktop */}
          <div
            role="tablist"
            aria-label="Medical equipment"
            className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:gap-2 lg:overflow-visible lg:px-0 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {equipment.map((e, i) => {
              const on = i === active
              return (
                <button
                  key={e.name}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className={`group relative flex shrink-0 snap-start items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3 text-left transition-all duration-300 lg:w-full lg:py-3.5 ${
                    on
                      ? 'border-[#2fd8a5]/50 bg-white/[0.12] shadow-lg shadow-black/20'
                      : 'border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.08]'
                  }`}
                >
                  <span
                    className={`absolute inset-y-0 left-0 w-1 bg-[#2fd8a5] transition-transform duration-300 ${
                      on ? 'scale-y-100' : 'scale-y-0'
                    }`}
                  />
                  <span
                    className={`text-sm font-extrabold tabular-nums transition-colors ${
                      on ? 'text-[#2fd8a5]' : 'text-white/35 group-hover:text-white/60'
                    }`}
                  >
                    {e.n}
                  </span>
                  <span className="whitespace-nowrap text-[14px] font-semibold leading-snug lg:whitespace-normal">
                    {e.name}
                  </span>
                  <span
                    className={`ml-auto hidden text-lg transition-all duration-300 lg:block ${
                      on ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                    }`}
                  >
                    →
                  </span>
                </button>
              )
            })}
          </div>

          {/* Showcase panel */}
          <div className="relative min-h-[620px] overflow-hidden rounded-3xl border border-white/15 bg-[#0A1628] shadow-2xl shadow-black/40 sm:min-h-[500px]">
            {equipment.map((e, i) => (
              <div key={e.name} aria-hidden={i !== active} className="absolute inset-0">
                <EquipImage src={e.img} alt={e.name} icon={e.icon} active={i === active} />
              </div>
            ))}

            {/* Readability gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/55 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/60 via-transparent to-transparent" />

            {/* Big watermark number */}
            <span
              key={`n-${active}`}
              className="eq-text pointer-events-none absolute right-6 top-2 select-none text-[7rem] font-black leading-none text-white/10 sm:text-[9rem]"
            >
              {item.n}
            </span>

            {/* Floating tag */}
            <span
              key={`t-${active}`}
              className="eq-text absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#2fd8a5]" />
              {item.tag}
            </span>

            {/* Text */}
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
              <div key={`c-${active}`} className="eq-text max-w-2xl">
                <h3 className="text-2xl font-extrabold leading-tight sm:text-4xl">{item.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/80 sm:text-base">{item.desc}</p>

                {item.vitals && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.vitals.map((v, k) => (
                      <li
                        key={v}
                        className="eq-chip inline-flex items-center gap-2 rounded-full border border-[#2fd8a5]/30 bg-[#2fd8a5]/10 px-3.5 py-1.5 text-[13px] font-semibold text-[#9CF0D6] backdrop-blur-sm"
                        style={{ '--d': `${0.15 + k * 0.09}s` } as React.CSSProperties}
                      >
                        <span className="eq-dot h-1.5 w-1.5 rounded-full bg-[#2fd8a5]" style={{ animation: 'eqPulse 1.4s ease-in-out infinite' }} />
                        {v}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Progress */}
              <div className="mt-6 flex items-center gap-4">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
                  <div
                    key={`p-${active}-${paused}`}
                    className="eq-bar h-full rounded-full bg-gradient-to-r from-[#2fd8a5] to-[#7FD8F0]"
                    style={{ animationPlayState: paused ? 'paused' : 'running' }}
                  />
                </div>
                <span className="text-xs font-semibold tabular-nums text-white/60">
                  {item.n} / {String(equipment.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── HERO ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#141f2e] text-white">
      <style>{`
        @keyframes heroUp { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: none } }
        @keyframes heroZoom { from { transform: scale(1.06) } to { transform: scale(1) } }
        .hero-up { animation: heroUp .8s cubic-bezier(.22,1,.36,1) both }
        .hero-zoom { animation: heroZoom 14s cubic-bezier(.22,1,.36,1) both }
        @media (prefers-reduced-motion: reduce) { .hero-up, .hero-zoom { animation: none } }
      `}</style>

      {/* Background photo — building stays on the right */}
      <img
        src={HERO_IMG}
        alt="Patil Multispeciality Hospital building, Latur"
        className="hero-zoom absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center] md:object-center"
      />

      {/* Dusk grading: dark behind the text (left), clear on the right */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#141f2e]/75 via-[#141f2e]/45 to-[#141f2e]/80 md:hidden" />
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-[#141f2e]/90 via-[#141f2e]/45 via-55% to-transparent md:block" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-black/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#141f2e]/70 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:pb-40 lg:pt-24">
        <div className="max-w-2xl">
          {/* Badge */}
          <div
            className="hero-up inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm"
            style={{ animationDelay: '.15s' }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#2fd8a5]" />
            Accredited Centre of Excellence
          </div>

          {/* Headline */}
          <h1
            className={`${serif.className} hero-up mt-7 text-[2.6rem] font-bold leading-[1.12] tracking-tight [text-shadow:0_2px_30px_rgba(10,20,35,0.45)] sm:text-6xl lg:text-[4.25rem]`}
            style={{ animationDelay: '.3s' }}
          >
            <span className="block">Advanced Care.</span>
            <span className="block">
              Compassionate <span className="text-[#2fd8a5]">Healing.</span>
            </span>
          </h1>

          <p
            className="hero-up mt-7 max-w-xl text-lg leading-relaxed text-white/85 [text-shadow:0_1px_14px_rgba(10,20,35,0.5)] sm:text-xl"
            style={{ animationDelay: '.45s' }}
          >
            Multi-speciality healthcare with experienced doctors, advanced
            technology and a patient-first approach, all under one roof in Latur.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              style={{ animationDelay: '.6s' }}
              className="hero-up inline-flex min-h-16 items-center justify-center gap-3 rounded-xl bg-white px-8 text-lg font-bold text-[#0A1628] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-50"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Book Appointment
            </Link>
            <Link
              href="/departments"
              style={{ animationDelay: '.72s' }}
              className="hero-up inline-flex min-h-16 items-center justify-center gap-3 rounded-xl border border-white/70 px-8 text-lg font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-[#0A1628]"
            >
              Explore Departments
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── PAGE ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ── SERVICES ── */}
      <section className="py-24 bg-[#F8FAFC]" aria-label="Our Medical Specialties">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block text-[11px] font-bold tracking-[0.18em] uppercase text-[#0891B2] bg-[#E0F2FE] px-4 py-1.5 rounded-full mb-4">What We Treat</span>
            <h2 className="text-3xl font-extrabold text-[#0A1628] tracking-tight mb-3">Specialties Built Around You</h2>
            <p className="text-gray-400 text-[15px] max-w-2xl mx-auto leading-relaxed">Each department is staffed by nationally recognised specialists who combine the latest research with individualised treatment plans.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => (
              <Link key={s.name} href={s.href} className={`group bg-gradient-to-br ${s.color} border ${s.border} rounded-2xl p-6 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{s.icon}</div>
                  <svg className={`w-4 h-4 ${s.accent} opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-200`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <h3 className="font-extrabold text-[#0A1628] text-[17px] mb-2">{s.name}</h3>
                <p className="text-gray-500 text-[13px] leading-relaxed">{s.desc}</p>
                <span className={`inline-block mt-4 text-xs font-semibold ${s.accent}`}>Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-[11px] font-bold tracking-[0.18em] uppercase text-[#0891B2] bg-[#E0F2FE] px-4 py-1.5 rounded-full mb-5">Why Patil Hospital</span>
            <h2 className="text-3xl font-extrabold text-[#0A1628] tracking-tight mb-4">Care That Goes Further<br />Than Treatment</h2>
            <p className="text-gray-400 text-[15px] leading-relaxed mb-8">We believe great healthcare is both a science and a human connection. From your first appointment to full recovery, our multidisciplinary team walks every step with you.</p>
            <div className="space-y-4">
              {[
                { icon: '🔬', title: 'Advanced Diagnostic Technology', desc: 'MRI 3T, PET-CT, robotic surgery suites, and AI-aided diagnostics for pinpoint accuracy.' },
                { icon: '🩺', title: 'Multidisciplinary Tumour Boards', desc: 'Complex cases reviewed by teams of specialists to find the optimal care pathway.' },
                { icon: '🌍', title: 'International Patient Services', desc: 'Dedicated coordinators for visa assistance, travel, translation, and lodging support.' },
                { icon: '💙', title: 'Holistic Wellness Programs', desc: 'Nutrition counselling, physiotherapy, mental health, and post-care follow-up plans.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center text-xl flex-shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-[#0A1628] text-[14px] mb-0.5">{item.title}</h4>
                    <p className="text-gray-400 text-[13px] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="rounded-3xl p-8 text-white" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #0C6E91 100%)' }}>
              <h3 className="text-2xl font-extrabold text-white mb-6">At a Glance</h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { val: '500+', lbl: 'Beds', icon: '🛏️' },
                  { val: '20+', lbl: 'Departments', icon: '🏢' },
                  { val: '24/7', lbl: 'Emergency', icon: '🚨' },
                  { val: 'NABH', lbl: 'Accredited', icon: '🏅' },
                ].map((item) => (
                  <div key={item.lbl} className="bg-white/10 rounded-2xl p-5 text-center">
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <div className="text-2xl font-extrabold text-white">{item.val}</div>
                    <div className="text-white/55 text-xs mt-0.5">{item.lbl}</div>
                  </div>
                ))}
              </div>
              <Link href="/facilities" className="block w-full text-center bg-white hover:bg-gray-50 text-[#0A1628] font-bold text-sm py-3 rounded-xl transition-colors">
                Explore Our Facilities
              </Link>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-emerald-400/20 rounded-full blur-xl" />
          </div>
        </div>
      </section>

      {/* ── MEDICAL EQUIPMENT ── */}
      <EquipmentShowcase />

      {/* ── DOCTORS SPOTLIGHT ── */}
      <DoctorsSpotlight />

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-white" aria-label="Patient Testimonials">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-[11px] font-bold tracking-[0.18em] uppercase text-[#0891B2] bg-[#E0F2FE] px-4 py-1.5 rounded-full mb-4">Patient Stories</span>
            <h2 className="text-3xl font-extrabold text-[#0A1628] tracking-tight">Real People. Real Recovery.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-md transition-shadow duration-200">
                <div className="flex gap-1 mb-4"><Stars count={t.rating} size="w-4 h-4" /></div>
                <p className="text-gray-500 leading-relaxed mb-5 text-[14px] italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#EFF6FF] text-[#0891B2] rounded-full flex items-center justify-center text-sm font-bold">{t.name[0]}</div>
                  <span className="font-bold text-[#0A1628] text-[13px]">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #0C6E91 100%)' }}>
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight">Your Health Is Our Priority</h2>
          <p className="text-white/65 text-[15px] mb-10 leading-relaxed">Book an appointment today and take the first step toward better health.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0A1628] font-bold text-sm px-8 py-4 rounded-xl transition-colors inline-flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Book an Appointment
            </Link>
            <a href="tel:+918001234567" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm px-8 py-4 rounded-xl transition-colors inline-flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Emergency
            </a>
          </div>
        </div>
      </section>
    </>
  )
}