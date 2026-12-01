import Link from 'next/link'
import type { Metadata } from 'next'
import type { CSSProperties } from 'react'

/* ═════════════════════════════════════════════════════════════════════════════
   SERVICES PAGE · Patil Multispeciality Hospital        Save as app/services/page.tsx

   Matches your home and About pages: navy gradient hero, soft pastel department
   cards, dark band, amber call-to-action. Server component, so metadata works.
   NMC-safe wording: facts only. No "best", "leading", "advanced", "expert",
   "nationally recognised", guarantees or comparisons.
   ═════════════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  title: 'Services and Departments | Patil Multispeciality Hospital, Latur',
  description: 'Departments and services at Patil Multispeciality Hospital, Latur: cardiology, neurology, orthopaedics, paediatrics, gynaecology and oncology. OPD timings and how to book.',
}

/* ───────────── 1. LOOK (same palette as your About page) ───────────── */

const THEME = { ink: '#0B2342', navy: '#0F2F57', blue: '#0B7FC4', accent: '#2CC59B', amber: '#F5A524', soft: '#F1F6FB', line: '#DFE8F1', muted: '#58697D' }
const HEADING_FONT = 'font-serif'

/* ───────────── 2. DATA (edit only this block) ───────────── */

const HOSPITAL = {
  city: 'Latur',
  bedsNow: 500,
  opd: 'Monday to Saturday',
  opdHours: '8:00 AM to 8:00 PM',
  emergency: '24 hours, all days',
}

type IconName = 'heart' | 'brain' | 'bone' | 'child' | 'woman' | 'ribbon' | 'siren' | 'flask' | 'scan' | 'pill' | 'bed' | 'clock' | 'steth' | 'check' | 'arrow'

// Routes match your folders in app/services/. List only what the hospital really provides.
const departments: { slug: string; name: string; icon: IconName; about: string; includes: string[]; card: string; chip: string; link: string }[] = [
  { slug: 'cardiology', name: 'Cardiology', icon: 'heart', about: 'Evaluation and care for conditions of the heart and blood vessels.', includes: ['Consultation', 'ECG and heart tests', 'Follow-up care'], card: 'bg-rose-50 border-rose-100', chip: 'text-rose-600', link: 'text-rose-600' },
  { slug: 'neurology', name: 'Neurology', icon: 'brain', about: 'Evaluation and care for conditions of the brain, spine and nerves.', includes: ['Consultation', 'Brain and spine imaging', 'Follow-up care'], card: 'bg-violet-50 border-violet-100', chip: 'text-violet-600', link: 'text-violet-600' },
  { slug: 'orthopedics', name: 'Orthopaedics', icon: 'bone', about: 'Care for bones, joints, muscles and injuries.', includes: ['Consultation', 'Fracture and injury care', 'Joint and spine care'], card: 'bg-sky-50 border-sky-100', chip: 'text-sky-600', link: 'text-sky-600' },
  { slug: 'pediatrics', name: 'Paediatrics', icon: 'child', about: 'Medical care for infants, children and adolescents.', includes: ['Child consultation', 'Vaccination', 'Newborn care'], card: 'bg-amber-50 border-amber-100', chip: 'text-amber-600', link: 'text-amber-600' },
  { slug: 'gynecology', name: 'Gynaecology', icon: 'woman', about: "Care for women's reproductive health and pregnancy.", includes: ['Consultation', 'Antenatal care', 'Delivery services'], card: 'bg-pink-50 border-pink-100', chip: 'text-pink-600', link: 'text-pink-600' },
  { slug: 'oncology', name: 'Oncology', icon: 'ribbon', about: 'Evaluation and treatment services for cancer.', includes: ['Consultation', 'Diagnostic evaluation', 'Treatment planning'], card: 'bg-emerald-50 border-emerald-100', chip: 'text-emerald-600', link: 'text-emerald-600' },
]

// Services shared by every department. Keep only what is true for the hospital.
const support: { title: string; icon: IconName; text: string }[] = [
  { title: 'Emergency care', icon: 'siren', text: `Open ${HOSPITAL.emergency}.` },
  { title: 'Laboratory', icon: 'flask', text: 'Blood and other tests advised by your doctor.' },
  { title: 'Imaging', icon: 'scan', text: 'X-ray, ultrasound and other scans.' },
  { title: 'Pharmacy', icon: 'pill', text: 'Medicines available within the hospital.' },
]

const steps = [
  { title: 'Choose a department', text: 'Pick the department that matches your concern. If you are unsure, the reception desk will guide you.' },
  { title: 'Book or walk in', text: `Book an appointment or visit during OPD hours: ${HOSPITAL.opd}, ${HOSPITAL.opdHours}.` },
  { title: 'Bring your records', text: 'Carry a photo ID, earlier reports and a list of your current medicines.' },
]

/* ───────────── SHARED PIECES ───────────── */

const ICONS: Record<IconName, string> = {
  heart: 'M12 20s-8-4.8-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6.200-8 11-8 11zM6 12h3l1.500-3 3 6 1.500-3h3',
  brain: 'M12 5a3 3 0 00-6 1 3 3 0 00-2 5 3.500 3.500 0 002 6 3 3 0 006 1V5zm0 0a3 3 0 016 1 3 3 0 012 5 3.500 3.500 0 01-2 6 3 3 0 01-6 1',
  bone: 'M8.500 15.500l7-7M8.500 15.500a2.500 2.500 0 10-3.500 1 2.500 2.500 0 103.500 2.500c.5-1.200 0-2.500 0-3.500zm7-7c1 0 2.300.5 3.500 0a2.500 2.500 0 10-2.500-3.500 2.500 2.500 0 10-1 3.500z',
  child: 'M12 3a4 4 0 100 8 4 4 0 000-8zM5 21a7 7 0 0114 0M10.500 7h.01M13.500 7h.01',
  woman: 'M12 3a5 5 0 100 10 5 5 0 000-10zM12 13v8M8.500 17.500h7',
  ribbon: 'M9 21l6.500-11.500C17 6.500 15.500 3 12 3S7 6.500 8.500 9.500L15 21',
  siren: 'M7 18v-5a5 5 0 0110 0v5M5 18h14v3H5zM12 3v2M4.500 6.500L6 8M19.500 6.500L18 8',
  flask: 'M9 3h6M10 3v6l-5.500 9.500A1.700 1.700 0 006 21h12a1.700 1.700 0 001.500-2.500L14 9V3M7.500 15h9',
  scan: 'M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3M4 12h16',
  pill: 'M10.500 20.500a5 5 0 01-7-7l10-10a5 5 0 017 7l-10 10zM8.500 8.500l7 7',
  bed: 'M3 18V6M3 14h18v4M21 14v-2a3 3 0 00-3-3h-7v5M7 11h.01',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
  steth: 'M5 3v6a5 5 0 0010 0V3M10 14v2a5 5 0 0010 0v-2M20 10a2 2 0 100 4 2 2 0 000-4z',
  check: 'M5 12.500l4.500 4.500L19 7.500',
  arrow: 'M5 12h14M13 6l6 6-6 6',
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

function Pill({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <span className={`inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] ${dark ? 'bg-white/10 text-[var(--accent)]' : 'bg-sky-100 text-[var(--blue)]'}`}>{children}</span>
  )
}

/* ───────────── HERO: navy gradient, glass panel with verifiable facts ───────────── */

function Hero() {
  const facts: { label: string; value: string; icon: IconName }[] = [
    { label: 'Departments', value: String(departments.length), icon: 'steth' },
    { label: 'Emergency services', value: '24×7', icon: 'siren' },
    { label: 'Bed capacity', value: String(HOSPITAL.bedsNow), icon: 'bed' },
    { label: 'OPD', value: 'Mon to Sat', icon: 'clock' },
  ]

  return (
    <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--ink) 0%, var(--navy) 55%, color-mix(in srgb, var(--blue) 65%, var(--navy)) 100%)' }}>
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-[var(--blue)] opacity-20 blur-3xl" />
        <div className="absolute -bottom-40 left-10 h-80 w-80 rounded-full bg-[var(--accent)] opacity-10 blur-3xl" />
        <Pulse className="absolute bottom-10 left-0 h-20 w-full text-[var(--accent)] opacity-25" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-12 md:px-8 md:pb-24 md:pt-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rise">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/60">
            <Link href="/" className="transition hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Services</span>
          </nav>
          <h1 className={`${HEADING_FONT} font-bold text-white`} style={{ fontSize: 'clamp(2.1rem, 3.6vw + 0.5rem, 3.5rem)', lineHeight: 1.12, letterSpacing: '-0.015em', textWrap: 'balance' } as CSSProperties}>
            Departments and services in <span className="text-[var(--accent)]">{HOSPITAL.city}</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            Find the department you need, see what it covers and learn how to book a consultation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[var(--ink)] shadow-lg transition hover:-translate-y-0.5 hover:bg-[var(--soft)]">Book Appointment</Link>
            <Link href="/doctors" className="rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10">Doctor Directory</Link>
          </div>
        </div>

        <div className="rise rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur md:p-8" style={{ '--d': '150ms' } as CSSProperties}>
          <h2 className={`${HEADING_FONT} mb-5 text-xl font-bold text-white`}>At a glance</h2>
          <dl className="grid grid-cols-2 gap-4">
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Icon name={f.icon} className="mb-3 h-6 w-6 text-[var(--accent)]" />
                <dd className={`${HEADING_FONT} text-2xl font-bold text-white md:text-3xl`}>{f.value}</dd>
                <dt className="mt-1 text-sm text-white/60">{f.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-white/65">OPD hours: {HOSPITAL.opdHours}. Emergency: {HOSPITAL.emergency}.</p>
        </div>
      </div>
    </section>
  )
}

/* ───────────── DEPARTMENTS: soft pastel cards, same as your home page ───────────── */

function Departments() {
  return (
    <section className="bg-white py-20 md:py-24" aria-labelledby="departments-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Pill>Our departments</Pill>
          <h2 id="departments-title" className={`${HEADING_FONT} mt-5 text-3xl font-bold leading-tight tracking-tight text-[var(--ink)] md:text-[2.6rem]`}>Choose a department</h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">Select a card to see its doctors, services and timings.</p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((d) => (
            <li key={d.slug}>
              <Link href={`/services/${d.slug}`} className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[var(--ink)]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] ${d.card}`}>
                <span className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm transition duration-300 group-hover:scale-105 ${d.chip}`}>
                  <Icon name={d.icon} className="h-7 w-7" />
                </span>
                <h3 className={`${HEADING_FONT} text-2xl font-bold text-[var(--ink)]`}>{d.name}</h3>
                <p className="mt-2 leading-relaxed text-[var(--muted)]">{d.about}</p>
                <ul className="mt-5 flex-1 space-y-2">
                  {d.includes.map((s) => (
                    <li key={s} className="flex items-center gap-2.5 text-sm text-[var(--ink)]">
                      <Icon name="check" className={`h-4 w-4 shrink-0 ${d.chip}`} />
                      {s}
                    </li>
                  ))}
                </ul>
                <span className={`mt-7 flex items-center gap-2 text-sm font-semibold ${d.link}`}>
                  View department
                  <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ───────────── SUPPORT SERVICES: dark band like "Equipped for Every Emergency" ───────────── */

function Support() {
  return (
    <section className="relative overflow-hidden py-20 md:py-24" style={{ background: 'linear-gradient(135deg, var(--ink) 0%, var(--navy) 100%)' }} aria-labelledby="support-title">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[var(--blue)] opacity-20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Pill dark>Across the hospital</Pill>
          <h2 id="support-title" className={`${HEADING_FONT} mt-5 text-3xl font-bold leading-tight tracking-tight text-white md:text-[2.6rem]`}>Services for every department</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/75">These services support patients of all departments.</p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {support.map((s) => (
            <li key={s.title} className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/10">
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[var(--accent)]"><Icon name={s.icon} className="h-6 w-6" /></span>
              <h3 className={`${HEADING_FONT} text-xl font-bold text-white`}>{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ───────────── HOW TO GET CARE: a true sequence, so numbered ───────────── */

function Steps() {
  return (
    <section className="bg-[var(--soft)] py-20 md:py-24" aria-labelledby="steps-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Pill>Patient information</Pill>
          <h2 id="steps-title" className={`${HEADING_FONT} mt-5 text-3xl font-bold leading-tight tracking-tight text-[var(--ink)] md:text-[2.6rem]`}>How to get care</h2>
        </div>
        <ol className="relative mt-12 grid gap-6 md:grid-cols-3">
          <span className="absolute left-[16.6%] right-[16.6%] top-[3.1rem] hidden h-px bg-[var(--line)] md:block" aria-hidden="true" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative rounded-3xl border border-[var(--line)] bg-white p-7 pt-8 text-center">
              <span className="relative z-10 mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ink)] text-base font-bold text-white ring-8 ring-white">{i + 1}</span>
              <h3 className={`${HEADING_FONT} mb-2 text-xl font-bold text-[var(--ink)]`}>{s.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--muted)]">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ───────────── PAGE ───────────── */

const CSS = `
  .rise { opacity: 0; transform: translateY(16px); animation: rise .8s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
  .pulse-line { stroke-dasharray: 100; animation: draw 7s linear infinite; }
  @keyframes rise { to { opacity: 1; transform: none; } }
  @keyframes draw { 0% { stroke-dashoffset: 100; } 70%, 100% { stroke-dashoffset: 0; } }
  @media (prefers-reduced-motion: reduce) {
    .rise { opacity: 1; transform: none; animation: none; }
    .pulse-line { animation: none; }
  }
`

export default function ServicesPage() {
  const themeVars = {
    '--ink': THEME.ink, '--navy': THEME.navy, '--blue': THEME.blue, '--accent': THEME.accent,
    '--amber': THEME.amber, '--soft': THEME.soft, '--line': THEME.line, '--muted': THEME.muted,
  } as CSSProperties

  return (
    <main className="w-full overflow-x-clip" style={themeVars}>
      <style>{CSS}</style>
      <Hero />
      <Departments />
      <Support />
      <Steps />

      <section className="bg-white px-5 pb-16 pt-16 md:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl p-8 md:p-12" style={{ background: 'linear-gradient(120deg, var(--ink) 0%, var(--navy) 55%, var(--blue) 130%)' }}>
          <Pulse className="pointer-events-none absolute inset-x-0 bottom-3 h-16 w-full text-[var(--accent)] opacity-25" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className={`${HEADING_FONT} mb-2 text-3xl font-bold text-white md:text-4xl`}>Not sure which department you need?</h2>
              <p className="text-white/75">Call the reception desk or visit during OPD hours and our staff will guide you.</p>
            </div>
            <Link href="/contact" className="w-fit shrink-0 rounded-xl bg-[var(--amber)] px-8 py-4 text-sm font-bold text-[var(--ink)] shadow-lg transition hover:-translate-y-0.5 hover:brightness-105">Contact the hospital</Link>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-7xl border-t border-[var(--line)] pt-6 text-sm leading-relaxed text-[var(--muted)]">
          This page gives general, factual information about the hospital&rsquo;s departments. It is not medical advice and does not guarantee any treatment outcome. Please consult a registered medical practitioner about your health.
        </p>
      </section>
    </main>
  )
}