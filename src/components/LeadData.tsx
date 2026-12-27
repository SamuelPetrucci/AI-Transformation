import Image from 'next/image'
import { ArrowUpRight, Database, ListChecks, MessageSquare, Search } from 'lucide-react'
import CalendlyButton from './CalendlyButton'

const abilities = [
  { icon: Search, title: 'Find leads', text: 'Search an area and trade for businesses using public sources such as open map data.' },
  { icon: Database, title: 'Gather and organize data', text: 'Pull public details, form submissions and your own records into one clean list.' },
  { icon: ListChecks, title: 'Score and prioritize', text: 'Rank who to contact first and why, so your time goes to the best fits.' },
  { icon: MessageSquare, title: 'Follow up', text: 'Draft outreach, set reminders and plan visits. You approve what gets sent.' },
]

const maps = [
  { name: 'Leads on a map, colored by pipeline stage', image: '/images/work/sales-map.jpg' },
  { name: 'A day of sales visits planned as a route', image: '/images/work/day-route.jpg' },
]

export default function LeadData() {
  return (
    <section id="lead-data" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="overline mb-4">Lead search and data collection</p>
        <h1 className="font-display max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Let AI do the digging.
        </h1>
        <p className="mt-4 max-w-2xl text-ink-soft">
          We build agents that research prospects and collect the information your team would otherwise
          gather by hand.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {abilities.map(({ icon: Icon, title, text }) => (
            <li key={title} className="glass-panel flex gap-4 rounded-2xl p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-signal/15 text-signal">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {maps.map((map) => (
            <li key={map.image}>
              <a
                href={map.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View full size: ${map.name} (opens in a new tab)`}
                className="theme-preview-frame block"
              >
                <Image
                  src={map.image}
                  alt={`${map.name}, shown with sample data`}
                  width={1280}
                  height={800}
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="h-auto w-full"
                />
              </a>
              <p className="mt-2 text-sm text-ink-soft">{map.name}. Sample data.</p>
            </li>
          ))}
        </ul>
        <CalendlyButton className="cta-pill mt-8">
          Find your next customers
          <ArrowUpRight className="h-4 w-4" />
        </CalendlyButton>
      </div>
    </section>
  )
}
