'use client'

import Image from 'next/image'
import { ArrowUpRight, CalendarDays, Check, ClipboardCheck, Users } from 'lucide-react'
import CalendlyButton from './CalendlyButton'
import PlansShowcase from './PlansShowcase'

const plans = [
  { name: 'Builder', price: 99, setup: 1500, detail: '1 studio user · 3 drawing sets, 2 walkthroughs, 18 stills' },
  { name: 'Studio', price: 199, setup: 1500, detail: 'Up to 3 users · 10 drawing sets, 5 walkthroughs, 60 stills' },
]

const planFeatures = [
  'Editable 2D and 3D concept',
  'Plans, elevations and schedules (PDF, SVG, DXF)',
  'Cost breakdown and budget planner',
  'Client share link with comments and approval',
]

const operations = [
  { icon: CalendarDays, title: 'Crew scheduling', text: 'Who is on which job, confirmed from a phone.' },
  { icon: ClipboardCheck, title: 'Timesheets', text: 'Multi-job days, manager approval, CSV export and labor by job.' },
  { icon: Users, title: 'Clients and jobs (CRM setup)', text: 'Client records and job tracking, configured to how you work.' },
]

export default function ConstructionSuite() {
  return (
    <section id="construction" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="overline mb-4">For builders and remodelers</p>
        <h1 className="font-display max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
          From first sketch to signed timesheet.
        </h1>

        <PlansShowcase />

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <article className="glass-panel rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-ink">AIT Plans</h3>
            <p className="mt-2 text-ink-soft">Show clients the house, and what it costs, before you build it.</p>
            <Image src="/images/construction/app-budget.webp" alt="AIT Plans budget planner showing a sample project over its target budget" width={1800} height={762} className="mt-5 h-auto w-full rounded-xl border border-[var(--line)]" />
            <ul className="mt-5 space-y-2">
              {planFeatures.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-ink-soft">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {plans.map((plan) => (
                <div key={plan.name} className="rounded-2xl border border-[var(--line)] bg-white/60 p-4">
                  <p className="text-sm font-semibold text-ink">{plan.name}</p>
                  <p className="font-display mt-1 text-3xl font-semibold text-ink">
                    ${plan.price}
                    <span className="text-sm font-normal text-ink-soft">/mo</span>
                  </p>
                  <p className="mt-1 text-xs font-semibold text-ink">Plus ${plan.setup.toLocaleString('en-US')} one-time setup</p>
                  <p className="mt-1 text-xs text-ink-soft">{plan.detail}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-ink-soft">Setup is hands-on: we build your first project with you, with training and a walkthrough on a remote call, and you get a direct line to us during business hours. Your subscription includes bug fixes and updates based on your needs.</p>
            <p className="mt-3 text-xs text-ink-soft">Each additional user is $25/mo plus $100 one-time setup. When your included drawing sets, walkthroughs or stills run out, you can buy more with credits. Concept drawings, not permit or construction documents.</p>
          </article>

          <article className="band-ink flex flex-col rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold">Crew and project operations</h3>
            <p className="mt-2 opacity-80">Set up for your company, with your team trained on it.</p>
            <ul className="mt-6 space-y-5">
              {operations.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <Icon className="mt-1 h-5 w-5 shrink-0" />
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm opacity-80">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-8 text-sm opacity-80">AIT Crew Hub is included with every AIT Plans founder tier. CRM setup is quoted to your workflow.</p>
            <CalendlyButton className="cta-pill mt-4 self-start">
              Book a builder walkthrough
              <ArrowUpRight className="h-4 w-4" />
            </CalendlyButton>
          </article>
        </div>
      </div>
    </section>
  )
}
