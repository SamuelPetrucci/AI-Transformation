import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import HeroFilm from '@/components/HeroFilm'
import CalendlyButton from '@/components/CalendlyButton'
import { SUITE } from '@/config/suite'
import { PRODUCT_LINES } from '@/config/products'

export const metadata: Metadata = {
  title: 'Products & Services | AI Transformation LLC',
  description: 'AIT Plans, AIT Crew Hub, customer management and an AI receptionist, plus the services that set them up.',
}

const card = 'glass-panel block h-full rounded-3xl p-6 transition-transform hover:-translate-y-1 sm:p-8'
const cardTitle = 'font-display flex items-center justify-between gap-3 text-2xl font-semibold'
const section = 'mx-auto max-w-6xl scroll-mt-24 px-4 pt-20 sm:px-6 lg:px-8'

export default function ProductsPage() {
  return (
    <main className="min-h-screen text-ink">
      <Header />
      <section className="relative mt-16 flex min-h-[80svh] items-center overflow-hidden bg-ink md:mt-20">
        <HeroFilm />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-24 text-white sm:px-6 lg:px-8">
          <p className="mb-4 text-sm uppercase tracking-[0.16em] text-white/80">Products &amp; Services</p>
          <h1 className="font-display max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">Tools for your business, and the people to set them up.</h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">Use our products on their own or together, or have us build what fits how you work.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#products" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink">See products</a>
            <a href="#services" className="rounded-full border border-white/60 px-5 py-3 text-sm font-semibold text-white">See services</a>
          </div>
        </div>
      </section>

      <section id="products" className={section}>
        <p className="overline mb-4">Products</p>
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">The AIT suite</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {SUITE.map((product) => (
            <li key={product.slug}>
              <Link href={`/products/${product.slug}`} className={card}>
                <h3 className={cardTitle}>{product.name}<ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 text-signal" /></h3>
                <p className="mt-2 text-ink-soft">{product.summary}</p>
                <p className="mt-4 text-sm text-ink-soft">{product.price}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="services" className={`${section} pb-20`}>
        <p className="overline mb-4">Services</p>
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">What we do for you</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_LINES.map((line) => (
            <li key={line.id}>
              <Link href="/services#service-categories" className={card}>
                <h3 className="font-display text-xl font-semibold">{line.name}</h3>
                <p className="mt-2 text-sm text-ink-soft">{line.blurb}</p>
              </Link>
            </li>
          ))}
        </ul>
        <CalendlyButton className="btn-primary mt-10">Book a free call</CalendlyButton>
      </section>
      <Footer />
    </main>
  )
}
