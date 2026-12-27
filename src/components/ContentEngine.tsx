'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { openCalendlyPopup } from '@/lib/calendly-popup'

const steps = [
  { title: 'Draft', text: 'AI agents trained on your brand prepare the script and caption.' },
  { title: 'Approve', text: 'A person reviews every clip. Nothing posts without a yes.' },
  { title: 'Schedule', text: 'Approved videos go into the next open slot in Buffer.' },
  { title: 'Measure', text: 'Views, reactions and comments come back to the same desk.' },
]

const screens = [
  { name: 'Content desk', image: '/images/work/content-desk.jpg' },
  { name: 'Approval queue', image: '/images/work/content-approvals.jpg' },
]

export default function ContentEngine() {
  return (
    <section id="social-ads" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="overline mb-4">Content Engine</p>
        <h2 className="font-display max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Agentic posting, with you in control.
        </h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="glass-panel rounded-2xl p-5">
              <p className="font-mono text-[11px] tracking-wider text-signal">0{index + 1}</p>
              <h3 className="font-display mt-1 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {screens.map((screen) => (
            <li key={screen.name}>
              <a
                href={screen.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View the ${screen.name} screenshot full size (opens in a new tab)`}
                className="theme-preview-frame block"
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
              <p className="mt-2 text-sm text-ink-soft">{screen.name}, shown with sample data</p>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => void openCalendlyPopup()} className="cta-pill mt-8">
          Get Content Engine
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  )
}
