'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'

const services = [
  { name: 'Cardiology', href: '/services/cardiology', icon: '❤️' },
  { name: 'Neurology', href: '/services/neurology', icon: '🧠' },
  { name: 'Orthopedics', href: '/services/orthopedics', icon: '🦴' },
  { name: 'Pediatrics', href: '/services/pediatrics', icon: '👶' },
  { name: 'Gynecology', href: '/services/gynecology', icon: '🌸' },
  { name: 'Oncology', href: '/services/oncology', icon: '🎗️' },
]

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services', hasDropdown: true },
  { name: 'Gallery', href: '/gallerys' },
  { name: 'Doctors', href: '/doctors' },
  { name: 'Facilities', href: '/facilities' },
  { name: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false)

  const servicesRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  const isHeroPage = pathname === '/'
  const isServicesActive = pathname === '/services' || pathname.startsWith('/services/')

  // Transparent navbar only on the home hero, before scrolling
  const isTransparent = isHeroPage && !isScrolled && !isMobileOpen

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsServicesOpen(false)
    setIsMobileOpen(false)
    setIsMobileServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isServicesOpen) return

    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (
        servicesRef.current &&
        !servicesRef.current.contains(event.target as Node)
      ) {
        setIsServicesOpen(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsServicesOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('touchstart', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('touchstart', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isServicesOpen])

  return (
    <>
      {/* SVG filter: white background -> transparent, logo pixels -> white.
          Only used while the navbar is transparent over the hero. */}
      <svg
        width="0"
        height="0"
        className="absolute"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter
            id="logo-transparent"
            colorInterpolationFilters="sRGB"
          >
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1
                      0 0 0 0 1
                      0 0 0 0 1
                      -0.38 -1.29 -0.13 0 1.8"
            />
          </filter>
        </defs>
      </svg>

      <nav
        className={`fixed inset-x-0 top-0 z-[9999] w-full transition-all duration-300 ${
          isTransparent
            ? 'border-b border-transparent bg-transparent'
            : 'border-b border-gray-200 bg-white/95 shadow-lg backdrop-blur-xl'
        }`}
      >
        {/* Soft dark fade behind the links so they stay readable over the photo */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-black/60 via-black/25 to-transparent transition-opacity duration-300 ${
            isTransparent ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              isTransparent ? 'h-20 md:h-24' : 'h-[72px] md:h-20'
            }`}
          >
            {/* LOGO
                - On hero: white-background removed + logo turned white (no box)
                - After scroll: original colours on the white navbar */}
            <Link
              href="/"
              aria-label="Patil Hospital Home"
              className="mr-4 inline-flex shrink-0 items-center lg:mr-8"
            >
              <Image
                src="/images/Logo.jpeg"
                alt="Patil Multispeciality Hospital"
                width={640}
                height={534}
                priority
                style={
                  isTransparent
                    ? {
                        filter:
                          'url(#logo-transparent) drop-shadow(0 2px 12px rgba(0,0,0,0.65))',
                      }
                    : undefined
                }
                className={`w-auto object-contain transition-all duration-300 ${
                  isTransparent ? 'h-14 md:h-[4.75rem]' : 'h-12 md:h-16'
                }`}
              />
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden flex-1 items-center justify-center gap-1 lg:flex">
              {navLinks.map((link) =>
                link.hasDropdown ? (
                  <div
                    key={link.name}
                    ref={servicesRef}
                    className="relative"
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <div className="flex items-center gap-1">
                      <Link
                        href={link.href}
                        aria-current={pathname === link.href ? 'page' : undefined}
                        onClick={() => setIsServicesOpen(false)}
                        className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                          isTransparent
                            ? 'text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] hover:bg-white/15'
                            : isServicesActive
                              ? 'bg-primary-50 text-primary-700'
                              : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {link.name}
                      </Link>
                      <button
                        type="button"
                        aria-label="Toggle service departments"
                        aria-expanded={isServicesOpen}
                        onClick={() => setIsServicesOpen((previous) => !previous)}
                        className={`flex h-10 w-9 items-center justify-center rounded-lg transition-colors ${
                          isTransparent
                            ? 'text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] hover:bg-white/15'
                            : isServicesActive
                              ? 'bg-primary-50 text-primary-700'
                              : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <svg
                          className={`h-4 w-4 transition-transform ${
                            isServicesOpen ? 'rotate-180' : ''
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>
                    </div>

                    {isServicesOpen && (
                      <div className="absolute left-0 top-full z-[10000] w-60 pt-2">
                        <div className="rounded-2xl border border-gray-100 bg-white p-2 shadow-2xl">
                          {services.map((service) => (
                            <Link
                              key={service.href}
                              href={service.href}
                              onClick={() => setIsServicesOpen(false)}
                              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                                pathname === service.href
                                  ? 'bg-primary-50 text-primary-700'
                                  : 'text-gray-700 hover:bg-gray-50'
                              }`}
                            >
                              <span>{service.icon}</span>
                              {service.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-all ${
                      isTransparent
                        ? 'text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] hover:bg-white/15'
                        : pathname === link.href
                          ? 'bg-primary-50 text-primary-700'
                          : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              )}
            </div>

            {/* DESKTOP CTA */}
            <div className="ml-4 hidden shrink-0 lg:block">
              <Link
                href="/contact"
                className={`inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-bold transition-all ${
                  isTransparent
                    ? 'bg-white text-[#123B3B] shadow-lg hover:bg-gray-100'
                    : 'btn-primary'
                }`}
              >
                Book Appointment
              </Link>
            </div>

            {/* MOBILE HAMBURGER */}
            <button
              type="button"
              aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileOpen}
              onClick={() => setIsMobileOpen((previous) => !previous)}
              className={`rounded-xl p-2.5 transition-colors lg:hidden ${
                isTransparent
                  ? 'text-white hover:bg-white/15'
                  : 'text-gray-800 hover:bg-gray-100'
              }`}
            >
              <svg
                className="h-7 w-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                {isMobileOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {isMobileOpen && (
          <div className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-gray-100 bg-white px-4 pb-6 pt-4 shadow-2xl lg:hidden">
            <div className="mx-auto max-w-7xl space-y-1">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.hasDropdown ? (
                    <>
                      <div className="flex items-center gap-1">
                        <Link
                          href={link.href}
                          aria-current={pathname === link.href ? 'page' : undefined}
                          onClick={() => {
                            setIsMobileOpen(false)
                            setIsMobileServicesOpen(false)
                          }}
                          className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold ${
                            isServicesActive
                              ? 'bg-primary-50 text-primary-700'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          {link.name}
                        </Link>
                        <button
                          type="button"
                          aria-label="Toggle service departments"
                          aria-expanded={isMobileServicesOpen}
                          onClick={() => setIsMobileServicesOpen((previous) => !previous)}
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                            isServicesActive
                              ? 'bg-primary-50 text-primary-700'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <svg
                            className={`h-4 w-4 transition-transform ${
                              isMobileServicesOpen ? 'rotate-180' : ''
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </button>
                      </div>

                      {isMobileServicesOpen && (
                        <div className="mt-1 space-y-1 pl-4">
                          {services.map((service) => (
                            <Link
                              key={service.href}
                              href={service.href}
                              onClick={() => setIsMobileOpen(false)}
                              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${
                                pathname === service.href
                                  ? 'bg-primary-50 text-primary-700'
                                  : 'text-gray-600 hover:bg-gray-50'
                              }`}
                            >
                              <span>{service.icon}</span>
                              {service.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={`block rounded-xl px-4 py-3 text-sm font-semibold ${
                        pathname === link.href
                          ? 'bg-primary-50 text-primary-700'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}

              <div className="flex flex-col gap-3 pt-4">
                <a
                  href="tel:+918001234567"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
                >
                  <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                  Emergency Call
                </a>

                <Link
                  href="/contact"
                  onClick={() => setIsMobileOpen(false)}
                  className="btn-primary flex w-full justify-center rounded-xl px-5 py-3 text-sm font-bold"
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* PAGE SPACER */}
      {!isHeroPage && <div className="h-[72px] md:h-20" />}
    </>
  )
}
