'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Building2,
  Camera,
  Clapperboard,
  Home,
  MapPinned,
  Route,
} from 'lucide-react'
import CalendlyButton from './CalendlyButton'
import DroneMediaFrame from './DroneMediaFrame'
import { DRONE_MEDIA } from '@/config/drone-media'
import { DRONE_PRICING } from '@/config/drone-pricing'

const offerings = [
  {
    icon: Home,
    title: 'Homes and properties',
    text: 'Aerial photos and video that show the full lot, the street, and the house the way a buyer or homeowner wants to see it.',
  },
  {
    icon: Building2,
    title: 'Builder progress shoots',
    text: 'Document framing, finishes, and the finished project for clients, lenders, and your own portfolio—before, during, and after.',
  },
  {
    icon: Clapperboard,
    title: 'Short-form and walkthroughs',
    text: 'Reels-ready clips and property walkthroughs, including indoor flythrough-style video when the space calls for it.',
  },
]

const audience = [
  { icon: MapPinned, label: 'Builders & remodelers' },
  { icon: Route, label: 'Contractors on active jobs' },
  { icon: Camera, label: 'Realtors listing homes' },
]

export default function DronePropertyContent() {
  return (
    <>
      <section id="drone" className="relative overflow-hidden py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 mesh opacity-70" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]"
          >
            <div>
              <p className="overline mb-4">Drone &amp; property content</p>
              <h1 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
                Show the property from the air—and put it to work online.
              </h1>
              <p className="mt-5 max-w-xl text-base text-ink-soft sm:text-lg">
                Aerial photos and video for homes, job sites, and finished projects across southeastern
                Connecticut and Rhode Island. Built for builders, remodelers, contractors, and realtors
                who want the work to look as good online as it does on site.
              </p>
              <p className="mt-4 inline-flex max-w-xl items-center rounded-full border border-[var(--line)] bg-white/60 px-3.5 py-1.5 text-xs font-medium text-ink-soft">
                FAA Part 107 certification coming soon
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <CalendlyButton className="btn-primary">
                  Talk about a shoot
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </CalendlyButton>
                <a href="#drone-pricing" className="btn-ghost">
                  See packages
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2">
                {audience.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/55 px-3.5 py-1.5 text-sm text-ink-soft"
                  >
                    <Icon aria-hidden="true" className="h-3.5 w-3.5 text-signal" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
            >
              <DroneMediaFrame slot={DRONE_MEDIA.hero} priority sizes="(min-width: 1024px) 560px, 100vw" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="relative pb-8 sm:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="overline mb-4">What we shoot</p>
          <h2 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            From the curb to the lot line.
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {offerings.map(({ icon: Icon, title, text }, index) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="glass-panel rounded-3xl p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-signal/15 text-signal">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="font-display mt-4 text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{text}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="overline mb-4">Sample frames</p>
          <h2 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Real footage lands here soon.
          </h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            These are labeled placeholders—not stock photos of someone else&apos;s jobs. When the
            shoots are ready, we swap the files in one place.
          </p>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {DRONE_MEDIA.gallery.map((slot, index) => (
              <motion.li
                key={slot.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <DroneMediaFrame slot={slot} sizes="(min-width: 768px) 360px, 100vw" />
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section id="drone-pair" className="relative py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="band-ink overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10 sm:py-12">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-signal-bright">
                  With your website &amp; content engine
                </p>
                <h2 className="font-display mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
                  Shoot once. Use it on the site and the socials.
                </h2>
                <p className="mt-4 max-w-xl text-paper/80">
                  Aerial stills and short clips can go straight onto the site we build for you, then into
                  the Content Engine calendar for Instagram, Facebook, and the rest—so the same shoot
                  keeps working after the day on site.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <CalendlyButton className="cta-pill">
                    Plan drone + web content
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </CalendlyButton>
                  <Link href="/content" className="btn-ghost">
                    See content &amp; ads
                  </Link>
                </div>
              </div>
              <ol className="space-y-4">
                {[
                  'We capture aerials and walkthrough clips on site.',
                  'Stills and edits land on your website galleries and project pages.',
                  'Approved short-form posts roll into your Content Engine schedule.',
                ].map((step, index) => (
                  <li key={step} className="rounded-2xl border border-paper/20 bg-white/5 px-4 py-3">
                    <p className="font-mono text-[11px] tracking-wider text-signal-bright">0{index + 1}</p>
                    <p className="mt-1 text-sm text-paper/90">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section id="drone-pricing" className="relative py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="overline mb-4">Packages</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Clear packages for listings and job sites.
            </h2>
            <p className="mt-3 text-ink-soft">
              Pick a one-time shoot or a monthly plan. Book the same way you book everything else here.
            </p>
            <p className="mt-4 inline-flex items-center rounded-full border border-[var(--line)] bg-white/60 px-3.5 py-1.5 text-xs font-medium text-ink-soft">
              FAA Part 107 certification coming soon
            </p>
          </div>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {DRONE_PRICING.map((pkg, index) => (
              <motion.li
                key={pkg.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`glass-panel flex h-full flex-col rounded-3xl p-6 ${
                  pkg.recommended ? 'border-signal/40 ring-1 ring-signal/25' : ''
                }`}
              >
                {pkg.recommended ? (
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-signal">
                    Popular for builders
                  </p>
                ) : (
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft/70">
                    {pkg.cadence === 'monthly' ? 'Monthly' : 'One-time'}
                  </p>
                )}
                <h3 className="font-display text-xl font-semibold text-ink">{pkg.name}</h3>
                <p className="font-display mt-3 text-3xl font-semibold tracking-tight text-ink">
                  {pkg.price}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{pkg.description}</p>
                <CalendlyButton className="btn-primary mt-6 w-full justify-center !px-4 !py-2.5 text-sm">
                  {pkg.cta}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </CalendlyButton>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="overline mb-4">Next step</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Have a property or job worth showing from above?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-ink-soft">
            Tell us what you&apos;re building or listing. We&apos;ll talk through the shoot, where the
            footage should live, and how it fits with your site and socials—same booking flow as
            everything else at AI Transformation.
          </p>
          <CalendlyButton className="btn-primary mt-8">
            Book a discovery call
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </CalendlyButton>
        </div>
      </section>
    </>
  )
}
