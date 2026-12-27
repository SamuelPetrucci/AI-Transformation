'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import CalendlyButton from './CalendlyButton'

const navItems = [
  { href: '/receptionist', name: 'Receptionist' },
  { href: '/construction', name: 'Construction' },
  { href: '/growth', name: 'Growth' },
  { href: '/work', name: 'Work' },
  { href: '/pricing', name: 'Pricing' },
  { href: '/blog', name: 'Blog' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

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

          <nav className="hidden items-center whitespace-nowrap xl:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`rounded-full px-2.5 py-2 text-sm font-medium transition-all duration-300 ${
                  isActive(item.href) ? 'bg-signal/10 text-ink' : 'text-ink-soft hover:bg-white/50 hover:text-ink'
                }`}
              >
                {item.name}
              </Link>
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
          <div className="glass-panel mb-4 rounded-2xl p-2 xl:hidden">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`block w-full rounded-xl px-4 py-3 text-left text-sm transition-all ${
                  isActive(item.href) ? 'bg-signal/10 text-ink' : 'text-ink-soft hover:bg-white/60 hover:text-ink'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <CalendlyButton className="btn-primary mt-1 w-full justify-center text-sm">Book Consultation</CalendlyButton>
          </div>
        )}
      </div>
    </header>
  )
}
