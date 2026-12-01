'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

/* ═════════════════════════════════════════════════════════════════════════════
   ABOUT PAGE · Patil Multispeciality Hospital          Save as app/about/page.tsx

   NMC ethical advertising guidelines (06 Oct 2026), checklist used on this page:
   ✔ Only factual, verifiable information: name, location, contact, departments,
     facilities, services, emergency services, accreditation status, charges.
   ✔ Doctor directory: name, recognised qualification, speciality, registration
     number, availability. Same format for everyone, no ranking, no "featured".
   ✔ Doctor photographs OFF by default (SHOW_DOCTOR_PHOTOS = false).
   ✘ Never add: "best", "No.1", "leading", "nationally recognised", comparisons,
     guarantees, success rates, testimonials, star ratings, before/after photos,
     offers or discounts.
   ✔ Every number and milestone must be backed by a document you hold.
   ═════════════════════════════════════════════════════════════════════════════ */

/* ───────────── 1. LOOK ───────────── */

// 'navy' matches your live site. The others are quieter alternatives.
const ACTIVE_THEME: 'navy' | 'slate' | 'teal' | 'sage' = 'navy'

const THEMES = {
  navy: { ink: '#0B2342', navy: '#0F2F57', blue: '#0B7FC4', accent: '#2CC59B', amber: '#F5A524', soft: '#F1F6FB', line: '#DFE8F1', muted: '#58697D' },
  slate: { ink: '#1C2733', navy: '#2B3B4E', blue: '#4A6785', accent: '#6FB3A5', amber: '#D9A24B', soft: '#F4F6F8', line: '#E2E7EC', muted: '#5E6B79' },
  teal: { ink: '#08272B', navy: '#0E4047', blue: '#1F7A7C', accent: '#3DBDA6', amber: '#E39A45', soft: '#F2F7F7', line: '#DCE7E7', muted: '#587073' },
  sage: { ink: '#22312A', navy: '#2F4A3E', blue: '#4F7A65', accent: '#7DB896', amber: '#C9A25B', soft: '#F4F7F5', line: '#E1E8E3', muted: '#5D6D64' },
}

// Tailwind class for headings. Your site headings are a serif, so 'font-serif'.
// If your headings use a custom class (for example 'font-display'), put it here.
const HEADING_FONT = 'font-serif'

// Space above the hero. Your navbar is solid on this page, so this stays small.
// If you make the navbar transparent over the hero, use 'pt-32 md:pt-40'.
const HERO_TOP = 'pt-12 md:pt-16'

// Files inside /public
const TEAM_PHOTO = '/images/Staff.jpg'
const BUILDING_PHOTO = '' // optional, for example '/images/hospital.jpg'. Shown in the Capacity section.

// NMC: a doctor's photo must not be used for self-advertisement. Keep false unless the
// photo is a plain identification photo and your medical director approves.
const SHOW_DOCTOR_PHOTOS = false

/* ───────────── 2. HOSPITAL DATA (edit only this block) ───────────── */

const HOSPITAL = {
  name: 'Patil Multispeciality Hospital',
  city: 'Latur',
  established: 1999,
  bedsAtStart: 50,
  doctorsAtStart: 20,
  bedsNow: 500,
  opd: { days: 'Monday to Saturday', open: 8, close: 20 }, // 24-hour clock
}

// Facts a patient can verify. Replace each [bracketed] value with the document's details.
const details: { label: string; value: string }[] = [
  { label: 'Registered name', value: HOSPITAL.name },
  { label: 'Established', value: String(HOSPITAL.established) },
  { label: 'Address', value: '[Full postal address]' },
  { label: 'OPD phone', value: '[Phone number]' },
  { label: 'Emergency phone', value: '[Emergency phone number]' },
  { label: 'Email', value: '[Official email address]' },
  { label: 'Clinical establishment registration', value: '[Registration no., issuing authority, valid until]' },
  { label: 'Accreditation', value: '[Accrediting body, certificate no., valid until]' },
  { label: 'Charges', value: '[Where the fee schedule can be seen]' },
]

const milestones = [
  { year: 1999, title: 'Hospital established', desc: 'Services began with 50 beds and 20 specialist doctors.', tag: '50 beds' },
  { year: 2005, title: 'NABH accreditation', desc: 'The hospital received NABH accreditation.', tag: 'Accreditation' },
  { year: 2011, title: 'Oncology department', desc: 'Oncology services started, with PET-CT and radiation therapy facilities.', tag: 'Oncology' },
  { year: 2016, title: 'Robotic-assisted surgery', desc: 'Robotic-assisted surgery became available at the hospital.', tag: 'Surgery' },
  { year: 2020, title: 'Digital health services', desc: 'Tele-consultation and digital health records were introduced.', tag: 'Online care' },
  { year: 2024, title: 'Capacity expansion', desc: 'Added ICU towers, a trauma centre and a women and child wing, taking capacity to 500 beds.', tag: '500 beds' },
]

type IconName = 'heart' | 'brain' | 'bone' | 'child' | 'woman' | 'ribbon' | 'target' | 'eye' | 'leaf' | 'shield' | 'lock' | 'hand' | 'file' | 'steth' | 'flask' | 'calendar' | 'clock' | 'bed'

const departments: { name: string; icon: IconName; about: string; tone: string }[] = [
  { name: 'Cardiology', icon: 'heart', about: 'Evaluation and care for conditions of the heart and blood vessels.', tone: 'bg-rose-50 text-rose-600' },
  { name: 'Neurology', icon: 'brain', about: 'Evaluation and care for conditions of the brain, spine and nerves.', tone: 'bg-violet-50 text-violet-600' },
  { name: 'Orthopaedics', icon: 'bone', about: 'Care for bones, joints, muscles and injuries.', tone: 'bg-sky-50 text-sky-600' },
  { name: 'Paediatrics', icon: 'child', about: 'Medical care for infants, children and adolescents.', tone: 'bg-amber-50 text-amber-600' },
  { name: 'Gynaecology', icon: 'woman', about: "Care for women's reproductive health and pregnancy.", tone: 'bg-pink-50 text-pink-600' },
  { name: 'Oncology', icon: 'ribbon', about: 'Evaluation and treatment services for cancer.', tone: 'bg-emerald-50 text-emerald-600' },
]

const pillars: { label: string; icon: IconName; text: string }[] = [
  { label: 'Our mission', icon: 'target', text: 'To provide accessible, compassionate healthcare supported by appropriate medical technology for people across the region.' },
  { label: 'Our vision', icon: 'eye', text: 'To contribute to a healthier community through patient safety, continuous learning and responsible medical practice.' },
  { label: 'Our philosophy', icon: 'leaf', text: 'We aim to treat the person and not only the condition, with individual care plans and room for every question.' },
]

const values: { title: string; icon: IconName; desc: string }[] = [
  { title: 'Compassion', icon: 'hand', desc: 'Listening with empathy and protecting the dignity of every patient.' },
  { title: 'Safety', icon: 'shield', desc: 'Following clinical protocols and infection-control practices.' },
  { title: 'Privacy', icon: 'lock', desc: 'Keeping patient information and records confidential.' },
  { title: 'Integrity', icon: 'file', desc: 'Explaining options, risks and charges clearly and honestly.' },
]

const visitSteps: { title: string; icon: IconName; desc: string }[] = [
  { title: 'Register', icon: 'calendar', desc: 'Share your details at the reception desk. Carry a photo ID.' },
  { title: 'Consult', icon: 'steth', desc: 'Discuss your symptoms and history. Bring earlier reports and medicines.' },
  { title: 'Investigate', icon: 'flask', desc: 'Complete any tests advised by your doctor.' },
  { title: 'Follow up', icon: 'file', desc: 'Review results, understand the plan and note your next visit.' },
]

// Same format for every doctor. Keep the list in a neutral order (for example alphabetical).
// Replace every [bracketed] value with registered details.
const doctors = [
  { photo: '', name: 'Dr. [Full Name]', qualification: '[MBBS, MD]', speciality: '[Speciality]', regNo: '[MMC Reg. No.]', availability: '[Days, time]' },
  { photo: '', name: 'Dr. [Full Name]', qualification: '[MBBS, MS]', speciality: '[Speciality]', regNo: '[MMC Reg. No.]', availability: '[Days, time]' },
  { photo: '', name: 'Dr. [Full Name]', qualification: '[MBBS, DNB]', speciality: '[Speciality]', regNo: '[MMC Reg. No.]', availability: '[Days, time]' },
]

// Doctor responsible for this page's content.
const reviewer = { name: 'Dr. [Full Name]', qualification: '[Qualifications]', regNo: '[MMC Registration No.]', reviewedOn: '[Date of review]' }

/* ───────────── SHARED PIECES ───────────── */

const ICONS: Record<IconName, string> = {
  heart: 'M12 20s-8-4.8-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6.200-8 11-8 11zM6 12h3l1.500-3 3 6 1.500-3h3',
  brain: 'M12 5a3 3 0 00-6 1 3 3 0 00-2 5 3.500 3.500 0 002 6 3 3 0 006 1V5zm0 0a3 3 0 016 1 3 3 0 012 5 3.500 3.500 0 01-2 6 3 3 0 01-6 1',
  bone: 'M8.500 15.500l7-7M8.500 15.500a2.500 2.500 0 10-3.500 1 2.500 2.500 0 103.500 2.500c.5-1.200 0-2.500 0-3.500zm7-7c1 0 2.300.5 3.500 0a2.500 2.500 0 10-2.500-3.500 2.500 2.500 0 10-1 3.500z',
  child: 'M12 3a4 4 0 100 8 4 4 0 000-8zM5 21a7 7 0 0114 0M10.500 7h.01M13.500 7h.01',
  woman: 'M12 3a5 5 0 100 10 5 5 0 000-10zM12 13v8M8.500 17.500h7',
  ribbon: 'M9 21l6.500-11.500C17 6.500 15.500 3 12 3S7 6.500 8.500 9.500L15 21',
  target: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8zM12 12h.01',
  eye: 'M2 12s3.500-6 10-6 10 6 10 6-3.500 6-10 6S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z',
  leaf: 'M5 19C5 10 10 5 20 4c0 10-5 15-14 15M5 20c2-5 5-8 9-10',
  shield: 'M12 3l8 3v6c0 5-3.500 7.700-8 9-4.500-1.300-8-4-8-9V6l8-3zM8.500 12l2.500 2.500 4.500-5',
  lock: 'M6 11h12v10H6zM9 11V7a3 3 0 016 0v4M12 15v2',
  hand: 'M12 20l-6.500-6.500a4 4 0 015.700-5.700l.8.8.8-.8a4 4 0 015.700 5.700L12 20z',
  file: 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5',
  steth: 'M5 3v6a5 5 0 0010 0V3M10 14v2a5 5 0 0010 0v-2M20 10a2 2 0 100 4 2 2 0 000-4z',
  flask: 'M9 3h6M10 3v6l-5.500 9.500A1.700 1.700 0 006 21h12a1.700 1.700 0 001.500-2.500L14 9V3M7.500 15h9',
  calendar: 'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5M9 15h6M12 12v6',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
  bed: 'M3 18V6M3 14h18v4M21 14v-2a3 3 0 00-3-3h-7v5M7 11h.01',
}

function Icon({ name, className = 'h-6 w-6' }: { name: IconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  )
}

function Pulse({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path className="pulse-line" pathLength={100} d="M0 50H250l20-14 22 28 28-58 30 80 24-36h200l20-14 22 28 28-58 30 80 24-36h502" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

const tint = (color: string, pct: number) => `color-mix(in srgb, var(--${color}) ${pct}%, white)`

function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])
  return { ref, inView }
}

/* 0 to 1 as an element scrolls through the viewport */
function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    let raf = 0
    const calc = () => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      setP(Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height)))
    }
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(calc)
    }
    calc()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])
  return { ref, p }
}

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${inView ? 'reveal-on' : ''} ${className}`}>
      {children}
    </div>
  )
}

function CountUp({ value }: { value: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(value)
      return
    }
    let raf = 0
    const start = performance.now()
    const step = (t: number) => {
      const p = Math.min((t - start) / 1400, 1)
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])
  return <span ref={ref}>{n}</span>
}

function PageProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    let raf = 0
    const calc = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setP(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(calc)
    }
    calc()
    window.addEventListener('scroll', on, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
    }
  }, [])
  return <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[var(--accent)]" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />
}

function SectionHead({ eyebrow, title, text, dark = false, center = false }: { eyebrow: string; title: string; text?: string; dark?: boolean; center?: boolean }) {
  return (
    <Reveal className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className={`mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)] ${center ? 'justify-center' : ''}`}>
        <span className="rule h-px w-10 bg-[var(--accent)]" />
        {eyebrow}
      </p>
      <h2 className={`${HEADING_FONT} text-3xl font-bold leading-tight tracking-tight md:text-[2.75rem] ${dark ? 'text-white' : 'text-[var(--ink)]'}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-white/75' : 'text-[var(--muted)]'}`}>{text}</p>}
    </Reveal>
  )
}

/* ───────────── HERO: text + framed photo, facts card overlapping the edge ───────────── */

function Hero() {
  const facts = [
    { label: 'Year established', node: <span>{HOSPITAL.established}</span>, icon: 'calendar' as IconName },
    { label: 'Bed capacity', node: <CountUp value={HOSPITAL.bedsNow} />, icon: 'bed' as IconName },
    { label: 'Departments listed', node: <CountUp value={departments.length} />, icon: 'steth' as IconName },
    { label: 'Emergency services', node: <span>24×7</span>, icon: 'clock' as IconName },
  ]

  return (
    <section className="relative pb-24 md:pb-28" style={{ background: 'linear-gradient(135deg, var(--ink) 0%, var(--navy) 55%, color-mix(in srgb, var(--blue) 65%, var(--navy)) 100%)' }}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-[var(--blue)] opacity-20 blur-3xl" />
        <div className="absolute -bottom-40 left-10 h-80 w-80 rounded-full bg-[var(--accent)] opacity-10 blur-3xl" />
        <Pulse className="absolute bottom-24 left-0 h-20 w-full text-[var(--accent)] opacity-25" />
      </div>

      <div className={`relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-6 md:px-8 lg:grid-cols-[1.05fr_0.95fr] ${HERO_TOP}`}>
        <div>
          <nav aria-label="Breadcrumb" className="rise mb-6 text-sm text-white/60" style={{ '--d': '0ms' } as CSSProperties}>
            <Link href="/" className="transition hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">About us</span>
          </nav>
          <h1 className={`${HEADING_FONT} rise font-bold text-white`} style={{ '--d': '120ms', fontSize: 'clamp(2rem, 3.4vw + 0.5rem, 3.25rem)', lineHeight: 1.14, letterSpacing: '-0.015em', textWrap: 'balance' } as CSSProperties}>
            A multispeciality hospital in {HOSPITAL.city}, established in {HOSPITAL.established}
          </h1>
          <p className="rise mt-5 max-w-xl text-base leading-relaxed text-white/75 md:text-lg" style={{ '--d': '240ms' } as CSSProperties}>
            Read about the hospital’s history, departments, timings and doctors, with details you can verify.
          </p>
          <div className="rise mt-7 flex flex-wrap gap-3" style={{ '--d': '360ms' } as CSSProperties}>
            <Link href="/contact" className="rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[var(--ink)] shadow-lg transition hover:-translate-y-0.5 hover:bg-[var(--soft)]">Contact &amp; Location</Link>
            <Link href="/doctors" className="rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10">Doctor Directory</Link>
          </div>
        </div>

        <figure className="rise relative mx-auto w-full max-w-xl lg:max-w-none" style={{ '--d': '300ms' } as CSSProperties}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-white/90 bg-[var(--navy)] shadow-2xl shadow-black/30">
            <Image src={TEAM_PHOTO} alt={`Staff members of ${HOSPITAL.name}`} fill priority sizes="(min-width: 1024px) 560px, 92vw" className="kb object-cover object-center" />
            <div className="absolute inset-x-0 bottom-0 h-1/3" style={{ background: 'linear-gradient(0deg, color-mix(in srgb, var(--ink) 70%, transparent), transparent)' }} />
            <figcaption className="absolute bottom-4 left-5 text-sm font-medium text-white">Members of our hospital team</figcaption>
          </div>
          <div className="float absolute -left-3 -top-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl md:-left-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--blue)]" style={{ background: tint('blue', 12) }}><Icon name="calendar" className="h-5 w-5" /></span>
            <span className="text-sm leading-tight"><span className="block text-xs text-[var(--muted)]">Established</span><span className="font-bold text-[var(--ink)]">{HOSPITAL.established}</span></span>
          </div>
          <div className="float-2 absolute -bottom-5 -right-3 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl md:-right-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--accent)]" style={{ background: tint('accent', 16) }}><Icon name="bed" className="h-5 w-5" /></span>
            <span className="text-sm leading-tight"><span className="block text-xs text-[var(--muted)]">Bed capacity</span><span className="font-bold text-[var(--ink)]">{HOSPITAL.bedsNow}</span></span>
          </div>
        </figure>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 translate-y-1/2 px-5 md:px-8">
        <dl className="rise mx-auto grid max-w-6xl grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-2xl shadow-[var(--ink)]/15 lg:grid-cols-4" style={{ '--d': '480ms' } as CSSProperties}>
          {facts.map((f, i) => (
            <div key={f.label} className={`flex items-center gap-4 p-5 md:p-7 ${i > 0 ? 'lg:border-l lg:border-[var(--line)]' : ''} ${i === 1 ? 'border-l border-[var(--line)]' : ''} ${i >= 2 ? 'border-t border-[var(--line)] lg:border-t-0' : ''} ${i === 3 ? 'border-l border-[var(--line)]' : ''}`}>
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[var(--blue)] sm:flex" style={{ background: tint('blue', 10) }}><Icon name={f.icon} className="h-5 w-5" /></span>
              <div className="flex flex-col-reverse">
                <dt className="text-xs text-[var(--muted)] md:text-sm">{f.label}</dt>
                <dd className={`${HEADING_FONT} text-2xl font-bold text-[var(--ink)] md:text-3xl`}>{f.node}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ───────────── MISSION / VISION / PHILOSOPHY ───────────── */

function Pillars() {
  const tones = [tint('blue', 9), tint('accent', 13), tint('amber', 15)]
  const chips = ['text-[var(--blue)]', 'text-[var(--accent)]', 'text-[var(--amber)]']

  return (
    <section className="bg-white pb-20 pt-44 md:pb-24 md:pt-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead eyebrow="What guides us" title="Mission, vision and philosophy" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.label} delay={i * 120}>
              <article className="group h-full rounded-3xl p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[var(--ink)]/10" style={{ background: tones[i] }}>
                <span className={`mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm transition duration-300 group-hover:scale-105 ${chips[i]}`}>
                  <Icon name={p.icon} className="h-7 w-7" />
                </span>
                <h3 className={`${HEADING_FONT} mb-3 text-2xl font-bold text-[var(--ink)]`}>{p.label}</h3>
                <p className="leading-relaxed text-[var(--muted)]">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────── JOURNEY: "then and now" card + timeline that draws on scroll ───────────── */

function Journey() {
  const { ref, p } = useScrollProgress<HTMLOListElement>()
  const n = milestones.length

  return (
    <section className="bg-[var(--soft)] py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead eyebrow="Our journey" title="How the hospital has grown" text={`Key changes at the hospital since ${HOSPITAL.established}.`} />
          <Reveal delay={150} className="mt-10">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[var(--line)] bg-white p-6">
                <p className="text-xs font-semibold text-[var(--muted)]">{HOSPITAL.established}</p>
                <p className={`${HEADING_FONT} mt-2 text-3xl font-bold text-[var(--ink)]`}>{HOSPITAL.bedsAtStart} beds</p>
                <p className="mt-1 text-sm text-[var(--muted)]">{HOSPITAL.doctorsAtStart} specialist doctors</p>
              </div>
              <div className="rounded-2xl bg-[var(--navy)] p-6 text-white">
                <p className="text-xs font-semibold text-white/60">Today</p>
                <p className={`${HEADING_FONT} mt-2 text-3xl font-bold`}>{HOSPITAL.bedsNow} beds</p>
                <p className="mt-1 text-sm text-white/70">{departments.length} departments listed</p>
              </div>
            </div>
          </Reveal>
        </div>

        <ol ref={ref} className="relative pl-8 md:pl-12">
          <span className="absolute bottom-0 left-0 top-0 w-px bg-[var(--line)]" aria-hidden="true" />
          <span className="absolute left-0 top-0 w-0.5 bg-[var(--blue)]" style={{ height: `${p * 100}%` }} aria-hidden="true" />
          {milestones.map((m, i) => {
            const reached = p >= (i + 0.2) / n
            return (
              <li key={m.year} className="relative pb-8 last:pb-0">
                <span className={`absolute -left-[40px] top-7 h-4 w-4 rounded-full border-[3px] border-[var(--soft)] transition-colors duration-500 md:-left-[56px] ${reached ? 'bg-[var(--blue)]' : 'bg-[var(--line)]'}`} />
                <Reveal>
                  <article className="rounded-2xl border border-[var(--line)] bg-white p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[var(--ink)]/10 md:p-7">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <p className={`${HEADING_FONT} text-3xl font-bold text-[var(--blue)]`}>{m.year}</p>
                      <span className="rounded-full px-3 py-1 text-xs font-semibold text-[var(--blue)]" style={{ background: tint('blue', 10) }}>{m.tag}</span>
                    </div>
                    <h3 className="mb-1 text-lg font-bold text-[var(--ink)]">{m.title}</h3>
                    <p className="leading-relaxed text-[var(--muted)]">{m.desc}</p>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/* ───────────── CAPACITY: same data, two ways (dots or bars) ───────────── */

function Capacity() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [view, setView] = useState<'dots' | 'bars'>('dots')
  const total = Math.round(HOSPITAL.bedsNow / 10)
  const initial = Math.round(HOSPITAL.bedsAtStart / 10)
  const multiple = Math.round(HOSPITAL.bedsNow / HOSPITAL.bedsAtStart)

  return (
    <section className="relative overflow-hidden py-20 md:py-24" style={{ background: 'linear-gradient(135deg, var(--ink) 0%, var(--navy) 100%)' }}>
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[var(--blue)] opacity-20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <SectionHead dark eyebrow="Capacity" title={`From ${HOSPITAL.bedsAtStart} beds to ${HOSPITAL.bedsNow}`} text={`The hospital opened in ${HOSPITAL.established} with ${HOSPITAL.bedsAtStart} beds. Today it has ${HOSPITAL.bedsNow}, which is ${multiple} times the original capacity.`} />
          {BUILDING_PHOTO ? (
            <Reveal delay={150} className="mt-10">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/15">
                <Image src={BUILDING_PHOTO} alt={`${HOSPITAL.name} building, ${HOSPITAL.city}`} fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover" />
              </div>
            </Reveal>
          ) : (
            <dl className="mt-10 grid max-w-md grid-cols-2 gap-8 border-t border-white/15 pt-8">
              <div>
                <dd className={`${HEADING_FONT} text-4xl font-bold text-[var(--accent)]`}>{HOSPITAL.bedsAtStart}</dd>
                <dt className="mt-1 text-sm text-white/60">beds in {HOSPITAL.established}</dt>
              </div>
              <div>
                <dd className={`${HEADING_FONT} text-4xl font-bold text-white`}><CountUp value={HOSPITAL.bedsNow} /></dd>
                <dt className="mt-1 text-sm text-white/60">beds today</dt>
              </div>
            </dl>
          )}
        </div>

        <div ref={ref} className="mx-auto w-full max-w-lg rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur md:p-9">
          <div className="mb-7 inline-flex rounded-full border border-white/20 p-1 text-sm font-semibold" role="group" aria-label="Chart type">
            {(['dots', 'bars'] as const).map((v) => (
              <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={`rounded-full px-5 py-1.5 capitalize transition ${view === v ? 'bg-white text-[var(--ink)]' : 'text-white/70 hover:text-white'}`}>{v}</button>
            ))}
          </div>

          {view === 'dots' ? (
            <div key="dots" className="fade" role="img" aria-label={`Chart: ${HOSPITAL.bedsAtStart} beds in ${HOSPITAL.established}, ${HOSPITAL.bedsNow} beds now`}>
              <div className="grid grid-cols-10 gap-2">
                {Array.from({ length: total }, (_, i) => (
                  <span key={i} style={{ transitionDelay: `${i * 18}ms` }} className={`aspect-square rounded-[3px] transition duration-500 motion-reduce:transition-none ${inView ? 'scale-100 opacity-100' : 'scale-50 opacity-0'} ${i < initial ? 'bg-[var(--accent)]' : 'bg-[var(--blue)]'}`} />
                ))}
              </div>
              <ul className="mt-6 space-y-2 text-sm text-white/75">
                <li className="flex items-center gap-3"><span className="h-3 w-3 rounded-[3px] bg-[var(--accent)]" /> Beds in {HOSPITAL.established}</li>
                <li className="flex items-center gap-3"><span className="h-3 w-3 rounded-[3px] bg-[var(--blue)]" /> Beds added since</li>
              </ul>
              <p className="mt-4 text-xs text-white/50">Each square represents 10 beds. The chart is symbolic.</p>
            </div>
          ) : (
            <div key="bars" className="fade space-y-7" role="img" aria-label={`Bar chart: ${HOSPITAL.bedsAtStart} beds in ${HOSPITAL.established}, ${HOSPITAL.bedsNow} beds now`}>
              {[
                { label: String(HOSPITAL.established), value: HOSPITAL.bedsAtStart, color: 'bg-[var(--accent)]' },
                { label: 'Today', value: HOSPITAL.bedsNow, color: 'bg-[var(--blue)]' },
              ].map((b, i) => (
                <div key={b.label}>
                  <div className="mb-2 flex justify-between text-sm text-white/75"><span>{b.label}</span><span className="font-semibold text-white">{b.value} beds</span></div>
                  <div className="h-4 overflow-hidden rounded-full bg-white/10">
                    <div className={`h-full rounded-full transition-all duration-1000 ease-out motion-reduce:transition-none ${b.color}`} style={{ width: inView ? `${(b.value / HOSPITAL.bedsNow) * 100}%` : '0%', transitionDelay: `${i * 200}ms` }} />
                  </div>
                </div>
              ))}
              <p className="text-xs text-white/50">Both bars use the same scale.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ───────────── DEPARTMENTS: soft coloured cards like your home page ───────────── */

function Departments() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead center eyebrow="Departments" title="Services available" text="Select a department to read more." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((d, i) => (
            <Reveal key={d.name} delay={(i % 3) * 100}>
              <Link href="/departments" className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[var(--ink)]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
                <span className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl transition duration-300 group-hover:scale-105 ${d.tone}`}><Icon name={d.icon} className="h-7 w-7" /></span>
                <h3 className={`${HEADING_FONT} mb-2 text-2xl font-bold text-[var(--ink)]`}>{d.name}</h3>
                <p className="flex-1 leading-relaxed text-[var(--muted)]">{d.about}</p>
                <span className="mt-6 text-sm font-semibold text-[var(--blue)]">View department <span className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-500 group-hover:scale-x-100" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────── TIMINGS (India time) ───────────── */

const fmt = (h: number) => `${h % 12 || 12}:00 ${h < 12 || h === 24 ? 'AM' : 'PM'}`
const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

function Timings() {
  const { days, open, close } = HOSPITAL.opd
  const { ref, inView } = useInView<HTMLDivElement>()
  const [now, setNow] = useState<{ hour: number; day: number } | null>(null)

  useEffect(() => {
    const tick = () => {
      const d = new Date(Date.now() + 330 * 60 * 1000) // UTC + 5:30
      setNow({ hour: d.getUTCHours() + d.getUTCMinutes() / 60, day: (d.getUTCDay() + 6) % 7 })
    }
    tick()
    const id = setInterval(tick, 60000)
    return () => clearInterval(id)
  }, [])

  const opdOpen = now !== null && now.day < 6 && now.hour >= open && now.hour < close
  const rows = [
    { name: 'Emergency', time: '24 hours, all days', start: 0, end: 24, color: 'bg-[var(--accent)]' },
    { name: 'OPD', time: `${days}, ${fmt(open)} to ${fmt(close)}`, start: open, end: close, color: 'bg-[var(--blue)]' },
  ]

  return (
    <section className="bg-[var(--soft)] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Timings" title="When we are open" />
          {now && (
            <p className="flex items-center gap-3 rounded-full border border-[var(--line)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--ink)] shadow-sm" aria-live="polite">
              <span className="relative flex h-2.5 w-2.5">
                {opdOpen && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />}
                <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${opdOpen ? 'bg-emerald-500' : 'bg-slate-400'}`} />
              </span>
              OPD is {opdOpen ? 'open now' : 'closed now'}. Emergency is open.
            </p>
          )}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div ref={ref} className="rounded-3xl border border-[var(--line)] bg-white p-7 md:p-9">
            {rows.map((r, i) => (
              <div key={r.name} className="mb-8">
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-bold text-[var(--ink)]">{r.name}</p>
                  <p className="text-sm text-[var(--muted)]">{r.time}</p>
                </div>
                <div className="relative h-3.5 rounded-full bg-[var(--soft)]">
                  <div className={`absolute inset-y-0 origin-left rounded-full transition-transform duration-1000 ease-out motion-reduce:transition-none ${r.color} ${inView ? 'scale-x-100' : 'scale-x-0'}`} style={{ left: `${(r.start / 24) * 100}%`, width: `${((r.end - r.start) / 24) * 100}%`, transitionDelay: `${i * 200}ms` }} />
                  {now && <span className="absolute -inset-y-1.5 w-0.5 -translate-x-1/2 rounded bg-[var(--ink)]" style={{ left: `${(now.hour / 24) * 100}%` }} />}
                </div>
              </div>
            ))}
            <div className="flex justify-between text-xs text-[var(--muted)]">
              {['12 AM', '6 AM', '12 PM', '6 PM', '12 AM'].map((t, i) => <span key={i}>{t}</span>)}
            </div>
            <p className="mt-6 text-sm text-[var(--muted)]">The dark marker shows the current time in India. Please call ahead on public holidays.</p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[var(--line)] bg-white">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Weekly timings</caption>
              <thead className="bg-[var(--navy)] text-white">
                <tr><th className="px-6 py-3.5 font-semibold">Day</th><th className="px-6 py-3.5 font-semibold">OPD</th><th className="px-6 py-3.5 font-semibold">Emergency</th></tr>
              </thead>
              <tbody>
                {WEEK.map((day, i) => {
                  const today = now?.day === i
                  return (
                    <tr key={day} className={`border-t border-[var(--line)] ${today ? 'bg-[var(--soft)] font-semibold text-[var(--ink)]' : 'text-[var(--muted)]'}`}>
                      <td className="px-6 py-3.5">{day}{today && <span className="ml-2 rounded-full bg-[var(--accent)] px-2 py-0.5 text-[11px] font-bold text-[var(--ink)]">Today</span>}</td>
                      <td className="px-6 py-3.5">{i < 6 ? `${fmt(open)} – ${fmt(close)}` : 'Closed'}</td>
                      <td className="px-6 py-3.5">24 hours</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────── VALUES ───────────── */

function Values() {
  const tones = [tint('blue', 9), tint('accent', 13), tint('amber', 15), tint('blue', 9)]
  const chips = ['text-[var(--blue)]', 'text-[var(--accent)]', 'text-[var(--amber)]', 'text-[var(--blue)]']

  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead center eyebrow="Our values" title="How we work with patients" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 100}>
              <article className="group h-full rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[var(--ink)]/10" style={{ background: tones[i] }}>
                <span className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm ${chips[i]}`}><Icon name={v.icon} className="h-6 w-6" /></span>
                <h3 className={`${HEADING_FONT} mb-2 text-xl font-bold text-[var(--ink)]`}>{v.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">{v.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────── VISIT: a true sequence, so numbered ───────────── */

function Visit() {
  const { ref, p } = useScrollProgress<HTMLOListElement>()

  return (
    <section className="bg-[var(--soft)] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead eyebrow="Patient information" title="Your OPD visit, step by step" />
        <ol ref={ref} className="relative mt-12 grid gap-6 md:grid-cols-4">
          <span className="absolute left-8 right-8 top-[3.25rem] hidden h-px bg-[var(--line)] md:block" aria-hidden="true" />
          <span className="absolute left-8 right-8 top-[3.25rem] hidden h-0.5 origin-left bg-[var(--blue)] md:block" style={{ transform: `scaleX(${Math.min(1, p * 1.4)})` }} aria-hidden="true" />
          {visitSteps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 120} className="h-full">
                <div className="relative h-full rounded-3xl border border-[var(--line)] bg-white p-6 pt-8">
                  <span className="relative z-10 mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ink)] text-base font-bold text-white ring-8 ring-white">{i + 1}</span>
                  <span className="absolute right-6 top-6 text-[var(--blue)] opacity-60"><Icon name={s.icon} className="h-7 w-7" /></span>
                  <h3 className={`${HEADING_FONT} mb-2 text-xl font-bold text-[var(--ink)]`}>{s.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--muted)]">{s.desc}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ───────────── DOCTOR DIRECTORY: patient-information list, same format for all ───────────── */

function Directory() {
  const cols = 'md:grid-cols-[1.6fr_1fr_1fr_1.1fr_1.3fr]'

  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead eyebrow="Doctor directory" title="Our doctors" text="Names, recognised qualifications, specialities, registration details and availability, for patient information." />
        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-3xl border border-[var(--line)]">
            <div className={`hidden gap-4 bg-[var(--navy)] px-6 py-3.5 text-sm font-semibold text-white md:grid ${cols}`}>
              <span>Name</span><span>Qualification</span><span>Speciality</span><span>Reg. No.</span><span>Availability</span>
            </div>
            <ul>
              {doctors.map((d, i) => (
                <li key={i} className={`grid gap-1 border-t border-[var(--line)] px-6 py-5 text-sm transition first:border-t-0 hover:bg-[var(--soft)] md:grid md:items-center md:gap-4 md:first:border-t ${cols}`}>
                  <span className="flex items-center gap-3 font-bold text-[var(--ink)]">
                    {SHOW_DOCTOR_PHOTOS && d.photo && <Image src={d.photo} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover object-top" />}
                    {d.name}
                  </span>
                  <span className="text-[var(--muted)]"><span className="font-semibold md:hidden">Qualification: </span>{d.qualification}</span>
                  <span className="text-[var(--muted)]"><span className="font-semibold md:hidden">Speciality: </span>{d.speciality}</span>
                  <span className="text-[var(--muted)]"><span className="font-semibold md:hidden">Reg. No.: </span>{d.regNo}</span>
                  <span className="text-[var(--muted)]"><span className="font-semibold md:hidden">Availability: </span>{d.availability}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-sm text-[var(--muted)]">
            Registration numbers can be checked on the{' '}
            <a href="https://www.nmc.org.in/information-desk/indian-medical-register/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--blue)] underline-offset-4 hover:underline">Indian Medical Register</a>.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────── HOSPITAL DETAILS: facts that can be verified ───────────── */

function Details() {
  return (
    <section className="bg-[var(--soft)] py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHead eyebrow="Hospital details" title="Registration and contact" text="Registration and accreditation details are shown as issued. Please ask the reception desk if you wish to see the certificates." />
        <Reveal>
          <dl className="overflow-hidden rounded-3xl border border-[var(--line)] bg-white">
            {details.map((d, i) => (
              <div key={d.label} className={`grid gap-1 px-6 py-4 text-sm sm:grid-cols-[1fr_1.4fr] sm:gap-6 ${i > 0 ? 'border-t border-[var(--line)]' : ''}`}>
                <dt className="text-[var(--muted)]">{d.label}</dt>
                <dd className="font-semibold text-[var(--ink)]">{d.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────── PAGE ───────────── */

const CSS = `
  .rise { opacity: 0; transform: translateY(18px); animation: rise .8s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
  .kb { animation: kb 18s ease-out both; }
  .float { animation: float 6s ease-in-out infinite; }
  .float-2 { animation: float 7s ease-in-out -2s infinite; }
  .reveal { opacity: 0; transform: translateY(16px); transition: opacity .7s ease, transform .7s ease; }
  .reveal-on { opacity: 1; transform: none; }
  .rule { transform: scaleX(0); transform-origin: left; transition: transform .9s ease .2s; }
  .reveal-on .rule { transform: scaleX(1); }
  .fade { animation: fade .5s ease both; }
  .pulse-line { stroke-dasharray: 100; animation: draw 7s linear infinite; }
  @keyframes rise { to { opacity: 1; transform: none; } }
  @keyframes kb { from { transform: scale(1.08); } to { transform: scale(1); } }
  @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
  @keyframes fade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  @keyframes draw { 0% { stroke-dashoffset: 100; } 70%, 100% { stroke-dashoffset: 0; } }
  @media (prefers-reduced-motion: reduce) {
    .rise { opacity: 1; transform: none; animation: none; }
    .kb, .float, .float-2, .fade, .pulse-line { animation: none; }
    .reveal { opacity: 1; transform: none; transition: none; }
    .rule { transform: none; transition: none; }
  }
`

export default function AboutPage() {
  const t = THEMES[ACTIVE_THEME]
  const themeVars = {
    '--ink': t.ink, '--navy': t.navy, '--blue': t.blue, '--accent': t.accent, '--amber': t.amber,
    '--soft': t.soft, '--line': t.line, '--muted': t.muted,
  } as CSSProperties

  return (
    <main className="w-full overflow-x-clip" style={themeVars}>
      <style>{CSS}</style>
      <PageProgress />
      <Hero />
      <Pillars />
      <Journey />
      <Capacity />
      <Departments />
      <Timings />
      <Values />
      <Visit />
      <Directory />
      <Details />

      <section className="bg-white px-5 pb-16 pt-4 md:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl p-8 md:p-12" style={{ background: 'linear-gradient(120deg, var(--ink) 0%, var(--navy) 55%, var(--blue) 130%)' }}>
          <Pulse className="pointer-events-none absolute inset-x-0 bottom-3 h-16 w-full text-[var(--accent)] opacity-25" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className={`${HEADING_FONT} mb-2 text-3xl font-bold text-white md:text-4xl`}>Need information?</h2>
              <p className="text-white/75">Find our address, phone numbers and OPD timings.</p>
            </div>
            <Link href="/contact" className="w-fit rounded-xl bg-[var(--amber)] px-8 py-4 text-sm font-bold text-[var(--ink)] shadow-lg transition hover:-translate-y-0.5 hover:brightness-105">Contact the hospital</Link>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-[var(--line)] pt-6 text-sm leading-relaxed text-[var(--muted)]">
          <p><strong className="text-[var(--ink)]">Content reviewed by:</strong> {reviewer.name}, {reviewer.qualification}. Registration: {reviewer.regNo}. Reviewed on: {reviewer.reviewedOn}.</p>
          <p className="mt-2">This page gives general, factual information about the hospital. It is not medical advice and does not guarantee any treatment outcome. Please consult a registered medical practitioner about your health.</p>
        </div>
      </section>
    </main>
  )
}