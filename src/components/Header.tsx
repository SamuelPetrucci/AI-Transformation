'use client'

import { useState, useEffect } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import Link from 'next/link'
import BrandLogo from './BrandLogo'
import CalendlyButton from './CalendlyButton'
import { openCalendlyPopup } from '@/lib/calendly-popup'
import { SUITE } from '@/config/suite'

const productLinks = [
  ...SUITE.map((p) => ({ name: p.name, href: `/products/${p.slug}` })),
  { name: 'Services', href: '/products#services' },
  { name: 'All products & services', href: '/products' },
]

/** Top bar: homepage story first, then secondary pages, then Book CTA. Logo = Home. */
const navItems = [
  { id: 'work', name: 'Work', sectionId: 'work' as string | null, href: null as string | null },
  { id: 'construction', name: 'Construction', sectionId: 'construction' as string | null, href: null as string | null },
  { id: 'products', name: 'Products & Services', sectionId: null, href: '/products' },
  { id: 'demos', name: 'Concept Demos', sectionId: 'demos', href: null },
  { id: 'process', name: 'Process', sectionId: 'how-it-works', href: null },
  { id: 'pricing', name: 'Pricing', sectionId: 'pricing', href: null },
  { id: 'blog', name: 'Blog', sectionId: null, href: '/blog' },
  {
    id: 'booking',
    name: 'Book Consultation',
    sectionId: null,
    href: null,
    calendly: true,
  },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  const path = typeof window !== 'undefined' ? window.location.pathname : ''
  const isIndustriesPage = path === '/industries'
  const isServicesPage = path === '/services'
  const isBlogPage = path === '/blog' || path.startsWith('/blog/')

  const isProductPage = path === '/products' || path.startsWith('/products/')

  const scrollToSection = (
    sectionId: string | null,
    href: string | null,
    calendly?: boolean,
  ) => {
    const onSubpage = isIndustriesPage || isServicesPage || isBlogPage || isProductPage
    if (calendly) {
      void openCalendlyPopup()
    } else if (href) {
      window.location.href = href
    } else if (sectionId) {
      if (onSubpage) {
        window.location.href = `/#${sectionId}`
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } else if (onSubpage) {
      window.location.href = '/'
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  useEffect(() => {
    const onScrollChrome = () => setScrolled(window.scrollY > 24)
    onScrollChrome()
    window.addEventListener('scroll', onScrollChrome, { passive: true })
    return () => window.removeEventListener('scroll', onScrollChrome)
  }, [])

  useEffect(() => {
    if (isIndustriesPage) {
      setActiveSection('industries')
      return
    }
    if (isServicesPage) {
      setActiveSection('products')
      return
    }
    if (isBlogPage) {
      setActiveSection('blog')
      return
    }
    if (isProductPage) {
      setActiveSection('products')
      return
    }

    // Real homepage section IDs only (matches page.tsx order)
    const sectionIds = [
      'home',
      'products',
      'demos',
      'social-ads',
      'how-it-works',
      'pricing',
      'booking',
      'contact',
    ]
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[]

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (!visible?.target?.id) return

        const id = visible.target.id
        if (id === 'home' || id === 'contact') {
          setActiveSection('home')
          return
        }
        // Content Engine walkthrough sits between demos and process — keep Process nearby highlight
        if (id === 'social-ads') {
          setActiveSection('demos')
          return
        }
        const match = navItems.find((item) => item.id === id || item.sectionId === id)
        if (match) setActiveSection(match.id)
      },
      { threshold: [0.3, 0.5, 0.65] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => {
      observer.disconnect()
    }
  }, [isIndustriesPage, isServicesPage, isBlogPage, isProductPage])

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[var(--line)] bg-[rgba(243,246,244,0.78)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          <button
            type="button"
            className="flex items-center"
            onClick={() => {
              if (window.location.pathname !== '/') window.location.href = '/'
              else window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <BrandLogo
              markClassName="h-9 w-9"
              wordmark="AI Transformation"
              className="[&>span:last-child]:whitespace-nowrap [&>span:last-child]:text-lg sm:[&>span:last-child]:text-xl"
            />
          </button>

          <nav className="hidden items-center whitespace-nowrap xl:flex">
            {navItems
              .filter((item) => item.id !== 'booking')
              .map((item) => item.id === 'products' ? (
                <div key={item.id} className="group relative">
                  <Link
                    href="/products"
                    className={`flex items-center gap-1 rounded-full px-2.5 py-2 text-sm font-medium transition-all duration-300 ${
                      activeSection === 'products' ? 'bg-signal/10 text-ink' : 'text-ink-soft hover:bg-white/50 hover:text-ink'
                    }`}
                  >
                    Products &amp; Services
                    <ChevronDown aria-hidden="true" size={14} />
                  </Link>
                  <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="w-56 rounded-2xl border border-[var(--line)] bg-white p-2 shadow-lg">
                      {productLinks.map((link) => (
                        <Link key={link.href} href={link.href} className="block rounded-xl px-3 py-2 text-sm text-ink-soft hover:bg-signal/10 hover:text-ink">
                          {link.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.sectionId, item.href, 'calendly' in item && item.calendly)}
                  className={`rounded-full px-2.5 py-2 text-sm font-medium transition-all duration-300 ${
                    activeSection === item.id
                      ? 'bg-signal/10 text-ink'
                      : 'text-ink-soft hover:bg-white/50 hover:text-ink'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            <CalendlyButton className="btn-primary ml-2 !px-4 !py-2 text-sm">
              Book Consultation
            </CalendlyButton>
          </nav>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-ink-soft transition-colors hover:text-ink xl:hidden"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="glass-panel mb-4 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl p-2 xl:hidden">
            {navItems.map((item) => item.id === 'products' ? (
              <div key={item.id}>
                <p className="px-4 pt-3 text-sm font-medium text-ink">Products &amp; Services</p>
                {productLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="block rounded-xl py-2.5 pl-7 pr-4 text-sm text-ink-soft hover:bg-white/60 hover:text-ink">
                    {link.name}
                  </Link>
                ))}
              </div>
            ) : (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.sectionId, item.href, 'calendly' in item && item.calendly)}
                className={`block w-full rounded-xl px-4 py-3 text-left text-sm transition-all ${
                  activeSection === item.id
                    ? 'bg-signal/10 text-ink'
                    : 'text-ink-soft hover:bg-white/60 hover:text-ink'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
