'use client'

import { useState } from 'react'
import Link from 'next/link'

const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Patil+Multispeciality+Hospital+Barshi+Road+Latur'

const departments = [
  'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics',
  'Gynecology', 'Oncology', 'General Medicine', 'Emergency',
]

/* ─── tiny reusable icon components ─────────────────────────────── */
const IconPin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
  </svg>
)
const IconPhone = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.4 10.79 19.79 19.79 0 01.36 2.18 2 2 0 012.33 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
)
const IconMail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/>
  </svg>
)
const IconClock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
)
const IconCalendar = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
)
const IconCheck = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)
const IconShield = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M12 3l8 3v6c0 4.5-3.2 8.2-8 9-4.8-.8-8-4.5-8-9V6l8-3z"/><path d="m9 12 2 2 4-4"/>
  </svg>
)

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', dept: '', date: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  // hero "request a callback" mini form
  const [cb, setCb] = useState({ name: '', phone: '', dept: '' })
  const [cbDone, setCbDone] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleCallback = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: send `cb` to your API / email service here
    setCbDone(true)
  }

  return (
    <>
      <style>{`
        @keyframes hero-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
        .hero-float { animation: hero-float 5s ease-in-out infinite; }
        .hero-float-delay { animation: hero-float 6s ease-in-out 1.2s infinite; }
        @media (prefers-reduced-motion: reduce) { .hero-float, .hero-float-delay { animation: none; } }
      `}</style>

      {/* ══════════════════════════════════════════════
          HERO — light editorial layout with a callback card
          ══════════════════════════════════════════════ */}
      <section className="relative isolate" style={{ background: 'linear-gradient(180deg,#E8F1FC 0%,#F6F9FD 100%)' }}>

        {/* decorative layer (clipped so the page never scrolls sideways) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {/* big soft blobs */}
          <div className="absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(24,95,165,0.20), transparent 65%)' }} />
          <div className="absolute -bottom-32 -left-32 h-[460px] w-[460px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(20,184,166,0.16), transparent 65%)' }} />
          {/* concentric rings */}
          <div className="absolute right-[6%] top-16 h-[420px] w-[420px] rounded-full border border-[#185FA5]/10" />
          <div className="absolute right-[10%] top-32 h-[300px] w-[300px] rounded-full border border-[#185FA5]/10" />
          {/* medical-cross pattern, fades toward the left */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Cpath d='M32 24v16M24 32h16' stroke='%23185FA5' stroke-width='2' stroke-linecap='round' opacity='0.14'/%3E%3C/svg%3E\")",
              maskImage: 'linear-gradient(100deg, transparent 35%, black 100%)',
              WebkitMaskImage: 'linear-gradient(100deg, transparent 35%, black 100%)',
            }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-6 pb-28 pt-14 lg:px-10 lg:pb-36 lg:pt-20">
          <div className="grid items-center gap-14 lg:grid-cols-12">

            {/* LEFT — message */}
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-slate-500">
                <Link href="/" className="transition-colors hover:text-[#185FA5]">Home</Link>
                <span aria-hidden="true">/</span>
                <span className="font-medium text-[#0A1628]">Contact</span>
              </nav>

              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#B8D4F8] bg-white py-2 pl-4 pr-5 shadow-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#185FA5] opacity-50" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#185FA5]" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#185FA5]">
                  Contact Patil Hospital
                </span>
              </div>

              <h1 className="font-display text-5xl font-black leading-[1.05] tracking-tight text-[#0A1628] sm:text-6xl lg:text-[68px]">
                Talk to us.
                <br />
                We&apos;re{' '}
                <span className="relative inline-block text-[#185FA5]">
                  listening.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 12"
                    preserveAspectRatio="none"
                    className="absolute -bottom-2 left-0 h-3 w-full"
                  >
                    <path
                      d="M2 8 Q 20 0 40 6 T 80 6 T 120 6 T 160 6 T 198 5"
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-8 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Have a question, need a specialist, or want to book a check-up? Leave your
                details and our care team will call you back — or reach us directly using any
                of the options below.
              </p>

              <ul className="mt-8 space-y-3">
                {[
                  'Doctor callback within 2 hours',
                  '24/7 emergency & ambulance line',
                  'NABH accredited care team',
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-sm font-medium text-[#0A1628]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#185FA5] text-white">
                      <IconCheck />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#appointment"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#0A1628] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-[#162340] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#185FA5] focus-visible:ring-offset-2"
                >
                  <IconCalendar />
                  Book an appointment
                </a>
                <a
                  href={MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-[#0A1628]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#0A1628] transition hover:border-[#185FA5] hover:text-[#185FA5]"
                >
                  <IconPin />
                  Get directions
                </a>
              </div>
            </div>

            {/* RIGHT — callback card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">

                {/* floating chips */}
                <div className="hero-float absolute -right-3 -top-5 z-10 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0A1628] shadow-xl shadow-slate-900/10 ring-1 ring-slate-100">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                  Emergency 24/7
                </div>
                <div className="hero-float-delay absolute -bottom-5 -left-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#185FA5] px-4 py-2 text-xs font-bold text-white shadow-xl shadow-blue-900/25">
                  <IconShield />
                  NABH Accredited
                </div>

                <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-25px_rgba(10,22,40,0.35)] ring-1 ring-slate-200/70">
                  {/* coloured top bar */}
                  <div className="h-2 w-full bg-gradient-to-r from-[#185FA5] via-teal-400 to-[#F59E0B]" />

                  <div className="p-7 sm:p-8">
                    {cbDone ? (
                      <div className="py-8 text-center">
                        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#BBF7D0] bg-[#F0FDF4] text-3xl">✅</div>
                        <h3 className="font-display text-xl font-bold text-[#0A1628]">We&apos;ll call you soon!</h3>
                        <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-500">
                          Thanks {cb.name || 'for reaching out'}. Our care team will call you within 2 hours.
                        </p>
                        <button
                          type="button"
                          onClick={() => { setCbDone(false); setCb({ name: '', phone: '', dept: '' }) }}
                          className="mt-6 text-sm font-semibold text-[#185FA5] hover:underline"
                        >
                          Send another request
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="mb-6 flex items-start justify-between gap-4">
                          <div>
                            <h2 className="font-display text-2xl font-black text-[#0A1628]">Request a callback</h2>
                            <p className="mt-1 text-sm text-slate-500">Tell us how to reach you. We&apos;ll do the rest.</p>
                          </div>
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E0EEFF] text-[#185FA5]">
                            <IconPhone />
                          </span>
                        </div>

                        <form onSubmit={handleCallback} className="space-y-4">
                          <input
                            type="text"
                            required
                            value={cb.name}
                            onChange={(e) => setCb({ ...cb, name: e.target.value })}
                            placeholder="Your full name"
                            aria-label="Your full name"
                            className={inputCls}
                          />
                          <input
                            type="tel"
                            required
                            value={cb.phone}
                            onChange={(e) => setCb({ ...cb, phone: e.target.value })}
                            placeholder="Phone number"
                            aria-label="Phone number"
                            className={inputCls}
                          />
                          <select
                            required
                            value={cb.dept}
                            onChange={(e) => setCb({ ...cb, dept: e.target.value })}
                            aria-label="Department"
                            className={inputCls + ' bg-slate-50'}
                          >
                            <option value="">I need help with…</option>
                            {departments.map((d) => <option key={d}>{d}</option>)}
                          </select>

                          <button
                            type="submit"
                            className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#185FA5] px-6 py-4 text-sm font-bold text-white shadow-[0_8px_24px_rgba(24,95,165,0.35)] transition hover:bg-[#124B85]"
                          >
                            Call me back
                            <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                        </form>

                        <p className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-400">
                          <IconClock />
                          Average callback time: under 2 hours
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          CONTACT STRIP — overlaps the hero's bottom edge
          ══════════════════════════════════════════════ */}
      <div
        className="relative z-10 -mt-16 px-6 lg:px-10"
        style={{ background: 'linear-gradient(180deg, transparent 0, transparent 4rem, #F0F4F8 4rem)' }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              Icon: IconPhone, label: 'Appointments', value: '+1 (800) 555-0100', sub: 'Mon – Sat, 8 AM – 8 PM',
              href: 'tel:+18005550100', iconCls: 'bg-[#E0EEFF] text-[#185FA5]', cardCls: 'bg-white border-slate-100',
            },
            {
              Icon: IconPhone, label: 'Emergency', value: '+1 (800) 555-0199', sub: 'Open 24 hours, every day',
              href: 'tel:+18005550199', iconCls: 'bg-red-600 text-white', cardCls: 'bg-red-50 border-red-100',
            },
            {
              Icon: IconMail, label: 'Email us', value: 'info@patilhospital.com', sub: 'We reply within a day',
              href: 'mailto:info@patilhospital.com', iconCls: 'bg-[#DCFCE7] text-[#16A34A]', cardCls: 'bg-white border-slate-100',
            },
            {
              Icon: IconPin, label: 'Visit us', value: '123 Medical Center Drive', sub: 'Healthcare City · Get directions',
              href: MAP_URL, iconCls: 'bg-[#FEF3C7] text-[#D97706]', cardCls: 'bg-white border-slate-100',
            },
          ].map(({ Icon, label, value, sub, href, iconCls, cardCls }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`group flex items-center gap-4 rounded-2xl border p-5 shadow-[0_12px_40px_-12px_rgba(10,22,40,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_-12px_rgba(10,22,40,0.35)] ${cardCls}`}
            >
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconCls}`}>
                <Icon />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium text-slate-500">{label}</span>
                <span className="block truncate text-[15px] font-bold text-[#0A1628]">{value}</span>
                <span className="block truncate text-xs text-slate-400">{sub}</span>
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          MAIN CONTENT — form + sidebar
          ══════════════════════════════════════════════ */}
      <section className="pt-20 pb-24 bg-[#F0F4F8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-10">

            {/* ── Sidebar ── */}
            <aside className="space-y-5">

              {/* section label */}
              <div className="mb-2">
                <span className="inline-flex items-center gap-2 bg-[#E0EEFF] border border-[#B8D4F8] rounded-full px-4 py-1.5">
                  <span className="text-[#185FA5] text-[10px] font-semibold uppercase tracking-widest">Contact Details</span>
                </span>
                <h2 className="mt-3 text-[22px] font-bold text-[#0A1628]">We&apos;re Here to Help</h2>
              </div>

              {/* info cards */}
              {[
                { Icon: IconPin,   title: 'Address',      lines: ['123 Medical Center Drive', 'Healthcare City, HC 45678'], accent: '#EFF6FF', border: '#DBEAFE', icon: '#3B82F6', href: MAP_URL },
                { Icon: IconPhone, title: 'Phone Numbers', lines: ['Emergency: +1 (800) 555-0199', 'Appointments: +1 (800) 555-0100'], accent: '#FFF7ED', border: '#FED7AA', icon: '#F97316' },
                { Icon: IconMail,  title: 'Email',         lines: ['info@patilhospital.com', 'appointments@patilhospital.com'], accent: '#F0FDF4', border: '#BBF7D0', icon: '#16A34A' },
                { Icon: IconClock, title: 'Hours',         lines: ['Emergency: 24/7', 'OPD: Mon–Sat 8AM–8PM', 'Diagnostics: 24/7'], accent: '#FFF1F2', border: '#FECDD3', icon: '#E11D48' },
              ].map(({ Icon, title, lines, accent, border, icon, href }) => (
                <div
                  key={title}
                  className="rounded-2xl border p-5 flex gap-4 shadow-[0_1px_4px_rgba(10,22,40,0.06)] hover:shadow-[0_4px_20px_rgba(10,22,40,0.10)] transition-shadow duration-300"
                  style={{ background: accent, borderColor: border }}
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: border, color: icon }}>
                    <Icon />
                  </div>
                  <div>
                    <p className="text-[#0A1628] text-sm font-semibold mb-1">{title}</p>
                    {lines.map((l) => <p key={l} className="text-gray-500 text-xs leading-relaxed">{l}</p>)}
                    {href && (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block text-xs font-semibold text-[#185FA5] hover:underline"
                      >
                        Get directions →
                      </a>
                    )}
                  </div>
                </div>
              ))}

              {/* dept direct lines */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_4px_rgba(10,22,40,0.06)]">
                <p className="text-[#0A1628] text-sm font-semibold mb-4">Direct Department Lines</p>
                <div className="space-y-3">
                  {[
                    { d: 'Cardiology',  ext: '201' },
                    { d: 'Neurology',   ext: '214' },
                    { d: 'Orthopedics', ext: '308' },
                    { d: 'Oncology',    ext: '422' },
                  ].map(({ d, ext }) => (
                    <div key={d} className="flex items-center justify-between">
                      <span className="text-gray-500 text-sm">{d}</span>
                      <span className="text-[#185FA5] text-sm font-semibold bg-[#EEF5FF] px-2.5 py-0.5 rounded-full">Ext. {ext}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            {/* ── Appointment form ── */}
            <div
              id="appointment"
              className="scroll-mt-24 bg-white rounded-[28px] border border-slate-100 shadow-[0_4px_40px_rgba(10,22,40,0.08)] overflow-hidden"
            >

              {/* form header band */}
              <div className="px-10 pt-10 pb-7 border-b border-slate-100">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h2 className="font-display text-2xl font-black text-[#0A1628]">Request an Appointment</h2>
                    <p className="text-gray-400 text-sm mt-1">We confirm every booking within 2 hours.</p>
                  </div>
                  {/* trust badges */}
                  <div className="flex gap-2 flex-wrap">
                    {['NABH Accredited', 'Privacy Protected'].map((b) => (
                      <span key={b} className="inline-flex items-center gap-1.5 bg-[#F0FDF4] border border-[#BBF7D0] text-[#16A34A] text-[10px] font-semibold px-3 py-1 rounded-full">
                        <IconCheck /> {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-10 py-8">
                {submitted ? (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 rounded-full bg-[#F0FDF4] border-2 border-[#BBF7D0] flex items-center justify-center text-4xl mx-auto mb-6">✅</div>
                    <h3 className="font-display text-2xl font-bold text-[#0A1628] mb-3">Appointment Requested!</h3>
                    <p className="text-gray-400 text-sm max-w-sm mx-auto mb-8 leading-relaxed">
                      Our care team will call you within 2 hours to confirm your slot. Check your email for a summary.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center gap-2 bg-[#0A1628] hover:bg-[#162340] text-white text-sm font-semibold px-8 py-3.5 rounded-xl transition-colors"
                    >
                      <IconCalendar /> Book Another Appointment
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* row 1 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field label="Full Name" required>
                        <input
                          type="text" required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Raj Patil"
                          className={inputCls}
                        />
                      </Field>
                      <Field label="Email Address" required>
                        <input
                          type="email" required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="raj@email.com"
                          className={inputCls}
                        />
                      </Field>
                    </div>

                    {/* row 2 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field label="Phone Number" required>
                        <input
                          type="tel" required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className={inputCls}
                        />
                      </Field>
                      <Field label="Preferred Date">
                        <input
                          type="date"
                          value={form.date}
                          onChange={(e) => setForm({ ...form, date: e.target.value })}
                          className={inputCls}
                        />
                      </Field>
                    </div>

                    {/* department */}
                    <Field label="Department / Specialty" required>
                      <select
                        required
                        value={form.dept}
                        onChange={(e) => setForm({ ...form, dept: e.target.value })}
                        className={inputCls + ' bg-white'}
                      >
                        <option value="">Select a department</option>
                        {departments.map((d) => <option key={d}>{d}</option>)}
                      </select>
                    </Field>

                    {/* message */}
                    <Field label="Symptoms / Message">
                      <textarea
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Briefly describe your symptoms or reason for the visit…"
                        className={inputCls + ' resize-none'}
                      />
                    </Field>

                    {/* submit */}
                    <button
                      type="submit"
                      className="group w-full flex items-center justify-center gap-3 bg-[#0A1628] hover:bg-[#162340] text-white font-bold text-sm px-8 py-4 rounded-xl transition-all duration-200 shadow-[0_4px_20px_rgba(10,22,40,0.18)] hover:shadow-[0_6px_28px_rgba(10,22,40,0.28)]"
                    >
                      <IconCalendar />
                      Confirm Appointment Request
                      <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
                      </svg>
                    </button>

                    <p className="text-[11px] text-gray-400 text-center leading-relaxed">
                      By submitting, you agree to our privacy policy. Your information is never shared with third parties.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          MAP STRIP
          ══════════════════════════════════════════════ */}
      <section className="bg-[#E8EEF6] border-y border-slate-200 h-64 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-2xl mx-auto mb-3 shadow-sm">📍</div>
          <p className="text-[#0A1628] font-semibold text-sm">123 Medical Center Drive, Healthcare City</p>
          <a
            href={MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#185FA5] text-sm hover:underline mt-1 inline-block"
          >
            Open in Google Maps →
          </a>
          <p className="text-xs text-gray-400 mt-3">(Replace with your Google Maps embed)</p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          QUICK LINKS
          ══════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-10">
            <h2 className="text-[22px] font-bold text-[#0A1628]">While You&apos;re Here</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: '🩺', title: 'Find a Doctor',   desc: 'Browse specialists by department or condition', href: '/doctors',    cta: 'View Doctors',      bg: '#EEF5FF', border: '#DBEAFE' },
              { icon: '🏥', title: 'Our Facilities',  desc: 'Tour our state-of-the-art infrastructure',      href: '/facilities', cta: 'Explore Facilities', bg: '#F0FDF4', border: '#BBF7D0' },
              { icon: '🚨', title: 'Emergency Care',  desc: '24 / 7 emergency services for critical cases',  href: 'tel:+18005550199', cta: 'Call Emergency',  bg: '#FFF1F2', border: '#FECDD3' },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border p-8 text-center hover:shadow-[0_6px_24px_rgba(10,22,40,0.09)] transition-shadow duration-300"
                style={{ background: item.bg, borderColor: item.border }}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-display font-bold text-[#0A1628] mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm mb-6">{item.desc}</p>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-[#0A1628] border border-[#0A1628]/20 bg-white hover:bg-[#0A1628] hover:text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200"
                >
                  {item.cta}
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

/* ─── helpers ──────────────────────────────────────────────────── */
const inputCls =
  'w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#185FA5] focus:ring-2 focus:ring-[#185FA5]/10 outline-none transition text-sm text-[#0A1628] placeholder:text-gray-400'

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-[#0A1628] mb-1.5">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
    </div>
  )
}