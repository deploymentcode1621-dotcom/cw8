
'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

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
  const isServicesActive =
    pathname === '/services' || pathname.startsWith('/services/')

  const isTransparent = isHeroPage && !isScrolled && !isMobileOpen

  // Handle navbar scroll state
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Close menus when navigating
  useEffect(() => {
    setIsServicesOpen(false)
    setIsMobileOpen(false)
    setIsMobileServicesOpen(false)
  }, [pathname])

  // Close desktop dropdown when clicking outside or pressing Escape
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

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (!isMobileOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isMobileOpen])

  const closeMobileMenu = () => {
    setIsMobileOpen(false)
    setIsMobileServicesOpen(false)
  }

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-[9999] w-full border-b transition-all duration-300 ${
          isTransparent
            ? 'border-transparent bg-transparent'
            : 'border-gray-200 bg-white/95 shadow-md backdrop-blur-xl'
        }`}
      >
        {/* Hero overlay for navigation readability */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-black/60 via-black/25 to-transparent transition-opacity duration-300 ${
            isTransparent ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              isTransparent
                ? 'h-20 md:h-24'
                : 'h-[72px] md:h-20'
            }`}
          >
            {/* LOGO */}
            <Link
              href="/"
              aria-label="Patil Hospital Home"
              className="mr-4 inline-flex shrink-0 items-center lg:mr-8"
              onClick={closeMobileMenu}
            >
              <div
                className={`flex items-center justify-center overflow-hidden transition-all duration-300 ${
                  isTransparent
                    ? 'rounded-xl bg-white px-3 py-2 shadow-xl ring-1 ring-white/30'
                    : 'rounded-none bg-transparent px-0 py-0'
                }`}
              >
                <Image
                  src="/images/Logo.jpeg"
                  alt="Patil Multispeciality Hospital"
                  width={640}
                  height={534}
                  priority
                  className={`w-auto object-contain transition-all duration-300 ${
                    isTransparent
                      ? 'h-12 max-w-[190px] md:h-14 md:max-w-[210px]'
                      : 'h-11 max-w-[190px] md:h-14 md:max-w-[210px]'
                  }`}
                />
              </div>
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
                   <div className="flex items-center gap-0">
                      {/* Services page navigation */}
                      <Link
                        href={link.href}
                        aria-current={
                          pathname === link.href ? 'page' : undefined
                        }
                        className={`rounded-lg pl-3 pr-1 py-2.5 text-sm font-semibold transition-all duration-200 ${
                          isTransparent
                            ? 'text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] hover:bg-white/15'
                            : isServicesActive
                              ? 'bg-primary-50 text-primary-700'
                              : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {link.name}
                      </Link>

                      {/* Dropdown toggle */}
                      <button
                        type="button"
                        aria-label="Toggle service departments"
                        aria-expanded={isServicesOpen}
                        aria-haspopup="true"
                        onClick={() =>
                          setIsServicesOpen((previous) => !previous)
                        }
                        className={`flex h-10 w-7 items-center justify-center rounded-lg transition-all duration-200 ${
                          isTransparent
                            ? 'text-white hover:bg-white/15'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <svg
                          className={`h-4 w-4 transition-transform duration-300 ${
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

                    {/* SERVICES DROPDOWN */}
                    <div
                      className={`absolute left-0 top-full z-[10000] w-64 pt-3 transition-all duration-200 ${
                        isServicesOpen
                          ? 'visible translate-y-0 opacity-100'
                          : 'invisible -translate-y-2 opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-2xl">
                        <div className="px-3 py-2">
                          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                            Our Departments
                          </p>
                        </div>

                        {services.map((service) => (
                          <Link
                            key={service.href}
                            href={service.href}
                            onClick={() => setIsServicesOpen(false)}
                            className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                              pathname === service.href
                                ? 'bg-primary-50 text-primary-700'
                                : 'text-gray-700 hover:bg-gray-50 hover:text-primary-700'
                            }`}
                          >
                            <span className="text-lg">
                              {service.icon}
                            </span>

                            <span className="flex-1">
                              {service.name}
                            </span>

                            <svg
                              className="h-4 w-4 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                              />
                            </svg>
                          </Link>
                        ))}

                        <div className="mt-2 border-t border-gray-100 pt-2">
                          <Link
                            href="/services"
                            onClick={() => setIsServicesOpen(false)}
                            className="block rounded-xl px-4 py-3 text-center text-sm font-bold text-primary-700 transition-colors hover:bg-primary-50"
                          >
                            View All Departments →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={
                      pathname === link.href ? 'page' : undefined
                    }
                    className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-all duration-200 ${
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

            {/* DESKTOP APPOINTMENT BUTTON */}
            <div className="ml-4 hidden shrink-0 lg:block">
              <Link
                href="/contact"
                className={`inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-bold transition-all duration-300 ${
                  isTransparent
                    ? 'bg-white text-[#123B3B] shadow-lg hover:-translate-y-0.5 hover:bg-gray-100'
                    : 'btn-primary hover:-translate-y-0.5'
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
              aria-controls="mobile-navigation"
              onClick={() => setIsMobileOpen((previous) => !previous)}
              className={`rounded-xl p-2.5 transition-all duration-200 lg:hidden ${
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

        {/* MOBILE NAVIGATION */}
        <div
          id="mobile-navigation"
          className={`overflow-hidden border-t border-gray-100 bg-white shadow-2xl transition-all duration-300 lg:hidden ${
            isMobileOpen
              ? 'visible max-h-[calc(100dvh-72px)] opacity-100'
              : 'invisible max-h-0 opacity-0'
          }`}
        >
          <div className="max-h-[calc(100dvh-72px)] overflow-y-auto px-4 pb-6 pt-4">
            <div className="mx-auto max-w-7xl space-y-1">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.hasDropdown ? (
                    <>
                      <div className="flex items-center gap-1">
                        {/* Mobile Services page link */}
                        <Link
                          href={link.href}
                          aria-current={
                            pathname === link.href ? 'page' : undefined
                          }
                          onClick={closeMobileMenu}
                          className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                            isServicesActive
                              ? 'bg-primary-50 text-primary-700'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          Services
                        </Link>

                        {/* Mobile dropdown toggle */}
                        <button
                          type="button"
                          aria-label="Toggle service departments"
                          aria-expanded={isMobileServicesOpen}
                          onClick={() =>
                            setIsMobileServicesOpen((previous) => !previous)
                          }
                          className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                            isServicesActive
                              ? 'bg-primary-50 text-primary-700'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <svg
                            className={`h-4 w-4 transition-transform duration-300 ${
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

                      {/* Mobile departments */}
                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          isMobileServicesOpen
                            ? 'max-h-96 opacity-100'
                            : 'max-h-0 opacity-0'
                        }`}
                      >
                        <div className="mt-1 space-y-1 border-l-2 border-primary-100 py-1 pl-4">
                          {services.map((service) => (
                            <Link
                              key={service.href}
                              href={service.href}
                              onClick={closeMobileMenu}
                              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors ${
                                pathname === service.href
                                  ? 'bg-primary-50 font-semibold text-primary-700'
                                  : 'text-gray-600 hover:bg-gray-50'
                              }`}
                            >
                              <span>{service.icon}</span>
                              {service.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={closeMobileMenu}
                      aria-current={
                        pathname === link.href ? 'page' : undefined
                      }
                      className={`block rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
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

              {/* MOBILE ACTION BUTTONS */}
              <div className="flex flex-col gap-3 pt-4">
                <a
                  href="tel:+918001234567"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-red-700"
                >
                  <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                  Emergency Call
                </a>

                <Link
                  href="/contact"
                  onClick={closeMobileMenu}
                  className="btn-primary flex w-full justify-center rounded-xl px-5 py-3.5 text-sm font-bold"
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* PAGE SPACER */}
      {!isHeroPage && (
        <div className="h-[72px] md:h-20" />
      )}
    </>
  )
}
