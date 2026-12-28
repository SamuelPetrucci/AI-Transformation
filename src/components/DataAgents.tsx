import Link from 'next/link'
import { ArrowRight, Bot, Database, Workflow } from 'lucide-react'
import CalendlyButton from './CalendlyButton'

const steps = [
  { icon: Bot, title: 'Agents gather', text: 'AI agents collect the data that matters to your business, from public sources, your forms, your calls and your own records.' },
  { icon: Database, title: 'We organize it', text: 'It is cleaned, sorted and kept in one place your team can search and trust.' },
  { icon: Workflow, title: 'We build around it', text: 'Dashboards, follow-ups and tools shaped to how you work, with you approving what goes out.' },
]

const examples = [
  { business: 'Contractor', data: 'New quote requests, towns you serve and jobs waiting on follow-up.' },
  { business: 'Dental office', data: 'Missed calls, appointment requests and common patient questions.' },
  { business: 'Insurance broker', data: 'Application status, what is still missing and who needs a call.' },
]

export default function DataAgents() {
  return (
    <section id="data-agents" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="overline mb-4">AI agents and data</p>
        <h2 className="font-display max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Agents that gather your data. Systems built around your business.
        </h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="glass-panel rounded-2xl p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-signal/15 text-signal">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <p className="mt-4 font-mono text-[11px] tracking-wider text-signal">0{index + 1}</p>
              <h3 className="font-display mt-1 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{text}</p>
            </li>
          ))}
        </ol>
        <h3 className="font-display mt-10 text-lg font-semibold text-ink">For example</h3>
        <dl className="mt-3 grid gap-4 md:grid-cols-3">
          {examples.map((example) => (
            <div key={example.business} className="border-t border-[var(--line)] pt-4">
              <dt className="font-semibold text-ink">{example.business}</dt>
              <dd className="mt-1 text-sm text-ink-soft">{example.data}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <CalendlyButton className="btn-primary">Plan my system</CalendlyButton>
          <Link href="/growth" className="btn-ghost">
            See lead search in action <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
