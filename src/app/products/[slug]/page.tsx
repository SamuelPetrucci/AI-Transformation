import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Check } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CalendlyButton from '@/components/CalendlyButton'
import { SUITE } from '@/config/suite'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return SUITE.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = SUITE.find((item) => item.slug === slug)
  return product ? { title: `${product.name} | AI Transformation LLC`, description: product.summary } : {}
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = SUITE.find((item) => item.slug === slug)
  if (!product) notFound()

  return (
    <main className="min-h-screen text-ink">
      <Header />
      <article className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6 md:pt-36 lg:px-8">
        <Link href="/products" className="text-sm text-ink-soft hover:text-ink">All products</Link>
        <p className="overline mb-4 mt-6">{product.name}</p>
        <h1 className="font-display max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{product.tagline}</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink-soft">{product.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <CalendlyButton className="btn-primary">Book a free call</CalendlyButton>
          {product.link && (
            <a href={product.link.href} className="cta-pill">
              {product.link.label}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          )}
        </div>
        {product.image && (
          <Image {...product.image} alt={product.image.alt} sizes="(min-width: 1152px) 1088px, 100vw" className="mt-12 h-auto w-full rounded-2xl border border-[var(--line)]" />
        )}
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {product.features.map((feature) => (
            <li key={feature.title} className="glass-panel rounded-2xl p-5">
              <h2 className="font-display flex items-center gap-2 text-lg font-semibold"><Check aria-hidden="true" className="h-4 w-4 text-signal" />{feature.title}</h2>
              <p className="mt-2 text-sm text-ink-soft">{feature.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-ink-soft">{product.price}</p>
      </article>
      <Footer />
    </main>
  )
}
