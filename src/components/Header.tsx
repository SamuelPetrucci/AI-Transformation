'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import CalendlyButton from './CalendlyButton'

type NavItem = { href: string; name: string; children?: { href: string; name: string }[] }

const navItems: NavItem[] = [
  { href: '/receptionist', name: 'Receptionist' },
  { href: '/content', name: 'Content & Ads', children: [{ href: '/content/drone', name: 'Drone & property' }] },
  { href: '/growth', name: 'Leads & Data' },
  { href: '/construction', name: 'Construction' },
  { href: '/products', name: 'Products' },
  { href: '/work', name: 'Work' },
  { href: '/pricing', name: 'Pricing' },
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
  const linkClass = (active: boolean) =>
    `whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors ${active ? 'bg-signal/10 text-ink' : 'text-ink-soft hover:bg-white/50 hover:text-ink'}`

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

          <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
            {navItems.map((item) => (
              <div key={item.href} className="group relative">
                <Link href={item.href} aria-current={pathname === item.href ? 'page' : undefined} className={`inline-flex items-center gap-1 ${linkClass(isActive(item.href))}`}>
                  {item.name}
                  {item.children ? <ChevronDown aria-hidden="true" size={14} /> : null}
                </Link>
                {item.children ? (
                  <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="min-w-48 rounded-2xl border border-[var(--line)] bg-paper p-2 shadow-lg">
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href} aria-current={pathname === child.href ? 'page' : undefined} className={`block ${linkClass(pathname === child.href)}`}>
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
            <CalendlyButton className="btn-primary ml-2 whitespace-nowrap !px-4 !py-2 text-sm">Book a call</CalendlyButton>
          </nav>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-ink-soft transition-colors hover:text-ink xl:hidden"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="glass-panel mb-4 rounded-2xl p-2 xl:hidden">
            {navItems.flatMap((item) => [{ ...item, nested: false }, ...(item.children ?? []).map((child) => ({ ...child, nested: true }))]).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={pathname === item.href ? 'page' : undefined}
                className={`block ${linkClass(pathname === item.href)} !py-3 ${item.nested ? 'ml-5' : ''}`}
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
