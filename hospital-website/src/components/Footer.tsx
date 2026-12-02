
import Link from 'next/link'
import Image from 'next/image'

const services = [
  { name: 'Cardiology', href: '/services/cardiology' },
  { name: 'Neurology', href: '/services/neurology' },
  { name: 'Orthopedics', href: '/services/orthopedics' },
  { name: 'Pediatrics', href: '/services/pediatrics' },
  { name: 'Gynecology', href: '/services/gynecology' },
  { name: 'Oncology', href: '/services/oncology' },
]

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Our Doctors', href: '/doctors' },
  { name: 'Facilities', href: '/facilities' },
  { name: 'Contact Us', href: '/contact' },
]

const socialLinks = [
  { name: 'Facebook', letter: 'F' },
  { name: 'Twitter', letter: 'T' },
  { name: 'Instagram', letter: 'I' },
  { name: 'LinkedIn', letter: 'L' },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden text-white">

      {/* STRAIGHT TOP DIVIDER */}
      <div
        className="h-px w-full"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(125,211,252,0.45) 20%, rgba(224,242,254,0.8) 50%, rgba(125,211,252,0.45) 80%, transparent)',
          boxShadow: '0 0 10px rgba(125,211,252,0.15)',
        }}
      />

      {/* FOOTER BODY */}
      <div
        className="relative"
        style={{
          background:
            'linear-gradient(180deg, #0A1628 0%, #06101D 100%)',
        }}
      >

        {/* MAIN FOOTER CONTENT */}
        <div className="mx-auto max-w-7xl px-6 py-14">

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">

            {/* BRAND */}
            <div>

              <div className="mb-6 flex items-center gap-4">

                <Image
                  src="/images/Logo.jpeg"
                  alt="Patil Multispeciality Hospital Logo"
                  width={110}
                  height={65}
                  className="h-14 w-14 object-contain"
                />

                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Patil Hospital
                  </h3>

                  <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
                    Compassion First
                  </p>
                </div>

              </div>

              <p className="mb-6 text-sm leading-relaxed text-gray-400">
                Committed to advancing health outcomes through compassionate
                care, leading-edge technology, and a team of world-class
                specialists.
              </p>

              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    aria-label={social.name}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-primary-600"
                  >
                    {social.letter}
                  </a>
                ))}
              </div>

            </div>

            {/* QUICK LINKS */}
            <div>

              <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
                Quick Links
              </h4>

              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-primary-400"
                    >
                      <svg
                        className="h-3 w-3 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>

                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

            </div>

            {/* SPECIALTIES */}
            <div>

              <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
                Specialties
              </h4>

              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service.name}>
                    <Link
                      href={service.href}
                      className="group flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-primary-400"
                    >
                      <svg
                        className="h-3 w-3 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>

                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>

            </div>

            {/* CONTACT INFORMATION */}
            <div>

              <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
                Contact Info
              </h4>

              <ul className="space-y-4">

                {/* ADDRESS */}
                <li className="flex gap-3">

                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-600/20">
                    <svg
                      className="h-4 w-4 text-primary-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>

                  <span className="text-sm leading-relaxed text-gray-400">
                    Saibaba Mandir Road, Barshi Rd,
                    opposite ISKCON Temple, Latur,
                    Maharashtra 413512
                  </span>

                </li>

                {/* PHONE */}
                <li className="flex items-center gap-3">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-600/20">
                    <svg
                      className="h-4 w-4 text-primary-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>

                  <a
                    href="tel:02382222222"
                    className="text-sm text-gray-400 transition-colors hover:text-primary-400"
                  >
                    02382 222222
                  </a>

                </li>

                {/* EMAIL */}
                <li className="flex items-center gap-3">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-600/20">
                    <svg
                      className="h-4 w-4 text-primary-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>

                  <a
                    href="mailto:info@patilhospital.com"
                    className="break-all text-sm text-gray-400 transition-colors hover:text-primary-400"
                  >
                    info@patilhospital.com
                  </a>

                </li>

                {/* TIMINGS */}
                <li className="flex items-start gap-3">

                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-600/20">
                    <svg
                      className="h-4 w-4 text-primary-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>

                  <span className="text-sm leading-relaxed text-gray-400">
                    Emergency: 24/7 Open
                    <br />
                    OPD: Mon–Sat 8AM–8PM
                  </span>

                </li>

              </ul>

            </div>

          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div
          className="border-t py-6"
          style={{
            borderColor: 'rgba(125, 211, 252, 0.12)',
            background: 'rgba(0,0,0,0.25)',
          }}
        >

          <div className="mx-auto max-w-7xl px-4">

            {/* COPYRIGHT AND POLICIES */}
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">

              <p className="text-center text-sm text-gray-500">
                © {new Date().getFullYear()} Patil Hospital.
                All rights reserved.
              </p>

              <div className="flex flex-wrap justify-center gap-6">

                <Link
                  href="/privacy"
                  className="text-sm text-gray-500 transition-colors hover:text-gray-300"
                >
                  Privacy Policy
                </Link>

                <Link
                  href="/terms"
                  className="text-sm text-gray-500 transition-colors hover:text-gray-300"
                >
                  Terms of Service
                </Link>

                <Link
                  href="/sitemap.xml"
                  className="text-sm text-gray-500 transition-colors hover:text-gray-300"
                >
                  Sitemap
                </Link>

              </div>

            </div>

            {/* CODEWINX DEVELOPER CREDIT */}
            <div
              className="mt-5 flex flex-col items-center justify-center gap-2 border-t pt-5 sm:flex-row sm:gap-3"
              style={{
                borderColor: 'rgba(125, 211, 252, 0.10)',
              }}
            >

              <span className="text-[11px] tracking-wide text-gray-500">
                Designed & Developed by
              </span>

              <span className="hidden h-3 w-px bg-gray-700 sm:block" />

              <a
                href="https://www.codewinxitsolution.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit CodeWinx IT Solutions website"
                className="group inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-sky-300 transition-all duration-300 hover:text-white"
              >

                <span className="flex h-6 w-6 items-center justify-center rounded-md border border-sky-400/20 bg-sky-400/10 text-[10px] font-extrabold text-sky-300 transition-all duration-300 group-hover:border-sky-400/50 group-hover:bg-sky-400/20">
                  CW
                </span>

                <span>
                  CODEWINX IT SOLUTIONS
                </span>

                <svg
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 17L17 7M7 7h10v10"
                  />
                </svg>

              </a>

            </div>

          </div>

        </div>

      </div>

    </footer>
  )
}
