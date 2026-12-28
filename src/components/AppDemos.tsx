'use client'

import { useState } from 'react'
import Image from 'next/image'

const apps = [
  {
    name: 'Website leads',
    client: 'True North Design & Build',
    steps: [
      { title: 'A visitor asks for a quote', image: 'true-north', text: 'The website collects the project, budget and location.' },
      { title: 'It lands in the lead list', image: 'leads', text: 'Each request arrives ready to work, with a status the team updates as it moves.' },
    ],
  },
  {
    name: 'Sales and CRM',
    client: 'AIT Ops Hub',
    steps: [
      { title: 'See what needs you today', image: 'ops-overview', text: 'Follow-ups due, open leads and the pipeline by stage.' },
      { title: 'Map your prospects', image: 'sales-map', text: 'Leads appear on a map, colored by pipeline stage, with filters for trade and town.' },
      { title: 'Plan the day’s visits', image: 'day-route', text: 'Turn nearby prospects into a route and save it.' },
    ],
  },
  {
    name: 'Content engine',
    client: 'AIT Ops Hub',
    steps: [
      { title: 'Drafts collect in one desk', image: 'content-desk', text: 'Clips, their status and how past posts performed.' },
      { title: 'You approve or reject', image: 'content-approvals', text: 'Nothing goes out until a person says yes.' },
    ],
  },
  {
    name: 'AI receptionist',
    client: 'AIT Ops Hub',
    steps: [
      { title: 'Every call is logged', image: 'receptionist', text: 'Riley answers and books. The dashboard shows who called, the outcome and the transcript.' },
    ],
  },
  {
    name: 'Broker tracking',
    client: 'Health insurance brokerage',
    steps: [
      { title: 'Work applications from one list', image: 'ats-applications', text: 'Admins search, filter and update the status of each application.' },
    ],
  },
]

const pill = (on: boolean) =>
  `rounded-full border px-4 py-2 text-sm font-semibold ${on ? 'border-ink bg-ink text-white' : 'border-[var(--line)] bg-white/60 text-ink'}`

export default function AppDemos() {
  const [appIndex, setAppIndex] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const app = apps[appIndex]
  const step = app.steps[stepIndex]
  const src = `/images/work/${step.image}.jpg`

  return (
    <div className="glass-panel mt-6 rounded-3xl p-4 sm:p-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose an app">
        {apps.map((item, index) => (
          <button key={item.name} type="button" aria-pressed={index === appIndex} onClick={() => { setAppIndex(index); setStepIndex(0) }} className={pill(index === appIndex)}>
            {item.name}
          </button>
        ))}
      </div>
      <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-signal">{app.client}</p>
      <div className="mt-3 grid gap-6 lg:grid-cols-[18rem_1fr]">
        <ol className="space-y-2">
          {app.steps.map((item, index) => (
            <li key={item.title}>
              <button
                type="button"
                aria-pressed={index === stepIndex}
                onClick={() => setStepIndex(index)}
                className={`w-full rounded-2xl border p-4 text-left ${index === stepIndex ? 'border-signal bg-signal/10' : 'border-[var(--line)] bg-white/50'}`}
              >
                <span className="font-mono text-[11px] text-signal">0{index + 1}</span>
                <span className="font-display mt-1 block font-semibold text-ink">{item.title}</span>
                <span className="mt-1 block text-sm text-ink-soft">{item.text}</span>
              </button>
            </li>
          ))}
        </ol>
        <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`View ${step.title} full size (opens in a new tab)`} className="block self-start">
          <Image src={src} alt={`${app.name}: ${step.title}`} width={1280} height={800} sizes="(min-width: 1024px) 760px, 100vw" className="h-auto w-full rounded-xl border border-[var(--line)]" />
        </a>
      </div>
    </div>
  )
}
