'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Source_Serif_4 } from 'next/font/google'

const serif = Source_Serif_4({ subsets: ['latin'], weight: ['600', '700'] })

// Hero background photo (file must exist in /public/images, same capital letters).
const HERO_IMG = '/images/Patil-img.png'

// ── HOSPITAL DETAILS ────────────────────────────────────────────────────────
// Edit a fact here once and it updates everywhere on this page.

const HOSPITAL = {
  established: 1999,
  beds: 48,
  departments: 6,
  phone: '02382 222222',
  phoneHref: 'tel:+912382222222',
  email: 'info@patilhospital.com',
  address: 'Saibaba Mandir Road, Barshi Rd, opposite ISKCON Temple, Latur, Maharashtra 413512',
}

const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HOSPITAL.address)}`
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(HOSPITAL.address)}&z=15&output=embed`

// ── DATA ────────────────────────────────────────────────────────────────────

const services = [
  {
    name: 'Cardiology',
    icon: '❤️',
    img: '/images/Cardiology.png',
    desc: 'Heart care from diagnosis to interventional procedures.',
    href: '/services/cardiology',
    color: 'from-red-50 to-rose-50',
    border: 'border-red-100',
    accent: 'text-red-500',
  },
  {
    name: 'Neurology',
    icon: '🧠',
    img: '/images/Neurology.png',
    desc: 'Comprehensive brain and nervous system treatments.',
    href: '/services/neurology',
    color: 'from-purple-50 to-violet-50',
    border: 'border-purple-100',
    accent: 'text-purple-500',
  },
  {
    name: 'Orthopedics',
    icon: '🦴',
    img: '/images/Orthopedics.png',
    desc: 'Joint replacement, sports injury & spine care.',
    href: '/services/orthopedics',
    color: 'from-blue-50 to-cyan-50',
    border: 'border-blue-100',
    accent: 'text-blue-500',
  },
  {
    name: 'Pediatrics',
    icon: '👶',
    img: '/images/Pediatrics.png',
    desc: 'Dedicated child healthcare in a warm, safe environment.',
    href: '/services/pediatrics',
    color: 'from-yellow-50 to-amber-50',
    border: 'border-yellow-100',
    accent: 'text-yellow-600',
  },
  {
    name: 'Gynecology',
    icon: '🌸',
    img: '/images/Gynecology.png',
    desc: "Women's health, maternity, and reproductive care.",
    href: '/services/gynecology',
    color: 'from-pink-50 to-rose-50',
    border: 'border-pink-100',
    accent: 'text-pink-500',
  },
  {
    name: 'Oncology',
    icon: '🎗️',
    img: '/images/Oncology.png',
    desc: 'Multidisciplinary cancer diagnosis and treatment.',
    href: '/services/oncology',
    color: 'from-teal-50 to-emerald-50',
    border: 'border-teal-100',
    accent: 'text-teal-600',
  },
]

// Taken from the About page timeline.
const milestones = [
  { year: '1999', title: 'Hospital established', text: 'Services began with 20 specialist doctors.' },
  { year: '2005', title: 'NABH accreditation', text: 'The hospital received NABH accreditation.' },
  { year: '2011', title: 'Oncology department', text: 'Oncology services started, with PET-CT and radiation therapy facilities.' },
  { year: '2016', title: 'Robotic-assisted surgery', text: 'Robotic-assisted surgery became available.' },
  { year: '2020', title: 'Digital health services', text: 'Tele-consultation and digital health records were introduced.' },
  { year: '2024', title: 'Capacity expansion', text: 'Added ICU towers, a trauma centre and a women and child wing, taking capacity to 48 beds.' },
]

const strengths = [
  { icon: '🚑', title: 'Emergency care, day and night', desc: 'Emergency services are open 24 hours, all days of the week.' },
  { icon: '🔬', title: 'Diagnostics under one roof', desc: 'Laboratory, imaging (X-ray, ultrasound and other scans) and pharmacy within the hospital.' },
  { icon: '🩺', title: 'Six specialist departments', desc: 'Cardiology, Neurology, Orthopedics, Pediatrics, Gynecology and Oncology.' },
  { icon: '💻', title: 'Digital health records', desc: 'Tele-consultation and digital records, introduced in 2020.' },
]

const showcase = [
  { src: '/images/Operation Theater.jpeg', title: 'Operation theatre', span: 'col-span-2 row-span-2' },
  { src: '/images/hospital-facility.jpeg', title: 'Hospital facility', span: '' },
  { src: '/images/Ventilator.jpeg', title: 'Critical care equipment', span: 'row-span-2' },
  { src: '/images/ICU Door.JPG', title: 'ICU entrance', span: '' },
  { src: '/images/Team.jpeg', title: 'Our medical team', span: 'col-span-2' },
  { src: '/images/Staff.jpg', title: 'Nursing and support staff', span: 'col-span-2' },
]

// Taken from the About page "OPD visit" steps.
const journey = [
  { icon: '📝', title: 'Register', text: 'Share your details at the reception desk. Carry a photo ID.' },
  { icon: '🩺', title: 'Consult', text: 'Discuss your symptoms and history. Bring earlier reports and medicines.' },
  { icon: '🔬', title: 'Investigate', text: 'Complete any tests advised by your doctor.' },
  { icon: '📅', title: 'Follow up', text: 'Review results, understand the plan and note your next visit.' },
]

const DOCTOR = {
  name: 'Dr. Shamsundar Patil',
  role: 'Chief Cardiologist',
  badges: ['18 Years Experience', 'Cardiology'],
  bio: 'Dr. Shamsundar Patil has 18 years of experience in interventional and preventive cardiac care and leads the Cardiology Department at Patil Hospital.',
  languages: 'English, Hindi',
  fee: '₹800',
  opd: 'Mon – Sat, 10 AM – 2 PM',
  photo: '/images/Doctor-img.png',
}

const WEEK = [
  { short: 'Mon', name: 'Monday', opd: '8:00 AM – 8:00 PM' },
  { short: 'Tue', name: 'Tuesday', opd: '8:00 AM – 8:00 PM' },
  { short: 'Wed', name: 'Wednesday', opd: '8:00 AM – 8:00 PM' },
  { short: 'Thu', name: 'Thursday', opd: '8:00 AM – 8:00 PM' },
  { short: 'Fri', name: 'Friday', opd: '8:00 AM – 8:00 PM' },
  { short: 'Sat', name: 'Saturday', opd: '8:00 AM – 8:00 PM' },
  { short: 'Sun', name: 'Sunday', opd: 'Closed' },
]

const faqs = [
  {
    q: 'How do I book an appointment?',
    a: `Use the request form on our Contact page, call ${HOSPITAL.phone}, or visit the reception desk during OPD hours.`,
  },
  {
    q: 'What are the OPD and emergency timings?',
    a: 'OPD is open Monday to Saturday, 8:00 AM to 8:00 PM, and closed on Sunday. Emergency services are open 24 hours, all days.',
  },
  {
    q: 'What should I bring on my first visit?',
    a: 'Carry a photo ID, your earlier reports and a list of your current medicines.',
  },
  {
    q: 'Which departments are available?',
    a: 'Cardiology, Neurology, Orthopedics, Pediatrics, Gynecology and Oncology. If you are not sure which to choose, the reception desk will guide you.',
  },
  {
    q: 'Are tests and medicines available in the hospital?',
    a: 'Yes. The hospital has a laboratory, imaging services (X-ray, ultrasound and other scans) and a pharmacy.',
  },
  {
    q: 'Where is the hospital?',
    a: `${HOSPITAL.address}.`,
  },
]

// Add real patient feedback here, only with the patient's written permission.
// The testimonials section stays hidden while this list is empty.
const testimonials: { name: string; text: string }[] = []

const equipment = [
  {
    n: '01',
    name: 'Ventilator',
    icon: '🫁',
    img: '/images/Ventilator.jpeg',
    desc: 'A life-support machine that provides artificial breathing assistance to patients who are unable to breathe independently.',
    tag: 'Life Support',
  },
  {
    n: '02',
    name: 'Defibrillator',
    icon: '⚡',
    img: '/images/defibrillator.jpeg',
    desc: 'An emergency medical device that delivers an electric shock to help restore a normal heart rhythm during cardiac emergencies.',
    tag: 'Cardiac Emergency',
  },
  {
    n: '03',
    name: 'BiPAP Machine',
    icon: '💨',
    img: '/images/bipap machine.jpg',
    desc: 'A non-invasive breathing support machine that helps patients with respiratory difficulties breathe more comfortably.',
    tag: 'Respiratory Support',
  },
  {
    n: '04',
    name: 'ECG Machine',
    icon: '📈',
    img: '/images/ECG.jpg',
    desc: 'Electrocardiogram: a medical device used to record the electrical activity and rhythm of the heart.',
    tag: 'Heart Diagnostics',
  },
  {
    n: '05',
    name: 'Multiparameter Patient Monitor',
    icon: '🩺',
    img: '/images/Multiparameter.jpeg',
    desc: 'Continuously monitors important vital signs, giving the care team a live picture of the patient.',
    tag: 'Continuous Monitoring',
    vitals: ['Blood Pressure (BP)', 'Oxygen Saturation (SpO₂)', 'Heart Rate', 'Body Temperature', 'Respiratory Rate'],
  },
  {
    n: '06',
    name: 'Infusion Pump',
    icon: '💧',
    img: '/images/Infusion pump.jpeg',
    desc: 'A medical device that delivers medicines and fluids in accurately controlled quantities and at the prescribed rate.',
    tag: 'Precise Dosing',
  },
  {
    n: '07',
    name: 'Operation Theatre',
    icon: '🏥',
    img: '/images/Operation Theater.jpeg',
    desc: 'A well-equipped and hygienic operation theatre designed to support surgical procedures.',
    tag: 'Surgical Care',
  },
]

// ── SMALL HELPERS ───────────────────────────────────────────────────────────

/** Becomes true once the element scrolls into view (used for entrance animations). */
function useInView<T extends HTMLElement>(threshold = 0.12) {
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
      { threshold }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen] as const
}

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} data-in={seen} className={`rv ${className}`} style={{ '--d': `${delay}ms` } as React.CSSProperties}>
      {children}
    </div>
  )
}

/** Internal paths use Next's Link; tel:, mailto: and https: links use a plain anchor. */
function SmartLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    )
  }
  const external = href.startsWith('http')
  return (
    <a href={href} className={className} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  )
}

/** Image that falls back to an emoji (or a grey block) if the file is missing. */
function SafeImg({ src, alt, fallback, className }: { src: string; alt: string; fallback?: string; className?: string }) {
  const [ok, setOk] = useState(true)
  if (!ok) {
    return fallback ? (
      <span aria-hidden="true" className="text-3xl">
        {fallback}
      </span>
    ) : (
      <span className={`block bg-slate-200 ${className ?? ''}`} />
    )
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={encodeURI(src)} alt={alt} loading="lazy" onError={() => setOk(false)} className={className} />
  )
}

function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.4)
  const [n, setN] = useState(to)
  useEffect(() => {
    if (!seen) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const p = Math.min((t - t0) / 1400, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to])
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

function Eyebrow({ children, light = false, center = false }: { children: React.ReactNode; light?: boolean; center?: boolean }) {
  const line = light ? 'bg-[#7FD8F0]' : 'bg-[#0891B2]'
  return (
    <p className={`inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] ${light ? 'text-[#7FD8F0]' : 'text-[#0891B2]'}`}>
      <span className={`h-px w-8 ${line}`} />
      {children}
      {center && <span className={`h-px w-8 ${line}`} />}
    </p>
  )
}

function SectionHead({
  eyebrow,
  title,
  intro,
  light = false,
  left = false,
}: {
  eyebrow: string
  title: string
  intro?: string
  light?: boolean
  left?: boolean
}) {
  return (
    <Reveal className={`mb-14 max-w-2xl ${left ? '' : 'mx-auto text-center'}`}>
      <Eyebrow light={light} center={!left}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={`${serif.className} mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.6rem] ${
          light ? 'text-white' : 'text-[#0A1628]'
        }`}
      >
        {title}
      </h2>
      {intro && <p className={`mt-4 text-[15px] leading-relaxed sm:text-base ${light ? 'text-white/65' : 'text-slate-500'}`}>{intro}</p>}
    </Reveal>
  )
}

/** Current day and hour in India, set after mount so server and browser HTML match. */
function useIndiaClock() {
  const [now, setNow] = useState<{ day: string; hour: number } | null>(null)
  useEffect(() => {
    const read = () => {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        weekday: 'short',
        hour: 'numeric',
        hourCycle: 'h23',
      }).formatToParts(new Date())
      setNow({
        day: parts.find((p) => p.type === 'weekday')?.value ?? '',
        hour: Number(parts.find((p) => p.type === 'hour')?.value ?? 0),
      })
    }
    read()
    const id = setInterval(read, 60000)
    return () => clearInterval(id)
  }, [])
  return now
}

// ── HERO ────────────────────────────────────────────────────────────────────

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

      {/* Background photo: building stays on the right */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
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

      <div className="mx-auto w-full max-w-7xl px-4 pb-32 pt-28 sm:px-6 lg:pb-44 lg:pt-24">
        <div className="max-w-2xl">
          <div
            className="hero-up inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm"
            style={{ animationDelay: '.15s' }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#2fd8a5]" />
            Serving Latur since {HOSPITAL.established}
          </div>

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
            Multi-speciality healthcare with experienced doctors, advanced technology and a patient-first approach, all under one roof in Latur.
          </p>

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
              href="/services"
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

// ── QUICK INFO STRIP (overlaps the hero) ────────────────────────────────────

function QuickInfo() {
  const items = [
    { icon: '🚨', tone: 'bg-red-50', label: 'Emergency', value: 'Open 24 hours, all days', href: HOSPITAL.phoneHref },
    { icon: '🕗', tone: 'bg-sky-50', label: 'OPD hours', value: 'Mon – Sat, 8 AM – 8 PM', href: '/contact' },
    { icon: '📞', tone: 'bg-emerald-50', label: 'Call us', value: HOSPITAL.phone, href: HOSPITAL.phoneHref },
    { icon: '📍', tone: 'bg-amber-50', label: 'Find us', value: 'Barshi Rd, Latur', href: DIRECTIONS_URL },
  ]
  return (
    <section className="relative z-10 -mt-20 px-4" aria-label="Quick information">
      <Reveal className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-slate-200 shadow-2xl shadow-[#0A1628]/15 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <SmartLink key={it.label} href={it.href} className="group flex items-center gap-4 bg-white p-6 transition-colors hover:bg-[#F0FAFA]">
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl transition-transform duration-300 group-hover:scale-110 ${it.tone}`}>
                {it.icon}
              </span>
              <span>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">{it.label}</span>
                <span className="block text-[15px] font-bold text-[#0A1628]">{it.value}</span>
              </span>
            </SmartLink>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

// ── ABOUT INTRO ─────────────────────────────────────────────────────────────

function AboutIntro() {
  const years = new Date().getFullYear() - HOSPITAL.established
  return (
    <section className="overflow-hidden bg-white py-24" aria-label="About the hospital">
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-4 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-xl pb-10 pl-4 pt-4">
          <div className="pointer-events-none absolute left-0 top-0 h-[calc(100%-2.5rem)] w-[calc(100%-1rem)] rounded-[2rem] border-2 border-[#2fd8a5]/50" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-slate-200 shadow-2xl">
            <SafeImg src="/images/Team.jpeg" alt="Doctors and staff of Patil Multispeciality Hospital" className="h-full w-full object-cover" />
          </div>
          <div className="floaty absolute -bottom-0 right-0 aspect-[4/3] w-40 overflow-hidden rounded-2xl border-4 border-white bg-slate-200 shadow-xl sm:w-56">
            <SafeImg src="/images/Patil-img.png" alt="Hospital building" className="h-full w-full object-cover" />
          </div>
          <div className="absolute left-0 top-10 rounded-2xl bg-[#0A1628] px-5 py-3 text-white shadow-xl">
            <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#7FD8F0]">Since</span>
            <span className={`${serif.className} text-3xl font-bold leading-none`}>{HOSPITAL.established}</span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <Eyebrow>About the hospital</Eyebrow>
          <h2 className={`${serif.className} mt-4 text-3xl font-bold leading-tight text-[#0A1628] sm:text-4xl lg:text-[2.6rem]`}>
            A hospital Latur has trusted for {years} years
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-slate-500 sm:text-base">
            Patil Multispeciality Hospital opened in {HOSPITAL.established} and has grown to {HOSPITAL.beds} beds across {HOSPITAL.departments} departments, with
            emergency services open 24 hours, all days. Our aim is simple: accessible, compassionate healthcare supported by appropriate medical technology.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { to: years, suffix: '', label: 'Years of service' },
              { to: HOSPITAL.beds, suffix: '', label: 'Beds' },
              { to: HOSPITAL.departments, suffix: '', label: 'Departments' },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-slate-100 bg-[#F8FAFC] p-4 text-center">
                <div className={`${serif.className} text-3xl font-bold text-[#0A1628] sm:text-4xl`}>
                  <CountUp to={s.to} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-xs font-semibold text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>

          <ul className="mt-8 space-y-3">
            {['Emergency services open 24 hours, all days', 'OPD every Monday to Saturday, 8 AM to 8 PM', 'Laboratory, imaging and pharmacy in the hospital'].map((t) => (
              <li key={t} className="flex items-center gap-3 text-[15px] font-medium text-[#0A1628]">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2fd8a5]/20 text-xs text-[#0F766E]">✓</span>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/about" className="rounded-xl bg-[#0A1628] px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#13223b]">
              Learn more about us
            </Link>
            <Link href="/doctors" className="rounded-xl border border-slate-300 px-8 py-4 text-sm font-bold text-[#0A1628] transition hover:border-[#0891B2] hover:text-[#0891B2]">
              Meet our doctors
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ── MILESTONES ──────────────────────────────────────────────────────────────

function Milestones() {
  return (
    <section className="bg-[#F8FAFC] py-24" aria-label="Hospital milestones">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead eyebrow="Our journey" title="How the hospital has grown" intro={`Key changes since ${HOSPITAL.established}.`} />
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
          {milestones.map((m, i) => (
            <Reveal key={m.year} delay={i * 80} className="relative border-t-2 border-[#0891B2]/20 pt-8">
              <span className="absolute -top-[7px] left-0 h-3 w-3 rounded-full bg-[#0891B2] ring-4 ring-[#F8FAFC]" />
              <p className={`${serif.className} text-4xl font-bold text-[#0A1628]`}>{m.year}</p>
              <h3 className="mt-2 text-[15px] font-bold text-[#0891B2]">{m.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-500">{m.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── SPECIALTIES ─────────────────────────────────────────────────────────────

function Specialties() {
  return (
    <section className="bg-white py-24" aria-label="Our Medical Specialties">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead eyebrow="What we treat" title="Specialties built around you" intro="Choose a department to see its doctors, services and timings." />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.name} delay={(i % 3) * 90} className="h-full">
              <Link
                href={s.href}
                className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border ${s.border} bg-gradient-to-br ${s.color} p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl`}
              >
                <div className="mb-6 flex items-start justify-between">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2 shadow-sm ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                    <SafeImg src={s.img} alt={`${s.name} icon`} fallback={s.icon} className="h-full w-full object-contain" />
                  </span>
                  <span className={`${serif.className} text-6xl font-bold leading-none text-black/[0.05]`}>0{i + 1}</span>
                </div>
                <h3 className={`${serif.className} text-xl font-bold text-[#0A1628]`}>{s.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-500">{s.desc}</p>
                <span className={`mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold ${s.accent}`}>
                  Learn more <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── WHY CHOOSE US ───────────────────────────────────────────────────────────

function WhyUs() {
  return (
    <section className="overflow-hidden bg-[#F8FAFC] py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>Why Patil Hospital</Eyebrow>
          <h2 className={`${serif.className} mt-4 text-3xl font-bold leading-tight text-[#0A1628] sm:text-4xl lg:text-[2.6rem]`}>
            Care that goes further
            <br />
            than treatment
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-slate-500 sm:text-base">
            From your first appointment to follow-up, our team keeps care simple to reach, clearly explained and close to home.
          </p>
          <div className="mt-8 space-y-2">
            {strengths.map((item) => (
              <div key={item.title} className="flex gap-4 rounded-2xl p-4 transition-colors hover:bg-white hover:shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E0F2FE] text-xl">{item.icon}</div>
                <div>
                  <h3 className="text-[15px] font-bold text-[#0A1628]">{item.title}</h3>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="relative overflow-hidden rounded-3xl p-8 text-white shadow-2xl shadow-[#0A1628]/20 sm:p-10" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #0C6E91 100%)' }}>
            <svg aria-hidden="true" viewBox="0 0 1200 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-24 h-20 w-full opacity-20">
              <path
                pathLength={1}
                className="ecg-line"
                fill="none"
                stroke="#2fd8a5"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M0 60 H280 L310 60 L330 20 L355 105 L380 5 L405 60 H560 L580 48 L600 60 H760 L790 60 L810 20 L835 105 L860 5 L885 60 H1200"
              />
            </svg>
            <h3 className={`${serif.className} relative text-2xl font-bold`}>At a glance</h3>
            <div className="relative mt-6 grid grid-cols-2 gap-4">
              {[
                { val: String(HOSPITAL.established), lbl: 'Established', icon: '🏛️' },
                { val: String(HOSPITAL.beds), lbl: 'Beds', icon: '🛏️' },
                { val: String(HOSPITAL.departments), lbl: 'Departments', icon: '🏢' },
                { val: '24/7', lbl: 'Emergency', icon: '🚨' },
              ].map((item) => (
                <div key={item.lbl} className="rounded-2xl border border-white/10 bg-white/10 p-5 text-center backdrop-blur-sm">
                  <div className="mb-2 text-2xl">{item.icon}</div>
                  <div className={`${serif.className} text-3xl font-bold`}>{item.val}</div>
                  <div className="mt-0.5 text-xs text-white/60">{item.lbl}</div>
                </div>
              ))}
            </div>
            <Link href="/facilities" className="relative mt-6 block w-full rounded-xl bg-white py-3.5 text-center text-sm font-bold text-[#0A1628] transition-colors hover:bg-gray-50">
              Explore our facilities
            </Link>
          </div>
          <div className="pointer-events-none absolute -bottom-5 -right-5 h-28 w-28 rounded-full bg-emerald-400/25 blur-2xl" />
        </Reveal>
      </div>
    </section>
  )
}

// ── EQUIPMENT SHOWCASE ──────────────────────────────────────────────────────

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
          src={encodeURI(src)}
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
  const [ref, seen] = useInView<HTMLElement>(0.15)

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
          .eq-ecg, .eq-bar, .eq-chip, .eq-text, .eq-dot { animation: none !important }
          .eq-ecg { stroke-dashoffset: 0 }
          .eq-section .eq-rise { opacity: 1; animation: none !important }
          .eq-img { transition: none }
        }
      `}</style>

      {/* Decorative background: soft glows + looping ECG line */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#2fd8a5]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#7FD8F0]/10 blur-3xl" />
      <svg aria-hidden="true" viewBox="0 0 1200 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-24 h-24 w-full opacity-25">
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
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span
            className="eq-rise inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7FD8F0] backdrop-blur-sm"
            style={{ '--d': '0s' } as React.CSSProperties}
          >
            <span className="eq-dot h-1.5 w-1.5 rounded-full bg-[#2fd8a5]" style={{ animation: 'eqPulse 1.6s ease-in-out infinite' }} />
            Advanced Medical Technology
          </span>
          <h2
            className={`${serif.className} eq-rise mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]`}
            style={{ '--d': '.12s' } as React.CSSProperties}
          >
            Equipped for <span className="text-[#2fd8a5]">Every Emergency</span>
          </h2>
          <p className="eq-rise mt-4 text-[15px] leading-relaxed text-white/65 sm:text-base" style={{ '--d': '.24s' } as React.CSSProperties}>
            From life-support to continuous monitoring and surgery, our hospital is equipped with essential medical technology so patients receive timely, reliable care.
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
                    on ? 'border-[#2fd8a5]/50 bg-white/[0.12] shadow-lg shadow-black/20' : 'border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.08]'
                  }`}
                >
                  <span className={`absolute inset-y-0 left-0 w-1 bg-[#2fd8a5] transition-transform duration-300 ${on ? 'scale-y-100' : 'scale-y-0'}`} />
                  <span className={`text-sm font-extrabold tabular-nums transition-colors ${on ? 'text-[#2fd8a5]' : 'text-white/35 group-hover:text-white/60'}`}>{e.n}</span>
                  <span className="whitespace-nowrap text-[14px] font-semibold leading-snug lg:whitespace-normal">{e.name}</span>
                  <span className={`ml-auto hidden text-lg transition-all duration-300 lg:block ${on ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`}>→</span>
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

            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/55 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/60 via-transparent to-transparent" />

            <span
              key={`n-${active}`}
              className="eq-text pointer-events-none absolute right-6 top-2 select-none text-[7rem] font-black leading-none text-white/10 sm:text-[9rem]"
            >
              {item.n}
            </span>

            <span
              key={`t-${active}`}
              className="eq-text absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#2fd8a5]" />
              {item.tag}
            </span>

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
              <div key={`c-${active}`} className="eq-text max-w-2xl">
                <h3 className={`${serif.className} text-2xl font-bold leading-tight sm:text-4xl`}>{item.name}</h3>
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

// ── INSIDE THE HOSPITAL (photo mosaic) ──────────────────────────────────────

function InsideHospital() {
  return (
    <section className="bg-white py-24" aria-label="Inside the hospital">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead eyebrow="Take a look inside" title="Our spaces, our equipment, our people" intro="A few photos from around the hospital. See more in the gallery." />
        <div className="grid auto-rows-[170px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[210px] sm:gap-5 lg:grid-cols-4">
          {showcase.map((p, i) => (
            <Reveal key={p.src} delay={i * 70} className={`h-full ${p.span}`}>
              <Link href="/gallery" className="group relative block h-full overflow-hidden rounded-2xl bg-slate-200 shadow-sm transition duration-300 hover:shadow-xl sm:rounded-3xl">
                <SafeImg src={p.src} alt={p.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1628]/85 to-transparent p-4 pt-14 sm:p-5">
                  <span className={`${serif.className} block text-sm font-bold text-white sm:text-base`}>{p.title}</span>
                  <span className="mt-2 block h-0.5 w-8 bg-[#2fd8a5] transition-all duration-500 group-hover:w-20" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/gallery" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-8 py-4 text-sm font-bold text-[#0A1628] transition hover:border-[#0891B2] hover:text-[#0891B2]">
            View full gallery <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

// ── PATIENT JOURNEY ─────────────────────────────────────────────────────────

function Journey() {
  return (
    <section className="bg-[#F8FAFC] py-24" aria-label="Your OPD visit">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead eyebrow="Patient information" title="Your OPD visit, step by step" intro="What to expect when you visit the hospital." />
        <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-14 hidden border-t-2 border-dashed border-[#0891B2]/25 lg:block" />
          {journey.map((s, i) => (
            <Reveal key={s.title} delay={i * 100} className="h-full">
              <div className="relative h-full rounded-3xl border border-slate-100 bg-white p-7 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0A1628] text-xl text-white ring-8 ring-[#F8FAFC]">{s.icon}</span>
                <p className={`${serif.className} mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0891B2]`}>Step {i + 1}</p>
                <h3 className={`${serif.className} mt-1 text-xl font-bold text-[#0A1628]`}>{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-500">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── DOCTOR SPOTLIGHT ────────────────────────────────────────────────────────

function DoctorsSpotlight() {
  return (
    <section className="bg-white py-24" aria-label="Featured specialist">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] border border-slate-100 bg-[#F8FAFC] shadow-xl">
            <div className="grid items-center lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative flex items-center justify-center p-8 lg:p-12">
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2fd8a5]/20 blur-3xl" />
                <div className="relative aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-3xl border-4 border-white bg-slate-200 shadow-2xl">
                  <SafeImg src={DOCTOR.photo} alt={DOCTOR.name} className="h-full w-full object-cover" />
                </div>
              </div>

              <div className="bg-white p-8 sm:p-10 lg:p-14">
                <span className="inline-block rounded-full bg-[#E0F2FE] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0891B2]">Featured specialist</span>
                <h2 className={`${serif.className} mt-5 text-3xl font-bold text-[#0A1628] sm:text-4xl`}>{DOCTOR.name}</h2>
                <p className="mt-1 text-lg font-semibold text-[#0891B2]">{DOCTOR.role}</p>

                <div className="mt-5 flex flex-wrap gap-3">
                  {DOCTOR.badges.map((b) => (
                    <span key={b} className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                      {b}
                    </span>
                  ))}
                </div>

                <p className="mt-6 text-base leading-8 text-slate-600">{DOCTOR.bio}</p>

                <dl className="mt-6 space-y-3 text-[15px]">
                  {[
                    ['Languages', DOCTOR.languages],
                    ['Consultation fee', DOCTOR.fee],
                    ['OPD timing', DOCTOR.opd],
                  ].map(([k, v]) => (
                    <div key={k} className="flex flex-wrap gap-x-3 border-b border-slate-100 pb-3">
                      <dt className="w-40 font-bold text-[#0A1628]">{k}</dt>
                      <dd className="text-slate-500">{v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/contact" className="rounded-xl bg-[#0A1628] px-8 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#13223b]">
                    Book appointment
                  </Link>
                  <Link href="/doctors" className="rounded-xl border border-slate-300 px-8 py-4 font-bold text-[#0A1628] transition hover:border-[#0891B2] hover:text-[#0891B2]">
                    View all doctors
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ── TIMINGS ─────────────────────────────────────────────────────────────────

function Timings() {
  const now = useIndiaClock()
  const today = now?.day
  const opdOpen = !!now && now.day !== 'Sun' && now.hour >= 8 && now.hour < 20

  return (
    <section className="bg-[#F8FAFC] py-24" aria-label="Opening hours">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <Eyebrow>Timings</Eyebrow>
          <h2 className={`${serif.className} mt-4 text-3xl font-bold leading-tight text-[#0A1628] sm:text-4xl lg:text-[2.6rem]`}>When we are open</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-500 sm:text-base">
            Emergency services never close. OPD runs Monday to Saturday. Times are in Indian Standard Time; please call ahead on public holidays.
          </p>

          <div className="mt-6 flex min-h-[2.5rem] flex-wrap gap-3">
            {now && (
              <>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Emergency is open
                </span>
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                    opdOpen ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${opdOpen ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                  OPD is {opdOpen ? 'open now' : 'closed now'}
                </span>
              </>
            )}
          </div>

          <a href={HOSPITAL.phoneHref} className="mt-8 inline-flex items-center gap-3 rounded-xl bg-red-600 px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-red-700">
            📞 Emergency: {HOSPITAL.phone}
          </a>
        </Reveal>

        <Reveal delay={120}>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Opening hours for OPD and Emergency</caption>
              <thead className="bg-[#0A1628] text-white">
                <tr>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider">Day</th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider">OPD</th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider">Emergency</th>
                </tr>
              </thead>
              <tbody>
                {WEEK.map((d) => {
                  const isToday = today === d.short
                  return (
                    <tr key={d.short} className={`border-t border-slate-100 ${isToday ? 'bg-[#E6FAF3]' : ''}`}>
                      <td className="px-5 py-4 font-bold text-[#0A1628]">
                        {d.name}
                        {isToday && <span className="ml-2 rounded-full bg-[#0F766E] px-2 py-0.5 text-[10px] font-bold uppercase text-white">Today</span>}
                      </td>
                      <td className={`px-5 py-4 ${d.opd === 'Closed' ? 'text-slate-400' : 'text-slate-600'}`}>{d.opd}</td>
                      <td className="px-5 py-4 text-slate-600">24 hours</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ── TESTIMONIALS (hidden until you add real feedback above) ─────────────────

function Testimonials() {
  if (testimonials.length === 0) return null
  return (
    <section className="bg-white py-24" aria-label="Patient feedback">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead eyebrow="Patient feedback" title="In their own words" />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <Reveal key={t.name} className="h-full">
              <figure className="h-full rounded-3xl border border-slate-100 bg-[#F8FAFC] p-7">
                <blockquote className="text-[15px] italic leading-relaxed text-slate-600">&ldquo;{t.text}&rdquo;</blockquote>
                <figcaption className="mt-5 text-sm font-bold text-[#0A1628]">{t.name}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── FAQ ─────────────────────────────────────────────────────────────────────

function Faq() {
  return (
    <section className="bg-white py-24" aria-label="Frequently asked questions">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Good to know</Eyebrow>
          <h2 className={`${serif.className} mt-4 text-3xl font-bold leading-tight text-[#0A1628] sm:text-4xl lg:text-[2.6rem]`}>Questions patients often ask</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-500 sm:text-base">Cannot find your answer? Call the reception desk and our staff will help.</p>
          <a href={HOSPITAL.phoneHref} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0A1628] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#13223b]">
            📞 {HOSPITAL.phone}
          </a>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 50}>
              <details className="group rounded-2xl border border-slate-200 bg-white px-6 py-5 transition open:border-[#0891B2]/40 open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#0A1628] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E0F2FE] text-lg leading-none text-[#0891B2] transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-500">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── LOCATION ────────────────────────────────────────────────────────────────

function Location() {
  const rows = [
    { icon: '📍', label: 'Address', value: HOSPITAL.address, href: DIRECTIONS_URL },
    { icon: '📞', label: 'Phone', value: HOSPITAL.phone, href: HOSPITAL.phoneHref },
    { icon: '✉️', label: 'Email', value: HOSPITAL.email, href: `mailto:${HOSPITAL.email}` },
    { icon: '🕗', label: 'Hours', value: 'Emergency 24/7 · OPD Mon – Sat, 8 AM – 8 PM', href: '/contact' },
  ]
  return (
    <section className="bg-[#F8FAFC] py-24" aria-label="Location and contact">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead eyebrow="Visit us" title="Find the hospital" intro="Opposite the ISKCON Temple on Barshi Road, Latur." />
        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="space-y-3 lg:col-span-2">
            {rows.map((r) => (
              <SmartLink key={r.label} href={r.href} className="group flex gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E0F2FE] text-lg">{r.icon}</span>
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">{r.label}</span>
                  <span className="mt-0.5 block text-[14px] font-semibold leading-snug text-[#0A1628] group-hover:text-[#0891B2]">{r.value}</span>
                </span>
              </SmartLink>
            ))}
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl bg-[#0A1628] py-4 text-center text-sm font-bold text-white transition hover:bg-[#13223b]"
            >
              Get directions →
            </a>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-3">
            <div className="h-full min-h-[360px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-xl">
              <iframe
                title="Map showing Patil Multispeciality Hospital, Latur"
                src={MAP_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[360px] w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ── CALL TO ACTION ──────────────────────────────────────────────────────────

function CtaBanner() {
  return (
    <section className="relative overflow-hidden py-24" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #0C6E91 100%)' }}>
      <svg aria-hidden="true" viewBox="0 0 1200 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-1/2 h-28 w-full -translate-y-1/2 opacity-20">
        <path
          pathLength={1}
          className="ecg-line"
          fill="none"
          stroke="#2fd8a5"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M0 60 H280 L310 60 L330 20 L355 105 L380 5 L405 60 H560 L580 48 L600 60 H760 L790 60 L810 20 L835 105 L860 5 L885 60 H1200"
        />
      </svg>
      <Reveal className="relative mx-auto max-w-4xl px-4 text-center text-white">
        <h2 className={`${serif.className} mb-4 text-3xl font-bold tracking-tight md:text-5xl`}>Your health is our priority</h2>
        <p className="mb-10 text-[15px] leading-relaxed text-white/70 sm:text-base">Book an appointment today and take the first step toward better health.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-8 py-4 text-sm font-bold text-[#0A1628] transition hover:-translate-y-0.5 hover:bg-[#FBBF24]">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Book an Appointment
          </Link>
          <a href={HOSPITAL.phoneHref} className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-8 py-4 text-sm font-bold text-white transition hover:bg-white/20">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call Emergency
          </a>
        </div>
      </Reveal>
    </section>
  )
}

// ── PAGE ────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      <style>{`
        .rv { opacity: 0; transform: translateY(26px); transition: opacity .9s cubic-bezier(.22,1,.36,1) var(--d, 0ms), transform .9s cubic-bezier(.22,1,.36,1) var(--d, 0ms) }
        .rv[data-in="true"] { opacity: 1; transform: none }
        @keyframes ecgDraw { 0% { stroke-dashoffset: 1 } 60% { stroke-dashoffset: 0 } 100% { stroke-dashoffset: -1 } }
        .ecg-line { stroke-dasharray: 1; animation: ecgDraw 5s linear infinite }
        @keyframes floaty { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-8px) } }
        .floaty { animation: floaty 5s ease-in-out infinite }
        @media (prefers-reduced-motion: reduce) {
          .rv { opacity: 1; transform: none; transition: none }
          .ecg-line, .floaty { animation: none; stroke-dashoffset: 0 }
        }
      `}</style>

      <Hero />
      <QuickInfo />
      <AboutIntro />
      <Milestones />
      <Specialties />
      <WhyUs />
      <EquipmentShowcase />
      <InsideHospital />
      <Journey />
      <DoctorsSpotlight />
      <Timings />
      <Testimonials />
      <Faq />
      <Location />
      <CtaBanner />

      <p className="mx-auto max-w-4xl px-4 py-8 text-center text-xs leading-relaxed text-slate-400">
        This page gives general, factual information about the hospital. It is not medical advice and does not guarantee any treatment outcome. Please consult a registered
        medical practitioner about your health.
      </p>
    </>
  )
}