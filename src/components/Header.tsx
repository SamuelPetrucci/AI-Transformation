'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import CalendlyButton from './CalendlyButton'

const products = [
  { href: '/receptionist', name: 'AI receptionist' },
  { href: '/construction', name: 'Construction' },
  { href: '/growth', name: 'Growth' },
]

const pages = [
  { href: '/work', name: 'Work' },
  { href: '/pricing', name: 'Pricing' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const productsRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!productsOpen) return
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !productsRef.current?.contains(event.target as Node)) {
        setProductsOpen(false)
      }
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', close)
    }
  }, [productsOpen])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  const linkClass = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-colors ${active ? 'bg-signal/10 text-ink' : 'text-ink-soft hover:bg-white/50 hover:text-ink'}`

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
          <Link href="/" className="flex items-center">
            <BrandLogo
              markClassName="h-9 w-9"
              wordmark="AI Transformation"
              className="[&>span:last-child]:whitespace-nowrap [&>span:last-child]:text-lg sm:[&>span:last-child]:text-xl"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            <div ref={productsRef} className="relative">
              <button
                type="button"
                aria-expanded={productsOpen}
                aria-controls="products-menu"
                onClick={() => setProductsOpen(!productsOpen)}
                className={`${linkClass(products.some((item) => isActive(item.href)))} inline-flex items-center gap-1`}
              >
                Products
                <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
              </button>
              {productsOpen && (
                <ul id="products-menu" className="absolute left-0 top-full mt-2 w-52 rounded-2xl border border-[var(--line)] bg-white p-2 shadow-lg">
                  {products.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} onClick={() => setProductsOpen(false)} aria-current={isActive(item.href) ? 'page' : undefined} className={`block ${linkClass(isActive(item.href))}`}>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {pages.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? 'page' : undefined} className={linkClass(isActive(item.href))}>
                {item.name}
              </Link>
            ))}
            <CalendlyButton className="btn-primary ml-2 !px-4 !py-2 text-sm">Book a call</CalendlyButton>
          </nav>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-ink-soft transition-colors hover:text-ink md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="glass-panel mb-4 rounded-2xl p-2 md:hidden">
            {[...products, ...pages].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`block ${linkClass(isActive(item.href))} !py-3`}
              >
                {item.name}
              </Link>
            ))}
            <CalendlyButton className="btn-primary mt-1 w-full justify-center text-sm">Book a call</CalendlyButton>
          </div>
        )}
      </div>
    </header>
  )
}
