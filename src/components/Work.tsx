import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

const sites = [
  {
    name: 'True North Design & Build',
    text: 'Website for a coastal design and build contractor, with portfolio and quote requests.',
    href: 'https://www.truenorthdb.com/',
    image: '/images/work/true-north.jpg',
  },
  {
    name: 'Tormberg Landscapes',
    text: 'Website for a Groton, CT landscaping company, with quote requests and click-to-call.',
    href: 'https://www.tormberglandscapes.com/',
    image: '/images/work/tormberg.jpg',
  },
]

const tools = [
  {
    name: 'AIT Ops Hub: daily overview',
    client: 'AI Transformation',
    text: 'Our own operations dashboard: leads, follow-ups due, clients and content waiting for approval.',
    image: '/images/work/ops-overview.jpg',
  },
  {
    name: 'AIT Ops Hub: CRM',
    client: 'AI Transformation',
    text: 'Pipeline stages, lead scores and follow-up dates in one filterable list.',
    image: '/images/work/ops-crm.jpg',
  },
  {
    name: 'Lead dashboard',
    client: 'True North Design & Build',
    text: 'Website quote requests arrive with project, budget and location, ready to work.',
    image: '/images/work/leads.jpg',
  },
  {
    name: 'Broker tracking: dashboard',
    client: 'Health insurance brokerage',
    text: 'Every application counted by stage, with a shared calendar for the team.',
    image: '/images/work/ats-dashboard.jpg',
  },
  {
    name: 'Broker tracking: applications',
    client: 'Health insurance brokerage',
    text: 'Admins search, filter and update the status of each application from one list.',
    image: '/images/work/ats-applications.jpg',
  },
]

const contentSteps = [
  { title: 'Draft', text: 'AI agents prepare the script and caption in your voice.' },
  { title: 'Approve', text: 'A person reviews every clip and approves or rejects it.' },
  { title: 'Schedule', text: 'Approved videos go into the next open slot in Buffer.' },
  { title: 'Measure', text: 'Views, reactions and comments come back to the same desk.' },
]

const contentScreens = [
  { name: 'Content desk', image: '/images/work/content-desk.jpg' },
  { name: 'Approval queue', image: '/images/work/content-approvals.jpg' },
]

export default function Work() {
  return (
    <section id="work" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="overline mb-4">Portfolio</p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
          Recent work
        </h2>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {sites.map((site) => (
            <li key={site.name}>
              <a
                href={site.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit the ${site.name} website (opens in a new tab)`}
                className="glass-panel group block h-full overflow-hidden rounded-3xl transition-colors hover:border-signal/40"
              >
                <Image
                  src={site.image}
                  alt={`Homepage of the ${site.name} website`}
                  width={1280}
                  height={800}
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="h-auto w-full border-b border-[var(--line)]"
                />
                <div className="p-6">
                  <h3 className="font-display flex items-center gap-2 text-xl font-semibold text-ink">
                    {site.name}
                    <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-signal" />
                  </h3>
                  <p className="mt-2 text-sm text-ink-soft">{site.text}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <h3 className="font-display mt-16 text-2xl font-semibold text-ink">CRM and dashboard tools</h3>
        <p className="mt-2 text-sm text-ink-soft">
          Screenshots of working software, filled with sample data. No real customer information is shown.
        </p>
        <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <li key={tool.name} className="glass-panel overflow-hidden rounded-3xl">
              <a
                href={tool.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View the ${tool.name} screenshot full size (opens in a new tab)`}
                className="block border-b border-[var(--line)]"
              >
                <Image
                  src={tool.image}
                  alt={`${tool.name}, shown with sample data`}
                  width={1280}
                  height={800}
                  sizes="(min-width: 1024px) 370px, (min-width: 768px) 560px, 100vw"
                  className="h-auto w-full"
                />
              </a>
              <div className="p-5">
                <h4 className="font-display text-lg font-semibold text-ink">{tool.name}</h4>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-signal">{tool.client}</p>
                <p className="mt-2 text-sm text-ink-soft">{tool.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <h3 className="font-display mt-16 text-2xl font-semibold text-ink">
          Content Engine and agentic posting workflows
        </h3>
        <p className="mt-2 text-sm text-ink-soft">
          How we run our own content. Nothing is posted until a person approves it. Screens show sample data.
        </p>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contentSteps.map((step, index) => (
            <li key={step.title} className="glass-panel rounded-2xl p-5">
              <p className="font-mono text-[11px] tracking-wider text-signal">0{index + 1}</p>
              <h4 className="font-display mt-1 text-lg font-semibold text-ink">{step.title}</h4>
              <p className="mt-1 text-sm text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {contentScreens.map((screen) => (
            <li key={screen.name} className="glass-panel overflow-hidden rounded-3xl">
              <a
                href={screen.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View the ${screen.name} screenshot full size (opens in a new tab)`}
                className="block border-b border-[var(--line)]"
              >
                <Image
                  src={screen.image}
                  alt={`${screen.name}, shown with sample data`}
                  width={1280}
                  height={800}
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="h-auto w-full"
                />
              </a>
              <h4 className="font-display p-5 text-lg font-semibold text-ink">{screen.name}</h4>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
