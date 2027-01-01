import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const offers = [
  { title: 'AI receptionist', text: 'Answers your calls, books appointments and logs every lead.', href: '/receptionist', link: 'Meet the receptionist', image: '/images/work/receptionist.jpg' },
  { title: 'Content and ads', text: 'We shoot your content, post it and manage your Google and social ads.', href: '/content', link: 'See content and ads', image: '/images/work/content-desk.jpg' },
  { title: 'Drone & property', text: 'Aerial photos and video of homes, job sites, and walkthroughs for builders and realtors.', href: '/drone', link: 'See drone content', image: '/images/drone/hero-placeholder.svg' },
  { title: 'Construction', text: 'Show clients the design and cost, then run your crews and jobs.', href: '/construction', link: 'See the builder tools', image: '/images/construction/garage-framing.webp' },
  { title: 'Leads and data', text: 'Find leads, gather your data and plan your sales days.', href: '/growth', link: 'See how we find leads', image: '/images/work/sales-map.jpg' },
]

export default function Offers() {
  return (
    <section id="offers" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="overline mb-4">What we build</p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">Pick what you need.</h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {offers.map((offer) => (
            <li key={offer.href}>
              <Link href={offer.href} className="glass-panel flex h-full flex-col overflow-hidden rounded-3xl">
                <Image src={offer.image} alt="" width={1280} height={800} sizes="(min-width: 1280px) 220px, (min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="aspect-[8/5] w-full border-b border-[var(--line)] object-cover" />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold text-ink">{offer.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft">{offer.text}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-signal">
                    {offer.link} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ink-soft">
          We also build websites that feed these systems, plus custom software and training.{' '}
          <Link href="/pricing" className="font-semibold text-signal">See all products and pricing</Link>
        </p>
      </div>
    </section>
  )
}
