import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Clapperboard, Megaphone, Workflow } from 'lucide-react'
import CalendlyButton from './CalendlyButton'

const services = [
  { icon: Clapperboard, title: 'Content shooting', text: 'We plan and shoot photos and short videos of your work, your team and your jobs, then edit them for each platform.' },
  { icon: Workflow, title: 'Content engine', text: 'AI agents draft scripts and captions, you approve, and approved posts go out on schedule.' },
  { icon: Megaphone, title: 'Ad management', text: 'We set up, run and adjust your ads, and show you what they cost and what they brought in.' },
]

const channels = ['Google Ads', 'Facebook', 'Instagram', 'YouTube']

export default function ContentServices() {
  return (
    <section id="content" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="overline mb-4">Content and ads</p>
        <h1 className="font-display max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
          We shoot it, post it and put ads behind it.
        </h1>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map(({ icon: Icon, title, text }) => (
            <li key={title} className="glass-panel rounded-3xl p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-signal/15 text-signal">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h2 className="font-display mt-4 text-xl font-semibold text-ink">{title}</h2>
              <p className="mt-2 text-sm text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
        <Link href="/content/drone" className="glass-panel mt-6 grid overflow-hidden rounded-3xl md:grid-cols-[1fr_1.4fr]">
          <Image src="/images/drone/home.jpg" alt="" width={1280} height={720} sizes="(min-width: 768px) 420px, 100vw" className="aspect-[16/9] h-full w-full object-cover" />
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-ink">Drone &amp; property</h2>
            <p className="mt-2 text-sm text-ink-soft">Aerial photos, flyover video and visual roof inspections for homes, job sites and listings.</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-signal">
              See drone services <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </div>
        </Link>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <p className="mr-2 text-sm font-semibold text-ink">Where we run ads:</p>
          <ul className="flex flex-wrap gap-2">
            {channels.map((channel) => (
              <li key={channel} className="rounded-full border border-[var(--line)] bg-white/60 px-4 py-1.5 text-sm font-semibold text-ink">
                {channel}
              </li>
            ))}
          </ul>
        </div>
        <CalendlyButton className="btn-primary mt-8">
          Plan my content and ads
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </CalendlyButton>
      </div>
    </section>
  )
}
